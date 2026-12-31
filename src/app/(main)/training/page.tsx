import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Training",
}


export default function Training() {
  return (

    <div>
      <h1>The Program</h1>

      <p>
        I run a 1-on-1 proof-based math Olympiad training program for students
        worldwide preparing for national-level competitions and beyond (such as
        USAJMO/USAMO, BMO, CMO, and TSTs, etc.).
      </p>

      <h2>Format and Structure</h2>

      <p>
        See the{" "}
        <a href="/pdf/syllabus.pdf" rel="noopener noreferrer">
          full syllabus (PDF)
        </a>{" "}
        for curriculum details. The program consists of the following:
      </p>

      <ul className="program-structure-ul">
        <li>Weekly 2-hour 1-on-1 sessions.</li>
        <li>
          Weekly problem sets (psets) and handouts. See sample handouts:{" "}
          <ul className="sample-handouts-list">

            <li>
              <a href="/pdf/pop.pdf" rel="noopener noreferrer">
                Power of a Point and its Linearity (PDF)
              </a>
              .
            </li>
            <li>
              <a href="/pdf/inv-monov.pdf" rel="noopener noreferrer">
                Invariants and Monovariants (PDF)
              </a>
              .
            </li>
              
          </ul>
          
        </li>
        <li>Feedback on submitted pset solutions.</li>
      </ul>

      <p>
        <em>
          Note &mdash; A trial session can be arranged upon request to assess current level and ensure a good fit before beginning regular weekly sessions.
        </em>
      </p>

      <h2>Application</h2>

      <p>
        Send in your application through the button below, and we can set up everything from there. If you have any questions first, feel free to email me at <a href="mailto:kafi@tafiak.com">kafi@tafiak.com</a>.
      </p>

      <div className="apply-action">
        <a href="/training/apply" className="apply-btn">
          Apply Here
        </a>
      </div>

      <style>{/* css */`
        .apply-action {
          margin-top: 1.5rem;
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 1rem;
        }

        .apply-btn {
          display: block;
          width: 180px;
          padding: 10px 0px;
          border: none;
          border-radius: 5px;
          background-color: #1e3a8a !important;
          font-family: "Inter", "Manrope", Arial, sans-serif;
          color: #ffffff !important;
          font-size: 15px;
          font-weight: 500;
          text-align: center;
          text-decoration: none;
          -webkit-appearance: none;
          appearance: none;
          cursor: pointer;
          transition: background-color 0.15s ease;
        }

        .apply-btn:hover {
          background-color: #2e4c9f !important;
          text-decoration: none;
        }

        ul.sample-handouts-list{
          gap: 3px;
          margin-top: 8px;
        }

      `}</style>
    </div>








    
  );
}