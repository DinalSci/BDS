import { COURSES, DRIVE_FOLDERS, PRESCRIBED_BOOKS } from './data/syllabus.js';
import { DAYS } from './data/timetable.js';
import { MCQ_BANK, SAQ_OUTLINES, OSPE_CARDS } from './data/practice.js';
import { loadState, saveState, resetState } from './storage.js';

let state = loadState();
let selectedDay = DAYS[Math.min(Math.max(new Date().getDay() - 1, 0), 4)];
let activeCourseCode = 'DS1101';
let practiceFilter = { course: 'ALL', mode: 'MCQ' };
let timerEnabled = false;
let timerSeconds = 0;
let timerInterval = null;
let ospeIndex = 0;
let ospeFlipped = false;

const $ = (sel) => document.querySelector(sel);

function applyTheme() {
  document.documentElement.classList.toggle('dark', state.theme === 'dark');
}

function getAllCourseItems(course) {
  return [...course.lectures, ...course.assignments, ...course.practicals];
}

function courseProgress(course) {
  const items = getAllCourseItems(course);
  if (!items.length) return 0;
  const done = items.filter((it) => state.completedItems[it.id]).length;
  return Math.round((done / items.length) * 100);
}

function getCatchUpQueue() {
  const queue = [];
  for (const day of DAYS) {
    for (const slot of state.timetable[day] || []) {
      if (slot.itemId && !state.completedItems[slot.itemId]) {
        queue.push({ day, ...slot });
      }
    }
  }
  const weakTopics = [...new Set(state.quizHistory.filter((q) => !q.correct).map((q) => q.topic))];
  return { slots: queue, weakTopics };
}

function badgeClass(code) {
  return `badge-${code.toLowerCase()}`;
}

function renderNav() {
  document.querySelectorAll('.nav-tab').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.tab === state.activeTab);
  });
}

