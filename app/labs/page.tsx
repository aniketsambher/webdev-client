import Link from "next/link";

export default function Labs() {
  return (
    <div id="wd-labs">
      <h1>Labs</h1>
      <h2>Aniket Sambher</h2>
      <ul>
          <li>
          <a href="https://github.com/aniketsambher/webdev-client" id="wd-github">
            GitHub Repository
          </a>
        </li>
        <li>
          <Link href="/labs/lab1">Lab 1: HTML Examples</Link>
        </li>
        <li>
          <Link href="/labs/lab2">Lab 2: CSS Basics</Link>
        </li>
        <li>
          <Link href="/labs/lab3">Lab 3: JavaScript Fundamentals</Link>
        </li>
        <li>
          <Link href="/labs/lab4" id="wd-lab4-link">Lab 4: React Basics</Link>
        </li>
        <li>
          <Link href="/labs/lab5" id="wd-lab5-link">Lab 5: Express REST APIs</Link>
        </li>
        <li>
            <Link href="/" id="wd-kambaz-link">
          Kambaz
        </Link>
        </li>
        <li>
          <a href="https://github.com/aniketsambher/webdev-server" id="wd-github-server">
            Node Server GitHub Repository
          </a>
        </li>
        <li>
          <a href={process.env.NEXT_PUBLIC_HTTP_SERVER} id="wd-server-root">
            Node Server
          </a>
        </li>
      </ul>
    </div>
  );
}