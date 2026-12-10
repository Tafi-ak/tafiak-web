"use server";

import { turso } from "@/lib/turso";

export async function submitForm(formData: FormData) {
  const name = formData.get("name") as string;
  const country = formData.get("country") as string;

  await turso.execute(`
    CREATE TABLE IF NOT EXISTS submissions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      country TEXT NOT NULL
    );
  `);

  await turso.execute({
    sql: "INSERT INTO submissions (name, country) VALUES (?, ?)",
    args: [name, country],
  });
}
