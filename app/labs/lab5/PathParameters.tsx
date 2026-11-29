"use client";

import { useState } from "react";

const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
const input = "w-24 rounded border border-neutral-300 px-3 py-1.5";
const button = "rounded px-3 py-1.5 text-sm font-medium text-white no-underline";

export default function PathParameters() {
  const [a, setA] = useState("34");
  const [b, setB] = useState("23");
  return (
    <div id="wd-path-parameters">
      <h3>Path Parameters</h3>
      <div className="mb-2 flex gap-2">
        <input id="wd-path-a" type="number" className={input} value={a}
          onChange={(e) => setA(e.target.value)} />
        <input id="wd-path-b" type="number" className={input} value={b}
          onChange={(e) => setB(e.target.value)} />
      </div>
      <div className="flex flex-wrap gap-2">
        <a id="wd-path-parameter-add" className={`${button} bg-blue-600`}
          href={`${HTTP_SERVER}/lab5/add/${a}/${b}`}>
          Add {a} + {b}
        </a>
        <a id="wd-path-parameter-subtract" className={`${button} bg-red-600`}
          href={`${HTTP_SERVER}/lab5/subtract/${a}/${b}`}>
          Subtract {a} - {b}
        </a>
        <a id="wd-path-parameter-multiply" className={`${button} bg-green-600`}
          href={`${HTTP_SERVER}/lab5/multiply/${a}/${b}`}>
          Multiply {a} &times; {b}
        </a>
        <a id="wd-path-parameter-divide" className={`${button} bg-yellow-600`}
          href={`${HTTP_SERVER}/lab5/divide/${a}/${b}`}>
          Divide {a} &divide; {b}
        </a>
      </div>
      <hr />
    </div>
  );
}
