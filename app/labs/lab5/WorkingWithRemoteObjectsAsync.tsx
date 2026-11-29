"use client";

import { useEffect, useState } from "react";
import * as client from "./client";

const input = "rounded border border-neutral-300 px-3 py-1.5";

export default function WorkingWithRemoteObjectsAsynchronously() {
  const [assignment, setAssignment] = useState<client.Assignment | null>(null);
  const updateTitle = async () => {
    if (!assignment) return;
    setAssignment(await client.updateTitle(assignment.title));
  };
  useEffect(() => {
    const fetchAssignment = async () => {
      setAssignment(await client.fetchAssignment());
    };
    fetchAssignment();
  }, []);
  return (
    <div id="wd-asynchronous-objects">
      <h3>Working with Objects Asynchronously</h3>
      <h4>Assignment</h4>
      {assignment && (
        <div className="flex max-w-md flex-col gap-2">
          <input id="wd-async-assignment-title" className={input}
            value={assignment.title}
            onChange={(e) => setAssignment({ ...assignment, title: e.target.value })} />
          <textarea className={input} value={assignment.description}
            onChange={(e) =>
              setAssignment({ ...assignment, description: e.target.value })
            } />
          <input type="date" className={input} value={assignment.due}
            onChange={(e) => setAssignment({ ...assignment, due: e.target.value })} />
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={assignment.completed}
              onChange={(e) =>
                setAssignment({ ...assignment, completed: e.target.checked })
              } />
            Completed
          </label>
          <button type="button" id="wd-async-update-title"
            className="self-start rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
            onClick={updateTitle}>
            Update Title
          </button>
        </div>
      )}
      <pre>{JSON.stringify(assignment ?? {}, null, 2)}</pre>
      <hr />
    </div>
  );
}
