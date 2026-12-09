import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Now",
}


export default function Now() {
  return (
    
    <div>


      <h1>Now</h1>
      <span className="last-updated">Last updated: 8 December, 2026</span>

      <p>
        Here is what I am focused on these days (inspired by <a href="https://nownownow.com/about" target="_blank" rel="noopener noreferrer">Derek Sivers</a>&apos; now page idea).
      </p>

      <h2>Teaching</h2>

      <p>
        Running my 1-on-1 math Olympiad training program for students worldwide and writing new handouts for the curriculum. See my <Link href="/training">training</Link> page.
      </p>


      <h2>Academic Study</h2>

      <p>
        Preparing (or trying to, since I haven't done much so far) for my HSC board exams scheduled for June next year.
      </p>




      <h2>
        Hobbies
      </h2>

      <ul className="hobbies-ul">
        <li>
          I am more of a casual reader. Currently reading <a href="https://www.rokomari.com/book/194425/agatha-christie-somogro-1" target="_blank" rel="noopener noreferrer">Agatha Christie Somogro-1</a>, and the Bangla translation of <a href="https://www.rokomari.com/book/207896/give-and-take" target="_blank" rel="noopener noreferrer">Give and Take</a> by Adam Grant.
        </li>
        <li>
          Setting up the database for this site with <a href="https://turso.tech" target="_blank" rel="noopener noreferrer">Turso</a>.
        </li>
      </ul>





      <style>{/* css */`
        .last-updated{
          font-size: .9rem;
          font-style: italic;
        }
        .hobbies-ul{
          margin-top: 14px;
        }
      `}</style>


    </div>

  );
}