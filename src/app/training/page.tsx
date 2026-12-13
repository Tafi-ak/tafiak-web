import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Training",
}


export default function Training() {
  return (

    <div>
      <h1>The Program</h1>

      <p>
        I run a 1-on-1 math Olympiad proof-based training program for students worldwide preparing for national-level competitions and beyond (such as USAJMO/USAMO, BMO, CMO, TSTs, etc.).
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
          Weekly problem sets (psets) and handouts—see a sample handout on{" "}
          <a href="/pdf/pop.pdf" rel="noopener noreferrer">
            Power of a Point and its Linearity
          </a>
          .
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
        I accept a limited number of 1-on-1 students at a time to ensure thorough
        feedback on every proof. To apply or inquire about availability, please
        send an email with the following details:
      </p>
      <ul>
        <li>
          <strong>Introduction:</strong> Briefly introduce yourself, including your
          current grade and math background.
        </li>
        <li>
          <strong>Goals:</strong> Outline your goals for this academic year and
          the upcoming contests you are aiming for.
        </li>
        <li>
          <strong>Availability:</strong> Provide your weekly available time
          windows and your time zone (e.g., Friday 10:00 AM-1:00 PM, Sunday 7:00 PM-10:30
          PM, so on ...).
        </li>
      </ul>

      <div className="apply-action">
        <a
          href="training/apply"
          className="apply-btn"
        >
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
          width: 200px;
          padding: 10px 0px;
          border: none;
          border-radius: 5px;
          background-color: #1e3a8a !important;
          font-family: "Inter", "Manrope", Arial, sans-serif;
          color: #ffffff !important;
          font-size: 15px;
          font-weight: 500;
          text-align: center;
          -webkit-appearance: none;
          appearance: none;
          cursor: pointer;
          transition: background-color 0.15s ease;
        }

        .apply-btn:hover {
          background-color: #2e4c9f !important;
          text-decoration: none;
        }



      `}</style>
    </div>







    
  );
}