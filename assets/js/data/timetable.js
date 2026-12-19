export const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

export const DEFAULT_TIMETABLE = {
  Monday: [
    { id: 'mon-1', time: '08:00–09:00', course: 'DS1101', type: 'Lecture', topic: 'L1: Plasma proteins & oncotic pressure', itemId: 'ds1101-l1' },
    { id: 'mon-2', time: '09:15–10:15', course: 'DS1103', type: 'Lecture', topic: 'L1: Amino acids & buffers', itemId: 'ds1103-l1' },
    { id: 'mon-3', time: '10:30–12:30', course: 'DS1101', type: 'Practical', topic: 'P1: PCV, Hb & ESR Estimation', itemId: 'ds1101-p1' }
  ],
  Tuesday: [
    { id: 'tue-1', time: '08:00–09:00', course: 'DS1102', type: 'Lecture', topic: 'L1: Osteology & TMJ biomechanics', itemId: 'ds1102-l1' },
    { id: 'tue-2', time: '09:15–10:15', course: 'DS1101', type: 'Lecture', topic: 'L6: Hemostasis & coagulation cascade', itemId: 'ds1101-l6' },
    { id: 'tue-3', time: '10:30–11:30', course: 'DS1107', type: 'Tutorial', topic: 'L1: Academic paragraph structure', itemId: 'ds1107-l1' }
  ],
  Wednesday: [
    { id: 'wed-1', time: '08:00–09:00', course: 'DS1104', type: 'Lecture', topic: 'L1: Membrane transport', itemId: 'ds1104-l1' },
    { id: 'wed-2', time: '09:15–11:15', course: 'DS1105', type: 'Practical', topic: 'P1: Epithelia Slide', itemId: 'ds1105-p1' },
    { id: 'wed-3', time: '13:30–14:30', course: 'DS1101', type: 'Assignment', topic: 'A1: Anemia & Blood Film Case', itemId: 'ds1101-a1' }
  ],
  Thursday: [
    { id: 'thu-1', time: '08:00–09:00', course: 'DS1101', type: 'Lecture', topic: 'L12: Cardiac cycle & pressure-volume loops', itemId: 'ds1101-l12' },
    { id: 'thu-2', time: '09:15–10:15', course: 'DS1103', type: 'Lecture', topic: 'L2: Enzyme inhibition', itemId: 'ds1103-l2' },
    { id: 'thu-3', time: '10:30–12:30', course: 'DS1101', type: 'Practical', topic: 'P5: BP Measurement & Posture Test', itemId: 'ds1101-p5' }
  ],
  Friday: [
    { id: 'fri-1', time: '08:00–09:00', course: 'DS1106', type: 'Lecture', topic: 'L1: Doctor-patient rapport', itemId: 'ds1106-l1' },
    { id: 'fri-2', time: '09:15–10:15', course: 'DS1101', type: 'Lecture', topic: 'L23: Development of heart tube & looping', itemId: 'ds1101-l23' },
    { id: 'fri-3', time: '10:30–11:30', course: 'DS1107', type: 'Lecture', topic: 'L2: Clinical case phrasing', itemId: 'ds1107-l2' }
  ]
};