function renderDashboard() {
  const todaySlots = state.timetable[selectedDay] || [];
  const { slots: catchUpSlots, weakTopics } = getCatchUpQueue();

  return `
    <section class="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <div class="card lg:col-span-2 space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span class="text-xs font-semibold uppercase tracking-wide text-teal-700 dark:text-teal-400">Parallel Semester 1 Hub</span>
            <h2 class="text-xl font-bold">Today's Focus · ${selectedDay}</h2>
          </div>
          <div class="flex gap-1">
            ${DAYS.map((d) => `<button data-focus-day="${d}" class="px-2.5 py-1 text-xs rounded-md ${d === selectedDay ? 'bg-teal-700 text-white' : 'bg-slate-100 dark:bg-slate-800'}">${d.slice(0, 3)}</button>`).join('')}
          </div>
        </div>
        <div class="space-y-2.5">
          ${todaySlots.length ? todaySlots.map((s) => {
            const done = s.itemId ? Boolean(state.completedItems[s.itemId]) : false;
            return `
              <div class="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 dark:border-slate-800 p-3">
                <div class="space-y-1">
                  <div class="flex items-center gap-2 text-xs">
                    <span class="font-mono text-slate-500">${s.time}</span>
                    <span class="px-2 py-0.5 rounded-full font-semibold ${badgeClass(s.course)}">${s.course}</span>
                    <span class="text-slate-500">${s.type}</span>
                  </div>
                  <p class="font-medium text-sm ${done ? 'line-through opacity-60' : ''}">${s.topic}</p>
                </div>
                <div class="flex items-center gap-2">
                  <button data-jump-course="${s.course}" class="px-2.5 py-1 text-xs rounded-lg border border-slate-300 dark:border-slate-700">Open Module</button>
                  ${s.itemId ? `<button data-toggle-item="${s.itemId}" class="px-2.5 py-1 text-xs rounded-lg ${done ? 'bg-emerald-600 text-white' : 'bg-teal-700 text-white'}">${done ? 'Done' : 'Mark Done'}</button>` : ''}
                </div>
              </div>
            `;
          }).join('') : '<p class="text-sm text-slate-500">No slots scheduled for this day.</p>'}
        </div>
      </div>

      <div class="card space-y-3">
        <h3 class="font-semibold text-base">In-Course Assessment Alerts</h3>
        <ul class="space-y-2 text-xs">
          ${COURSES.map((c) => `
            <li class="flex items-start justify-between gap-2 rounded-lg bg-slate-50 dark:bg-slate-900/70 p-2.5 border border-slate-200/70 dark:border-slate-800">
              <span class="font-semibold ${badgeClass(c.code)} px-2 py-0.5 rounded">${c.code}</span>
              <span class="text-right text-slate-600 dark:text-slate-300">${c.assessmentAlert}</span>
            </li>
          `).join('')}
        </ul>
      </div>
    </section>

    <section class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
      ${COURSES.slice(0, 4).map((c) => {
        const pct = courseProgress(c);
        return `
          <div class="card space-y-2">
            <div class="flex items-center justify-between">
              <span class="text-xs font-bold px-2 py-0.5 rounded ${badgeClass(c.code)}">${c.code}</span>
              <span class="text-xs font-semibold">${pct}%</span>
            </div>
            <p class="text-sm font-semibold line-clamp-1">${c.name}</p>
            <div class="h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <div class="h-full bg-teal-600" style="width:${pct}%"></div>
            </div>
          </div>
        `;
      }).join('')}
    </section>

    <section class="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <div class="card space-y-3">
        <div class="flex items-center justify-between">
          <h3 class="font-semibold">Catch-Up Queue</h3>
          <span class="text-xs text-slate-500">${catchUpSlots.length} pending slots · ${weakTopics.length} weak topics</span>
        </div>
        ${catchUpSlots.length ? `
          <ul class="space-y-1.5 text-sm">
            ${catchUpSlots.slice(0, 5).map((q) => `<li class="flex justify-between gap-2 text-xs py-1 border-b border-slate-100 dark:border-slate-800"><span><strong>${q.day}</strong> · ${q.course}: ${q.topic}</span><button data-toggle-item="${q.itemId}" class="text-teal-700 dark:text-teal-400 underline">Complete</button></li>`).join('')}
          </ul>
        ` : '<p class="text-xs text-emerald-700 dark:text-emerald-400">All scheduled timetable items are completed.</p>'}
        ${weakTopics.length ? `<p class="text-xs text-amber-700 dark:text-amber-300">Weak quiz topics: ${weakTopics.join(', ')}</p>` : ''}
      </div>

      <div class="card space-y-3">
        <h3 class="font-semibold">Quick-Launch Textbook Folders</h3>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
          ${DRIVE_FOLDERS.slice(0, 6).map((f) => `
            <a href="${f.url}" target="_blank" rel="noopener noreferrer" class="rounded-lg border border-slate-200 dark:border-slate-800 p-2.5 text-xs hover:border-teal-600 transition">
              <div class="font-semibold text-teal-700 dark:text-teal-400">${f.code}</div>
              <div class="truncate text-slate-700 dark:text-slate-300">${f.name}</div>
            </a>
          `).join('')}
        </div>
      </div>
    </section>
  `;
}

