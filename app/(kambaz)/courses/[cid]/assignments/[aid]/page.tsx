"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import * as client from "../../../client";
import {
  emptyAssignment,
  useAssignmentsStore,
  type Assignment,
} from "../../../../store/assignmentsStore";
import { useAccountContext } from "../../../../account/AccountContext";

const input = "w-full rounded border border-neutral-300 px-3 py-1.5";

export default function AssignmentEditor() {
  const { cid, aid } = useParams();
  const courseId = String(cid);
  const assignmentId = String(aid);
  const isNew = assignmentId === "new";
  const router = useRouter();
  const { currentUser } = useAccountContext();
  const isFaculty = currentUser?.role === "FACULTY";
  const assignments = useAssignmentsStore((state) => state.assignments);
  const setAssignments = useAssignmentsStore((state) => state.setAssignments);
  const addAssignment = useAssignmentsStore((state) => state.addAssignment);
  const updateAssignment = useAssignmentsStore((state) => state.updateAssignment);
  const cached = assignments.find(
    (a) => a._id === assignmentId && a.course === courseId,
  );

  // Edit a local draft so Cancel leaves the server and the cache untouched
  const [assignment, setAssignment] = useState<Assignment | undefined>(
    isNew ? { ...emptyAssignment, course: courseId } : cached,
  );
  const [loaded, setLoaded] = useState(isNew || cached !== undefined);

  // Opened directly or after a refresh: read the course's assignments from Express
  useEffect(() => {
    if (loaded) return;
    const load = async () => {
      try {
        const list = await client.findAssignmentsForCourse(courseId);
        setAssignments(list);
        setAssignment(list.find((a) => a._id === assignmentId));
      } finally {
        setLoaded(true);
      }
    };
    load();
  }, [loaded, courseId, assignmentId, setAssignments]);

  if (!loaded) return null;

  if (!assignment) {
    return (
      <div id="wd-assignments-editor">
        <p>Assignment not found in this course.</p>
        <Link href={`/courses/${courseId}/assignments`} id="wd-cancel">
          Back to Assignments
        </Link>
      </div>
    );
  }

  const save = async () => {
    if (isNew) {
      const created = await client.createAssignmentForCourse(courseId, {
        ...assignment,
        course: courseId,
      });
      addAssignment(created);
    } else {
      const saved = await client.updateAssignment(assignment);
      updateAssignment(saved);
    }
    router.push(`/courses/${courseId}/assignments`);
  };

  return (
    <div id="wd-assignments-editor" className="max-w-2xl">
      <label htmlFor="wd-name" className="mb-1 block font-medium">
        Assignment Name
      </label>
      <input
        id="wd-name"
        className={`${input} mb-2`}
        value={assignment.title}
        disabled={!isFaculty}
        onChange={(e) => setAssignment({ ...assignment, title: e.target.value })}
      />
      <div id="wd-assignment-id" className="mb-3 text-sm text-neutral-600">
        Assignment id: {assignmentId}
      </div>
      <textarea
        id="wd-description"
        className={`${input} mb-3`}
        rows={8}
        value={assignment.description}
        disabled={!isFaculty}
        onChange={(e) =>
          setAssignment({ ...assignment, description: e.target.value })
        }
      />
      <div className="grid grid-cols-[140px_1fr] items-center gap-3">
        <label htmlFor="wd-points" className="text-right">
          Points
        </label>
        <input
          id="wd-points"
          type="number"
          className={input}
          value={assignment.points}
          disabled={!isFaculty}
          onChange={(e) =>
            setAssignment({ ...assignment, points: Number(e.target.value) })
          }
        />
        <label htmlFor="wd-due-date" className="text-right">
          Due
        </label>
        <input
          id="wd-due-date"
          type="date"
          className={input}
          value={assignment.due}
          disabled={!isFaculty}
          onChange={(e) => setAssignment({ ...assignment, due: e.target.value })}
        />
        <label htmlFor="wd-available-from" className="text-right">
          Available from
        </label>
        <input
          id="wd-available-from"
          type="date"
          className={input}
          value={assignment.available}
          disabled={!isFaculty}
          onChange={(e) =>
            setAssignment({ ...assignment, available: e.target.value })
          }
        />
        <label htmlFor="wd-available-until" className="text-right">
          Until
        </label>
        <input
          id="wd-available-until"
          type="date"
          className={input}
          value={assignment.until ?? ""}
          disabled={!isFaculty}
          onChange={(e) => setAssignment({ ...assignment, until: e.target.value })}
        />
      </div>
      <hr className="my-4" />
      <div className="flex justify-end gap-2">
        <Link
          href={`/courses/${courseId}/assignments`}
          id="wd-cancel"
          className="rounded bg-neutral-200 px-4 py-2 text-sm text-black no-underline"
        >
          Cancel
        </Link>
        {isFaculty && (
          <button
            type="button"
            id="wd-save"
            onClick={save}
            className="rounded bg-red-600 px-4 py-2 text-sm text-white"
          >
            Save
          </button>
        )}
      </div>
    </div>
  );
}
