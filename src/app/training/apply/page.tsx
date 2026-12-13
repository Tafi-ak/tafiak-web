"use client";

import { useActionState } from "react";
import { useState } from "react";
import { submitForm } from "./actions";
import Link from "next/link";
import { Metadata } from "next";








const TIMEZONES = [
  { label: "UTC-08:00 (US Pacific)", value: "America/Los_Angeles" },
  { label: "UTC-07:00 (US Mountain)", value: "America/Denver" },
  { label: "UTC-06:00 (US Central)", value: "America/Chicago" },
  { label: "UTC-05:00 (US Eastern)", value: "America/New_York" },
  { label: "UTC+00:00 (UTC / GMT)", value: "UTC" },
  { label: "UTC+01:00 (Central Europe)", value: "Europe/Berlin" },
  { label: "UTC+08:00 (China / Singapore)", value: "Asia/Singapore" },
  { label: "UTC+09:00 (Japan / Korea)", value: "Asia/Tokyo" },
  { label: "Other (enter manually)", value: "OTHER" },
];

const DAYS = [
  "Saturday",
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
];

function getShortTz(timeZone: string, customTz: string): string {
  if (!timeZone) return "";
  if (timeZone === "OTHER") return customTz.trim() || "Custom TZ";

  try {
    return (
      new Intl.DateTimeFormat("en-US", {
        timeZone,
        timeZoneName: "short",
      })
        .formatToParts(new Date())
        .find((part) => part.type === "timeZoneName")?.value || timeZone
    );
  } catch {
    return timeZone;
  }
}


