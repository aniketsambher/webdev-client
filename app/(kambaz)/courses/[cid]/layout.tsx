"use client";

import { ReactNode, useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { FaAlignJustify } from "react-icons/fa6";
import CourseNavigation from "./Navigation";
import Breadcrumb from "./Breadcrumb";
import { useCoursesStore } from "../../store/coursesStore";
import { isEnrolled, useEnrollmentsStore } from "../../store/enrollmentsStore";
import { useAccountContext } from "../../account/AccountContext";
import * as client from "../client";

export default function CoursesLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  const { cid } = useParams();
  const courseId = typeof cid === "string" ? cid : "";
  const courses = useCoursesStore((state) => state.courses);
  const setCourses = useCoursesStore((state) => state.setCourses);
  const course = courses.find((c) => c._id === courseId);
  const courseCached = course !== undefined;
  const [showCourseNav, setShowCourseNav] = useState(true);
  const router = useRouter();
  const { currentUser } = useAccountContext();
  const enrollments = useEnrollmentsStore((state) => state.enrollments);
  const setEnrollments = useEnrollmentsStore((state) => state.setEnrollments);
  const [enrollmentsLoaded, setEnrollmentsLoaded] = useState(false);

  // After a refresh the caches are empty, so read the course name from Express
  useEffect(() => {
    if (courseCached) return;
    const loadCourses = async () => {
      try {
        setCourses(await client.fetchAllCourses());
      } catch {
        /* the server may be down; the breadcrumb stays blank */
      }
    };
    loadCourses();
  }, [courseCached, setCourses]);
  useEffect(() => {
    if (!currentUser) return;
    const loadEnrollments = async () => {
      try {
        setEnrollments(await client.fetchEnrollments());
      } finally {
        setEnrollmentsLoaded(true);
      }
    };
    loadEnrollments();
  }, [currentUser, setEnrollments]);

  // Signed-out visitors see every course; signed-in users only their enrolled ones
  const pending = currentUser !== null && !enrollmentsLoaded;
  const allowed =
    !currentUser || isEnrolled(enrollments, currentUser._id, courseId);

  useEffect(() => {
    if (!pending && !allowed) router.replace("/dashboard");
  }, [pending, allowed, router]);

  if (pending || !allowed) return null;

  return (
    <div id="wd-courses">
      <h2 className="text-2xl font-semibold text-red-600">
        <FaAlignJustify
          className="me-4 mb-1 inline cursor-pointer text-xl"
          onClick={() => setShowCourseNav(!showCourseNav)}
          title="Toggle course navigation"
        />
        <Breadcrumb course={course} />
      </h2>
      <hr className="my-3" />
      <div className="flex gap-4">
        {showCourseNav ? (
          <div className="hidden w-[140px] shrink-0 md:block">
            <CourseNavigation cid={courseId} />
          </div>
        ) : null}
        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </div>
  );
}