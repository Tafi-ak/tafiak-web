import Link from "next/link";

export default function PracticalHeader() {
  return (

    <header className="practical-header">
      <nav>
        <Link href="/practical">Practical</Link>
        <Link href="/practical/people">People</Link>
        <Link href="/">Main Site</Link>
      </nav>
    </header>
    
  );
}
