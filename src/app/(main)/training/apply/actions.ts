"use server";

import { turso } from "@/lib/turso";

  export async function submitForm(
  prevState: { success: boolean } | null,
  formData: FormData
  ) {

  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const country = formData.get("country") as string;
  const graduationYear = formData.get("graduationYear") as string;
  const applicantType = formData.get("applicantType") as string;
  const timeZone = formData.get("timeZone") as string;
  const preferredDay = formData.get("preferredDay") as string;
  const startTime = formData.get("startTime") as string;
  const timeSlot = formData.get("timeSlot") as string;
  const additionalNotes = formData.get("additionalNotes") as string;


  await turso.execute(`
    CREATE TABLE IF NOT EXISTS applications (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      "Name" TEXT NOT NULL,
      "Email" TEXT NOT NULL,
      "Country" TEXT NOT NULL,
      "Graduation Year" INTEGER NOT NULL,
      "Applicant Type" TEXT NOT NULL,
      "Time Zone" TEXT NOT NULL,
      "Preferred Day" TEXT NOT NULL,
      "Start Time" TEXT NOT NULL,
      "Time Slot" TEXT NOT NULL,
      "Additional Notes" TEXT
    );
  `);

  await turso.execute({
    sql: 'INSERT INTO applications ("Name", "Email", "Country", "Graduation Year", "Applicant Type", "Time Zone", "Preferred Day", "Start Time", "Time Slot", "Additional Notes") VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
    args: [name, email, country, graduationYear, applicantType, timeZone, preferredDay, startTime, timeSlot, additionalNotes],
  });

  return { success: true };
}
