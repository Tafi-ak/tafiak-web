import { redirect } from "next/navigation";

export const instant = false;

export default function PracticalPage() {
  redirect("/practical/writers");
}