function addTwoHours(startTime: string): string {
  if (!startTime || !startTime.includes(":")) return "";
  const [hours, minutes] = startTime.split(":").map(Number);
  const endHours = (hours + 2) % 24;
  return `${String(endHours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;

}


function formatTo12Hour(time24: string): string {
  if (!time24 || !time24.includes(":")) return "";
  const [hours24, minutes] = time24.split(":").map(Number);
  const period = hours24 >= 12 ? "PM" : "AM";
  const hours12 = hours24 % 12 === 0 ? 12 : hours24 % 12;
  return `${hours12}:${String(minutes).padStart(2, "0")} ${period}`;
}









export default function ApplyPage() {
  const [state, formAction, isPending] = useActionState(submitForm, null);

// 1. State hooks first
  const [timeZone, setTimeZone] = useState("");
  const [customTz, setCustomTz] = useState("");
  const [day, setDay] = useState("");
  const [startTime, setStartTime] = useState("");
  

  // 2. Derived variables right below the hooks
  const isOther = timeZone === "OTHER";
  const selectedTzOption = TIMEZONES.find((tz) => tz.value === timeZone);
  const submittedTimeZone = isOther
    ? customTz.trim()
    : selectedTzOption?.label || timeZone;
  const endTime = addTwoHours(startTime);
  const shortTz = getShortTz(timeZone, customTz);
  const formattedSlot =
    submittedTimeZone && day && startTime
      ? `${day}, ${formatTo12Hour(startTime)} - ${formatTo12Hour(endTime)}, ${submittedTimeZone}`
      : "";


  return (
    <>
      <h1>Application Form</h1>

      <p>
        Apply for individualized, proof-based training tailored to national and
        international math olympiads. See the <Link href="/training">training</Link> page to learn what you are applying for.
      </p>

      <form action={formAction} className="application-form">

        <label className="form-headings">Student's Information</label>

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




        <label htmlFor="applicantType" className="form-label form-headings">
          Applicant Type
        </label>

        <select
          id="applicantType"
          name="applicantType"
          defaultValue=""
          required
          className="form-input"
        >
          <option value="" disabled>
            Select applicant type
          </option>
          <option value="OTIS Student">OTIS Enrolled</option>
          <option value="External Student">General Applicant</option>
        </select>

        <p className="form-hint">
          <span className="hint-icon" aria-hidden="true">&#9432;</span>{" "}
          Both receive the same curriculum and training. Select OTIS Enrolled if you are currently enrolled in OTIS, or General Applicant if you are not.
        </p>





        <label htmlFor="timeZone" className="form-headings">
          Schedule &amp; Availability
        </label>
            


        

          

          
        <div className="space-y-4">
          {/* 1. Time Zone Dropdown */}
          <div>
            <label htmlFor="display-timezone" className="block font-medium mb-1 display-time-zone-heading">
              Time zone
            </label>
            <select
              id="display-timezone"
              required
              value={timeZone}
              onChange={(e) => setTimeZone(e.target.value)}
              className="form-input w-full border rounded px-3 py-2"
            >
              <option value="" disabled>
                Select a time zone
              </option>
              {TIMEZONES.map((tz) => (
                <option key={tz.value} value={tz.value}>
                  {tz.label}
                </option>
              ))}
            </select>

            {isOther && (
              <div className="mt-2">
                <label htmlFor="custom-timezone" className="sr-only enter-your-time-zone">
                  Enter your time zone
                </label>
                <input
                  id="custom-timezone"
                  type="text"
                  required
                  value={customTz}
                  onChange={(e) => setCustomTz(e.target.value)}
                  placeholder="e.g., UTC+05:30"
                  className="form-input w-full border rounded px-3 py-2"
                />
              </div>
            )}
            <input type="hidden" name="timeZone" value={submittedTimeZone} />
          </div>




          <div>
            <label htmlFor="preferred-day" className="block font-medium mb-1 preferred-2-hour-time-slot">
              Preferred 2-hour time slot {shortTz ? `(${shortTz})` : ""}
            </label>

            <div className="slot-row">
              <select
                id="preferred-day"
                name="preferredDay"
                required
                value={day}
                onChange={(e) => setDay(e.target.value)}
                className="form-input slot-day"
              >
                <option value="" disabled>
                  Select a day
                </option>
                {DAYS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>

              <input
                id="start-time"
                name="startTime"
                aria-label="Start time"
                type={startTime ? "time" : "text"}
                onFocus={(e) => {
                  e.target.type = "time";
                  e.target.showPicker?.();
                }}
                onBlur={(e) => {
                  if (!e.target.value) e.target.type = "text";
                }}
                placeholder="Select a time"
                required
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                className="form-input slot-time"
              />


              <span className="slot-separator">to</span>

              <input
                aria-label="End time"
                type="time"
                value={endTime}
                disabled
                className="form-input slot-time slot-disabled"
              />
              <input type="hidden" name="endTime" value={endTime} />


            </div>

            {submittedTimeZone && day && startTime && (
              <p className="slot-summary">
                Your slot is: <strong>{formattedSlot}</strong>
              </p>
            )}

            <input type="hidden" name="timeSlot" value={formattedSlot} />

          </div>

        </div>




        <p className="form-hint">
          <span className="hint-icon" aria-hidden="true">&#9432;</span>{" "}
          This form only requests one preferred time slot for now.
        </p>







        <label className="form-headings">
          Comments
        </label>


        <textarea
          name="additionalNotes"
          placeholder="Additional notes (optional)"
          rows={4}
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
          gap: 12px;
          max-width: 450px;
          margin: 0px auto;
        }

        .form-input {
          box-sizing: border-box;
          width: 100%;
          padding: 8px 8px;
          border: 1px solid #949aa2;
          border-radius: 5px;
          font-size: 15px;
          background-color: #ffffff;
          color: #000000;
          color-scheme: light;
        }

        .form-input:focus {
          border-color: #2563eb;
          outline: none;
        }

        .form-input::placeholder {
          color: #949aa2;
          font-size: 14px;
        }

        .form-headings {
          font-family: tahoma;
          font-size: 17px;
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

        .submit-btn:hover {
          background-color: #2e4c9f;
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
          color: #22d162;
          font-size: 16px;
          font-weight: 500;
          text-align: center;
        }

        select.form-input {
          font-size: 14px;
          background-color: #ffffff;
          color: #000000;
          -webkit-appearance: none;
          appearance: none;
          padding-right: 28px;
          background-image:
            linear-gradient(45deg, transparent 50%, #6b7280 50%),
            linear-gradient(135deg, #6b7280 50%, transparent 50%);
          background-position:
            calc(100% - 15px) center,
            calc(100% - 10px) center;
          background-size:
            5px 5px,
            5px 5px;
          background-repeat: no-repeat;
        }



        select.form-input:invalid {
          color: #949aa2;
        }

        select.form-input option {
          font-size: 14px;
          background-color: #ffffff;
          color: #000000;
        }

        input[type="time"].form-input {
          background-color: #ffffff;
          color: #000000;
        }







        #start-time {
          position: relative;
          -webkit-appearance: none;
          appearance: none;
          padding-right: 28px;
          background-image: url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiM2YjcyODAiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48Y2lyY2xlIGN4PSIxMiIgY3k9IjEyIiByPSIxMCIvPjxwb2x5bGluZSBwb2ludHM9IjEyIDYgMTIgMTIgMTYgMTQiLz48L3N2Zz4=");
          background-repeat: no-repeat;
          background-position: right 8px center;
          background-size: 15px 15px;
        }

        #start-time::-webkit-calendar-picker-indicator {
          opacity: 0;
          position: absolute;
          right: 0;
          width: 28px;
          height: 100%;
          cursor: pointer;
        }






















        .form-hint {
          display: block;
          margin: 0;
          font-size: 13px;
          color: #64748b;
          line-height: 1.4;
        }

        .hint-icon {
          color: #cf9f11;
          font-size: 13px;
          line-height: 1.3;
          flex-shrink: 0;
        }

        .schedule-section {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .slot-input {
          padding: 6px 8px;
          font-size: 13px;
        }

        .slot-row {
          display: flex;
          flex-direction: row;
          flex-wrap: nowrap;
          align-items: center;
          gap: 8px;
          width: 100%;
        }

        .slot-row .form-input {
          width: auto;
          min-width: 0;
          margin: 0;
          height: 36px;
        }

        .slot-day {
          flex: 0.9;
        }

        .slot-time {
          flex: 1;
        }

        .form-input:disabled,
        .slot-disabled {
          background-color: #e8eaec !important;
          color: #6b7280 !important;
          -webkit-text-fill-color: #6b7280;
          background-image: none !important;
          -webkit-appearance: none;
          appearance: none;
          opacity: 1;
          cursor: not-allowed;
        }

        .form-input:disabled::-webkit-calendar-picker-indicator,
        .slot-disabled::-webkit-calendar-picker-indicator {
          display: none !important;
          -webkit-appearance: none;
        }




        .slot-separator,
        .slot-tz {
          flex-shrink: 0;
          white-space: nowrap;
          font-size: 0.9rem;
        }

        .slot-summary {
          margin-bottom: 0px;
          margin-top: 15px;
          font-size: 0.875rem;
          color: #4b5563;
        }

        .slot-summary strong {
          font-family: "Manrope", "Inter", sans-serif;
          font-weight: 600;
          color: #1e3a8a;
          font-variant-numeric: tabular-nums;
        }

        .display-time-zone-heading {
          display: block;
          font-size: 15px;
          margin-bottom: 3px;
        }

        .enter-your-time-zone {
          display: block;
          font-size: 15px;
          margin-top: 10px;
          margin-bottom: 3px;
        }

        .preferred-2-hour-time-slot {
          display: block;
          font-size: 15px;
          margin-top: 10px;
          margin-bottom: 3px;
        }

        @media (max-width: 480px) {
          .slot-row {
            flex-wrap: wrap;
          }
          .slot-day {
            flex-basis: 100%;
          }
        }





      `}</style>
    </>
  );
}
