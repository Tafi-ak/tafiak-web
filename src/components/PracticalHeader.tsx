import type { JSX } from "react";
import Link from "next/link";

export default function PracticalHeader(): JSX.Element {
  return (

    <header className="practical-header">
      <div className="practical-header-container">
        <Link href="/practical" className="practical-brand-title">
          Practical
        </Link>

        <nav className="practical-nav" aria-label="Practical navigation">
          <Link href="/practical" className="practical-nav-link">
            Home
          </Link>
          <Link href="/practical/writers" className="practical-nav-link">
            Writers
          </Link>
        </nav>
      </div>
    </header>

  );
}
