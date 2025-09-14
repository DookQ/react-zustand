import { create } from 'zustand';
import { devtools, persist, createJSONStorage } from 'zustand/middleware';
import type { Course, GradeLetter } from './types';

type State = {
  enrolled: Course[];
  dropped: Course[];
};

type Actions = {
  addCourse: (c: Course) => void;
  dropCourse: (courseId: string) => void;
  restoreCourse: (courseId: string) => void;
  removeCourse: (courseId: string) => void;
  setGrade: (courseId: string, grade: GradeLetter) => void;
  gpa: () => number;
};

const gradePoint: Record<Exclude<GradeLetter,'W'>, number> = {
  A: 4.0, 'B+': 3.5, B: 3.0, 'C+': 2.5, C: 2.0, 'D+': 1.5, D: 1.0, F: 0
};

export const useCourseStore = create<State & Actions>()(
  devtools(
    persist(
      (set, get) => ({
        enrolled: [],
        dropped: [],

        addCourse: (c) =>
          set((s) => {
            // ถ้ามี id ซ้ำ ให้แทนที่
            const filtered = s.enrolled.filter(x => x.id !== c.id);
            return { ...s, enrolled: [...filtered, c] };
          }),

        dropCourse: (courseId) =>
          set((s) => {
            const target = s.enrolled.find(c => c.id === courseId);
            if (!target) return s as State & Actions;
            return {
              ...s,
              enrolled: s.enrolled.filter(c => c.id !== courseId),
              dropped: [target, ...s.dropped]
            };
          }),

        restoreCourse: (courseId) =>
          set((s) => {
            const target = s.dropped.find(c => c.id === courseId);
            if (!target) return s as State & Actions;
            return {
              ...s,
              dropped: s.dropped.filter(c => c.id !== courseId),
              enrolled: [target, ...s.enrolled]
            };
          }),

        removeCourse: (courseId) =>
          set((s) => ({ ...s, enrolled: s.enrolled.filter(c => c.id !== courseId) })),

        setGrade: (courseId, grade) =>
          set((s) => ({
            ...s,
            enrolled: s.enrolled.map(c => c.id === courseId ? { ...c, grade } : c)
          })),

        gpa: () => {
          const { enrolled } = get();
          let sumPoints = 0;
          let sumCredits = 0;
          for (const c of enrolled) {
            if (c.grade === 'W') continue; // ไม่นับ W
            sumPoints += (gradePoint[c.grade] ?? 0) * c.credits;
            sumCredits += c.credits;
          }
          return sumCredits === 0 ? 0 : +(sumPoints / sumCredits).toFixed(2);
        }
      }),
      {
        name: 'course-store',
        storage: createJSONStorage(() => localStorage),
        partialize: (s) => ({ enrolled: s.enrolled, dropped: s.dropped })
      }
    )
  )
);