function renderTimetable() {
  const { slots: catchUpSlots } = getCatchUpQueue();
  return `
    <section class="space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 class="text-xl font-bold">Weekly Timetable (Mon–Fri)</h2>
          <p class="text-xs text-slate-500">Click Edit on any slot to customize course, time, or topic. Pre/Post-Slot Loop tracks ILOs &amp; recall.</p>
        </div>
        <span class="text-xs px-3 py-1 rounded-full bg-teal-50 dark:bg-teal-950 text-teal-800 dark:text-teal-200">Catch-Up Queue: ${catchUpSlots.length}</span>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-5 gap-3">
        ${DAYS.map((day) => `
          <div class="card space-y-2.5">
            <h3 class="font-semibold text-sm border-b border-slate-200 dark:border-slate-800 pb-2">${day}</h3>
            ${(state.timetable[day] || []).map((slot, idx) => {
              const done = slot.itemId ? Boolean(state.completedItems[slot.itemId]) : false;
              const courseObj = COURSES.find((c) => c.code === slot.course);
              const primaryFolder = DRIVE_FOLDERS.find((f) => f.code === (courseObj?.folders?.[0] || 'main'));
              return `
                <div class="rounded-xl border border-slate-200 dark:border-slate-800 p-2.5 space-y-2 text-xs">
                  <div class="flex items-center justify-between">
                    <span class="font-mono text-slate-500">${slot.time}</span>
                    <span class="px-1.5 py-0.5 rounded font-semibold ${badgeClass(slot.course)}">${slot.course}</span>
                  </div>
                  <p class="font-medium ${done ? 'line-through opacity-60' : ''}">${slot.topic}</p>
                  <div class="text-[11px] text-slate-500">Pre: ${courseObj?.ilos?.[0] || 'Review syllabus ILO'}</div>
                  <div class="flex flex-wrap items-center justify-between gap-1 pt-1">
                    <button data-edit-slot="${day}|${idx}" class="px-2 py-0.5 rounded border border-slate-300 dark:border-slate-700">Edit</button>
                    ${primaryFolder ? `<a href="${primaryFolder.url}" target="_blank" rel="noopener noreferrer" class="text-teal-700 dark:text-teal-400 underline">Folder ${primaryFolder.code}</a>` : ''}
                    ${slot.itemId ? `<button data-toggle-item="${slot.itemId}" class="px-2 py-0.5 rounded ${done ? 'bg-emerald-600 text-white' : 'bg-teal-700 text-white'}">${done ? 'Recall ✓' : 'Post Recall'}</button>` : ''}
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        `).join('')}
      </div>
    </section>
  `;
}

function renderModules() {
  const course = COURSES.find((c) => c.code === activeCourseCode) || COURSES[0];
  const pct = courseProgress(course);

  const renderChecklist = (label, items) => `
    <div class="space-y-2">
      <h4 class="text-sm font-semibold">${label} (${items.length})</h4>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-1.5">
        ${items.map((it) => {
          const checked = Boolean(state.completedItems[it.id]);
          return `
            <label class="flex items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-800 px-3 py-2 text-xs cursor-pointer">
              <input type="checkbox" data-check-item="${it.id}" ${checked ? 'checked' : ''} class="rounded accent-teal-700" />
              <span class="${checked ? 'line-through opacity-60' : ''}">${it.title}</span>
            </label>
          `;
        }).join('')}
      </div>
    </div>
  `;

  return `
    <section class="space-y-4">
      <div class="flex gap-1.5 overflow-x-auto pb-1">
        ${COURSES.map((c) => `
          <button data-select-course="${c.code}" class="px-3 py-1.5 rounded-lg text-xs font-semibold shrink-0 ${c.code === course.code ? 'bg-teal-700 text-white' : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800'}">${c.code}</button>
        `).join('')}
      </div>

      <div class="card space-y-4">
        <div class="flex flex-wrap items-start justify-between gap-3">
          <div>
            <span class="text-xs font-bold px-2 py-0.5 rounded ${badgeClass(course.code)}">${course.code} · ${course.gpa ? 'GPA' : 'Non-GPA Pass/Fail'}</span>
            <h2 class="text-xl font-bold mt-1">${course.name}</h2>
            <p class="text-xs text-slate-500">${course.hoursSummary} · Assessment: ${course.assessmentAlert}</p>
          </div>
          <div class="text-right">
            <div class="text-2xl font-bold text-teal-700 dark:text-teal-400">${pct}%</div>
            <div class="text-xs text-slate-500">Completion</div>
          </div>
        </div>

        <div class="rounded-xl bg-slate-50 dark:bg-slate-900/70 p-3 text-xs space-y-1">
          <div class="font-semibold">Weightage: In-Course ${course.weightage.inCourse}% · Theory ${course.weightage.theory}% · Practical ${course.weightage.practical}%</div>
          <ul class="list-disc list-inside text-slate-600 dark:text-slate-300">
            ${course.ilos.map((ilo) => `<li>${ilo}</li>`).join('')}
          </ul>
        </div>

        <div class="flex flex-wrap gap-2">
          ${course.folders.map((code) => {
            const f = DRIVE_FOLDERS.find((x) => x.code === code);
            return f ? `<a href="${f.url}" target="_blank" rel="noopener noreferrer" class="px-3 py-1.5 rounded-lg bg-teal-700 text-white text-xs font-medium">Open ${f.name}</a>` : '';
          }).join('')}
        </div>

        ${course.lectures.length ? renderChecklist('Lectures', course.lectures) : ''}
        ${course.assignments.length ? renderChecklist('In-Class Assignments', course.assignments) : ''}
        ${course.practicals.length ? renderChecklist('Practicals', course.practicals) : ''}
      </div>
    </section>
  `;
}

function renderResources() {
  const ownedCount = PRESCRIBED_BOOKS.filter((b) => state.books[b.id]).length;
  return `
    <section class="space-y-6">
      <div class="card space-y-3">
        <h2 class="text-lg font-bold">BDS 1st Year - Textbooks (Google Drive Folders)</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
          ${DRIVE_FOLDERS.map((f) => `
            <a href="${f.url}" target="_blank" rel="noopener noreferrer" class="rounded-xl border border-slate-200 dark:border-slate-800 p-3.5 hover:border-teal-600 transition space-y-1">
              <div class="text-xs font-bold text-teal-700 dark:text-teal-400">Folder ${f.code}</div>
              <div class="text-sm font-semibold">${f.name}</div>
              <div class="text-[11px] text-slate-500">${f.courses.join(', ')}</div>
            </a>
          `).join('')}
        </div>
      </div>

      <div class="card space-y-3">
        <div class="flex items-center justify-between">
          <h3 class="text-lg font-bold">Prescribed Books Tracker</h3>
          <span class="text-xs font-semibold text-teal-700 dark:text-teal-400">${ownedCount} / ${PRESCRIBED_BOOKS.length} uploaded/available</span>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-2">
          ${PRESCRIBED_BOOKS.map((b) => {
            const ok = Boolean(state.books[b.id]);
            return `
              <label class="flex items-center justify-between gap-3 rounded-xl border border-slate-200 dark:border-slate-800 px-3.5 py-2.5 text-sm cursor-pointer">
                <div>
                  <div class="font-medium ${ok ? 'line-through opacity-60' : ''}">${b.title}</div>
                  <div class="text-xs text-slate-500">${b.course} · Folder ${b.folder}</div>
                </div>
                <input type="checkbox" data-book-toggle="${b.id}" ${ok ? 'checked' : ''} class="accent-teal-700" />
              </label>
            `;
          }).join('')}
        </div>
      </div>
    </section>
  `;
}

function renderPractice() {
  const filteredMcq = MCQ_BANK.filter((q) => practiceFilter.course === 'ALL' || q.course === practiceFilter.course);
  const card = OSPE_CARDS[ospeIndex % OSPE_CARDS.length];

  return `
    <section class="space-y-6">
      <div class="card space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="flex flex-wrap gap-1.5">
            ${['ALL', 'DS1101', 'DS1102', 'DS1103'].map((code) => `
              <button data-mcq-filter="${code}" class="px-2.5 py-1 rounded-lg text-xs font-semibold ${practiceFilter.course === code ? 'bg-teal-700 text-white' : 'bg-slate-100 dark:bg-slate-800'}">${code}</button>
            `).join('')}
          </div>
          <div class="flex items-center gap-2 text-xs">
            <button id="toggleTimer" class="px-2.5 py-1 rounded-lg border border-slate-300 dark:border-slate-700">Timer: ${timerEnabled ? 'ON' : 'OFF'}</button>
            <span class="font-mono">${Math.floor(timerSeconds / 60)}:${String(timerSeconds % 60).padStart(2, '0')}</span>
          </div>
        </div>

        <div class="space-y-4">
          ${filteredMcq.map((q) => {
            const flagged = state.flaggedQuestions.includes(q.id);
            return `
              <div class="rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-2.5">
                <div class="flex items-center justify-between text-xs">
                  <span class="font-semibold ${badgeClass(q.course)} px-2 py-0.5 rounded">${q.course} · ${q.mode} · ${q.topic}</span>
                  <button data-flag-q="${q.id}" class="text-amber-600 dark:text-amber-400 underline">${flagged ? 'Flagged ★' : 'Flag for Review'}</button>
                </div>
                <p class="font-medium text-sm">${q.stem}</p>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  ${q.options.map((opt, idx) => `
                    <button data-answer-q="${q.id}|${idx}" class="text-left rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs hover:border-teal-600">${opt}</button>
                  `).join('')}
                </div>
                <div id="exp-${q.id}" class="hidden text-xs rounded-lg bg-teal-50 dark:bg-teal-950/60 p-2.5 text-teal-900 dark:text-teal-200"></div>
              </div>
            `;
          }).join('')}
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div class="card space-y-3">
          <h3 class="font-bold">SAQ / SEQ Outline Builder</h3>
          ${SAQ_OUTLINES.map((s) => `
            <div class="rounded-xl border border-slate-200 dark:border-slate-800 p-3 space-y-2 text-xs">
              <p class="font-semibold">${s.course}: ${s.prompt}</p>
              <textarea rows="3" placeholder="Draft your answer structure..." class="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent p-2"></textarea>
              <details class="text-slate-600 dark:text-slate-300">
                <summary class="cursor-pointer font-medium text-teal-700 dark:text-teal-400">Model Key Points &amp; Self-Grade</summary>
                <ul class="list-disc list-inside mt-1 space-y-0.5">${s.keyPoints.map((kp) => `<li>${kp}</li>`).join('')}</ul>
              </details>
            </div>
          `).join('')}
        </div>

        <div class="card space-y-3">
          <div class="flex items-center justify-between">
            <h3 class="font-bold">OSPE &amp; SPOT Flashcards</h3>
            <span class="text-xs text-slate-500">Keys: Space flip · 1–4 rate</span>
          </div>
          <div class="rounded-xl border-2 border-dashed border-slate-300 dark:border-slate-700 p-5 min-h-[170px] flex flex-col justify-between">
            <div>
              <span class="text-xs font-semibold ${badgeClass(card.course)} px-2 py-0.5 rounded">${card.course} · ${card.title}</span>
              <p class="mt-3 text-sm font-medium">${ospeFlipped ? card.answer : card.cue}</p>
            </div>
            <button id="flipOspe" class="self-start mt-4 px-3 py-1.5 rounded-lg bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 text-xs font-medium">${ospeFlipped ? 'Show Cue' : 'Flip Card'}</button>
          </div>
          <div class="grid grid-cols-4 gap-2">
            ${['Again', 'Hard', 'Good', 'Easy'].map((rating) => `
              <button data-ospe-rate="${card.id}|${rating}" class="py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-medium hover:bg-teal-700 hover:text-white">${rating}</button>
            `).join('')}
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderCalculatorAndNotes() {
  return `
    <section class="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <div class="card space-y-3">
        <h2 class="text-lg font-bold">Assessment Weightage Calculator</h2>
        <div class="space-y-2.5">
          ${COURSES.map((c) => {
            const w = state.weights[c.code] || {};
            if (!c.gpa) {
              return `
                <div class="flex items-center justify-between rounded-xl border border-slate-200 dark:border-slate-800 p-3 text-xs">
                  <div><span class="font-bold">${c.code}</span> · ${c.name}</div>
                  <span class="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 font-semibold">${w.status || 'Pass'} (Non-GPA)</span>
                </div>
              `;
            }
            const totalW = c.weightage.inCourse + c.weightage.theory + c.weightage.practical;
            const projected = (
              ((w.inCourse || 0) * c.weightage.inCourse +
                (w.theory || 0) * c.weightage.theory +
                (w.practical || 0) * c.weightage.practical) /
              Math.max(totalW, 1)
            ).toFixed(1);
            return `
              <div class="rounded-xl border border-slate-200 dark:border-slate-800 p-3 space-y-2 text-xs">
                <div class="flex items-center justify-between">
                  <span class="font-bold">${c.code} · ${c.name}</span>
                  <span class="font-bold text-teal-700 dark:text-teal-400">${projected}%</span>
                </div>
                <div class="grid grid-cols-3 gap-2">
                  <label>In-Course <input type="number" min="0" max="100" data-weight="${c.code}|inCourse" value="${w.inCourse ?? 0}" class="mt-1 w-full rounded border border-slate-300 dark:border-slate-700 bg-transparent px-2 py-1" /></label>
                  <label>Theory <input type="number" min="0" max="100" data-weight="${c.code}|theory" value="${w.theory ?? 0}" class="mt-1 w-full rounded border border-slate-300 dark:border-slate-700 bg-transparent px-2 py-1" /></label>
                  <label>Practical <input type="number" min="0" max="100" data-weight="${c.code}|practical" value="${w.practical ?? 0}" class="mt-1 w-full rounded border border-slate-300 dark:border-slate-700 bg-transparent px-2 py-1" /></label>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>

      <div class="card space-y-3">
        <h2 class="text-lg font-bold">Per-Module Scratchpad Notes</h2>
        ${COURSES.map((c) => `
          <div class="space-y-1">
            <label class="text-xs font-semibold">${c.code} — ${c.name}</label>
            <textarea rows="2" data-note-course="${c.code}" class="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent p-2 text-xs">${state.notes[c.code] || ''}</textarea>
          </div>
        `).join('')}
      </div>
    </section>
  `;
}

function render() {
  renderNav();
  const root = $('#appRoot');
  switch (state.activeTab) {
    case 'timetable': root.innerHTML = renderTimetable(); break;
    case 'modules': root.innerHTML = renderModules(); break;
    case 'resources': root.innerHTML = renderResources(); break;
    case 'practice': root.innerHTML = renderPractice(); break;
    case 'calculator': root.innerHTML = renderCalculatorAndNotes(); break;
    default: root.innerHTML = renderDashboard();
  }
}

function openSlotModal(day, index) {
  const slot = state.timetable[day]?.[index];
  if (!slot) return;
  $('#slotDay').value = day;
  $('#slotIndex').value = String(index);
  $('#slotTime').value = slot.time;
  $('#slotCourse').innerHTML = COURSES.map((c) => `<option value="${c.code}" ${c.code === slot.course ? 'selected' : ''}>${c.code}</option>`).join('');
  $('#slotType').value = slot.type;
  $('#slotTopic').value = slot.topic;
  $('#slotModal').showModal();
}

document.addEventListener('click', (e) => {
  const t = e.target;
  if (t.matches('.nav-tab')) {
    state.activeTab = t.dataset.tab;
    saveState(state);
    render();
  } else if (t.dataset.focusDay) {
    selectedDay = t.dataset.focusDay;
    render();
  } else if (t.dataset.jumpCourse) {
    activeCourseCode = t.dataset.jumpCourse;
    state.activeTab = 'modules';
    saveState(state);
    render();
  } else if (t.dataset.toggleItem) {
    const id = t.dataset.toggleItem;
    state.completedItems[id] = !state.completedItems[id];
    saveState(state);
    render();
  } else if (t.dataset.editSlot) {
    const [day, idx] = t.dataset.editSlot.split('|');
    openSlotModal(day, Number(idx));
  } else if (t.dataset.selectCourse) {
    activeCourseCode = t.dataset.selectCourse;
    render();
  } else if (t.dataset.mcqFilter) {
    practiceFilter.course = t.dataset.mcqFilter;
    render();
  } else if (t.id === 'toggleTimer') {
    timerEnabled = !timerEnabled;
    clearInterval(timerInterval);
    if (timerEnabled) {
      timerInterval = setInterval(() => { timerSeconds += 1; render(); }, 1000);
    }
    render();
  } else if (t.dataset.answerQ) {
    const [qid, idxStr] = t.dataset.answerQ.split('|');
    const q = MCQ_BANK.find((x) => x.id === qid);
    if (!q) return;
    const correct = Number(idxStr) === q.answerIndex;
    state.quizHistory.push({ id: q.id, topic: q.topic, correct, at: Date.now() });
    saveState(state);
    const box = $(`#exp-${q.id}`);
    if (box) {
      box.classList.remove('hidden');
      box.textContent = `${correct ? 'Correct' : 'Incorrect'} — ${q.explanation}`;
    }
  } else if (t.dataset.flagQ) {
    const id = t.dataset.flagQ;
    state.flaggedQuestions = state.flaggedQuestions.includes(id)
      ? state.flaggedQuestions.filter((x) => x !== id)
      : [...state.flaggedQuestions, id];
    saveState(state);
    render();
  } else if (t.id === 'flipOspe') {
    ospeFlipped = !ospeFlipped;
    render();
  } else if (t.dataset.ospeRate) {
    const [id, rating] = t.dataset.ospeRate.split('|');
    state.ospeRatings[id] = rating;
    ospeIndex += 1;
    ospeFlipped = false;
    saveState(state);
    render();
  }
});

