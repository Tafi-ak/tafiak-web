"use client";

import { useActionState } from "react";
import { submitForm } from "./actions";

export default function ApplyPage() {
  const [state, formAction, isPending] = useActionState(submitForm, null);

  return (
    <>
      <h1>Application Form</h1>

      <p>
        Individualized, proof-based training for students preparing for national and international math olympiads.
      </p>

      <form action={formAction} className="application-form">
        <input
          type="text"
          name="name"
          placeholder="Student Name"
          required
          className="form-input"
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          required
          className="form-input"
        />

        <input
          type="text"
          name="country"
          placeholder="Country"
          required
          className="form-input"
        />

        <input
          type="number"
          name="graduationYear"
          placeholder="Graduation Year"
          required
          className="form-input"
        />

        <textarea
          name="additionalNotes"
          placeholder="Additional notes (optional)"
          rows={3}
          className="form-input"
        />

        <label className="syllabus-check">
          <input type="checkbox" name="readSyllabus" required />
          <span>
            I have read the{" "}
            <a href="/pdf/syllabus.pdf" rel="noopener noreferrer">
              syllabus
            </a>
          </span>
        </label>

        <button type="submit" disabled={isPending} className="submit-btn">
          {isPending ? "Submitting..." : "Submit"}
        </button>

        {state?.success && <p className="submit-msg">Submitted</p>}
      </form>

      <style>{/* css */`
        .application-form {
          display: flex;
          flex-direction: column;
          gap: 14px;
          max-width: 400px;
          margin: 0px auto;
        }

        .form-input {
          box-sizing: border-box;
          width: 100%;
          padding: 8px 8px;
          border: 1px solid #949aa2;
          border-radius: 5px;
          font-size: 15px;
        }

        .form-input:focus {
          border-color: #2563eb;
          outline: none;
        }

        .form-input::placeholder {
          color: #949aa2;
          font-size: 14px;
        }

        .submit-btn {
          width: 100%;
          padding: 10px 0px;
          border: none;
          border-radius: 5px;
          background-color: #1e3a8a;
          color: #ffffff;
          font-size: 15px;
          cursor: pointer;
        }

        .submit-btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .syllabus-check {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 14px;
          color: #1e293b;
          cursor: pointer;
          user-select: none;
        }

        .syllabus-check input {
          width: 14px;
          height: 14px;
          accent-color: #2563eb;
          cursor: pointer;
        }

        .submit-msg {
          margin: 0;
          color: #16a34a;
          font-size: 15px;
          font-weight: 500;
          text-align: center;
        }

      `}</style>
    </>
  );
}
