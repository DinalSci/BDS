import { DEFAULT_TIMETABLE } from './data/timetable.js';
import { PRESCRIBED_BOOKS } from './data/syllabus.js';

const STORAGE_KEY = 'fds_peradeniya_bds_sem1_v1';

export function createDefaultState() {
  const books = {};
  for (const b of PRESCRIBED_BOOKS) books[b.id] = false;

  return {
    theme: 'light',
    activeTab: 'dashboard',
    completedItems: {},
    timetable: structuredClone(DEFAULT_TIMETABLE),
    books,
    notes: {
      DS1101: '', DS1102: '', DS1103: '', DS1104: '', DS1105: '', DS1106: '', DS1107: ''
    },
    quizHistory: [],
    flaggedQuestions: [],
    ospeRatings: {},
    weights: {
      DS1101: { inCourse: 80, theory: 72, practical: 78 },
      DS1102: { inCourse: 75, theory: 70, practical: 76 },
      DS1103: { inCourse: 74, theory: 70, practical: 0 },
      DS1104: { inCourse: 78, theory: 72, practical: 0 },
      DS1105: { inCourse: 76, theory: 68, practical: 75 },
      DS1106: { status: 'Pass' },
      DS1107: { inCourse: 75, theory: 72, status: 'Pass' }
    }
  };
}

export function loadState() {
  const fallback = createDefaultState();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return {
      ...fallback,
      ...parsed,
      timetable: parsed.timetable || fallback.timetable,
      books: { ...fallback.books, ...(parsed.books || {}) },
      notes: { ...fallback.notes, ...(parsed.notes || {}) },
      weights: { ...fallback.weights, ...(parsed.weights || {}) }
    };
  } catch {
    return fallback;
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    console.warn('localStorage write failed:', err);
  }
}

export function resetState() {
  const fresh = createDefaultState();
  saveState(fresh);
  return fresh;
}