document.addEventListener('change', (e) => {
  const t = e.target;
  if (t.dataset.checkItem) {
    state.completedItems[t.dataset.checkItem] = t.checked;
    saveState(state);
    render();
  } else if (t.dataset.bookToggle) {
    state.books[t.dataset.bookToggle] = t.checked;
    saveState(state);
    render();
  } else if (t.dataset.weight) {
    const [code, field] = t.dataset.weight.split('|');
    state.weights[code] = { ...(state.weights[code] || {}), [field]: Number(t.value) };
    saveState(state);
    render();
  } else if (t.dataset.noteCourse) {
    state.notes[t.dataset.noteCourse] = t.value;
    saveState(state);
  }
});

$('#slotForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const day = $('#slotDay').value;
  const idx = Number($('#slotIndex').value);
  state.timetable[day][idx] = {
    ...state.timetable[day][idx],
    time: $('#slotTime').value.trim(),
    course: $('#slotCourse').value,
    type: $('#slotType').value,
    topic: $('#slotTopic').value.trim()
  };
  saveState(state);
  $('#slotModal').close();
  render();
});

$('#closeSlotModal').addEventListener('click', () => $('#slotModal').close());
$('#cancelSlotBtn').addEventListener('click', () => $('#slotModal').close());

$('#btnTheme').addEventListener('click', () => {
  state.theme = state.theme === 'dark' ? 'light' : 'dark';
  saveState(state);
  applyTheme();
});

$('#btnExport').addEventListener('click', () => {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'fds-bds-sem1-backup.json';
  a.click();
  URL.revokeObjectURL(url);
});

$('#inputImport').addEventListener('change', async (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  try {
    const data = JSON.parse(await file.text());
    state = { ...loadState(), ...data };
    saveState(state);
    applyTheme();
    render();
  } catch {
    alert('Invalid JSON backup file.');
  }
});

$('#btnReset').addEventListener('click', () => {
  if (!confirm('Reset all local progress, notes, and timetable edits?')) return;
  state = resetState();
  applyTheme();
  render();
});

document.addEventListener('keydown', (e) => {
  if (state.activeTab !== 'practice' || ['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return;
  if (e.code === 'Space') { e.preventDefault(); ospeFlipped = !ospeFlipped; render(); }
  const map = { Digit1: 'Again', Digit2: 'Hard', Digit3: 'Good', Digit4: 'Easy' };
  if (map[e.code]) {
    const card = OSPE_CARDS[ospeIndex % OSPE_CARDS.length];
    state.ospeRatings[card.id] = map[e.code];
    ospeIndex += 1;
    ospeFlipped = false;
    saveState(state);
    render();
  }
});

applyTheme();
render();
