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
  const additionalNotes = formData.get("additionalNotes") as string;


  await turso.execute(`
    CREATE TABLE IF NOT EXISTS applications (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      country TEXT NOT NULL,
      graduationYear INTEGER NOT NULL,
      additionalNotes TEXT

      

    );
  `);

  await turso.execute({
    sql: "INSERT INTO applications (name, email, country, graduationYear, additionalNotes) VALUES (?, ?, ?, ?, ?)",
    args: [name, email, country, graduationYear, additionalNotes],
  });

  return { success: true };
}
