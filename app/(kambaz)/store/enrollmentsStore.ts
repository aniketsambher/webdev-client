"use client";

import { create } from "zustand";

export type Enrollment = {
  _id: string;
  user: string;
  course: string;
};

// A client cache of the enrollments Express returned; the server is the source of truth
type EnrollmentsStore = {
  enrollments: Enrollment[];
  setEnrollments: (enrollments: Enrollment[]) => void;
  enroll: (enrollment: Enrollment) => void;
  unenroll: (userId: string, courseId: string) => void;
};

export const useEnrollmentsStore = create<EnrollmentsStore>((set) => ({
  enrollments: [],
  setEnrollments: (enrollments) => set({ enrollments }),
  enroll: (enrollment) =>
    set((state) =>
      isEnrolled(state.enrollments, enrollment.user, enrollment.course)
        ? state
        : { enrollments: [...state.enrollments, enrollment] },
    ),
  unenroll: (userId, courseId) =>
    set((state) => ({
      enrollments: state.enrollments.filter(
        (e) => !(e.user === userId && e.course === courseId),
      ),
    })),
}));

export function isEnrolled(
  enrollments: Enrollment[],
  userId: string | undefined,
  courseId: string,
) {
  return enrollments.some((e) => e.user === userId && e.course === courseId);
}
