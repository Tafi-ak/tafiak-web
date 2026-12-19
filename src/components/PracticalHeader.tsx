import Link from "next/link";

export default function PracticalHeader() {
  return (

    <header className="practical-header">
      <nav>
        <a href="/practical">Practical</a>
        <a href="/practical/people">People</a>
        <a href="/">Main Site</a>
      </nav>
    </header>
    
  );
}
