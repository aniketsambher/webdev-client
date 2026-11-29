"use client";

import { useState } from "react";
import * as client from "./client";

const SYMBOLS: Record<string, string> = {
  add: "+",
  subtract: "-",
  multiply: "×",
  divide: "÷",
};
const input = "w-24 rounded border border-neutral-300 px-3 py-1.5";

export default function CalculatorNextWebApiClient() {
  const [a, setA] = useState("3");
  const [b, setB] = useState("5");
  const [operation, setOperation] = useState("add");
  const [result, setResult] = useState("");
  const [error, setError] = useState("");
  const calculate = async (op = operation) => {
    try {
      const data = await client.calculate(a, b, op);
      if (data.error) {
        setError(data.error);
        setResult("");
        return;
      }
      setError("");
      setResult(`${data.a} ${SYMBOLS[op]} ${data.b} = ${data.result}`);
    } catch (e) {
      setError((e as Error).message);
      setResult("");
    }
  };
  return (
    <div id="wd-calculator-next-api">
      <h3>Calculator (Next.js Web API)</h3>
      <div className="flex flex-wrap items-center gap-2">
        <label htmlFor="wd-calculator-a">A:</label>
        <input id="wd-calculator-a" type="number" className={input} value={a}
          onChange={(e) => setA(e.target.value)} />
        <label htmlFor="wd-calculator-b">B:</label>
        <input id="wd-calculator-b" type="number" className={input} value={b}
          onChange={(e) => setB(e.target.value)} />
        <label htmlFor="wd-calculator-operation">Operation:</label>
        <select id="wd-calculator-operation" className="rounded border border-neutral-300 px-3 py-1.5"
          value={operation}
          onChange={(e) => {
            setOperation(e.target.value);
            calculate(e.target.value);
          }}>
          <option value="add">+</option>
          <option value="subtract">-</option>
          <option value="multiply">×</option>
          <option value="divide">÷</option>
        </select>
        <button type="button" id="wd-calculator-calculate"
          className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
          onClick={() => calculate()}>
          Calculate
        </button>
      </div>
      <input id="wd-calculator-result" readOnly value={result}
        className="mt-2 block w-64 rounded border border-neutral-300 bg-neutral-50 px-3 py-1.5" />
      {error && (
        <p id="wd-calculator-error" className="mt-2 rounded bg-red-100 px-3 py-2 text-red-800">
          {error}
        </p>
      )}
      <hr />
    </div>
  );
}
