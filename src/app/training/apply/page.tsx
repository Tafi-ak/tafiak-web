import { submitForm } from "./actions";

export default function ApplyPage() {
  return (
    <form action={submitForm} className="flex flex-col gap-4 max-w-sm p-6">
      <input
        type="text"
        name="name"
        placeholder="Student Name"
        required
        className="border p-2 rounded"
      />
      <input
        type="text"
        name="country"
        placeholder="Country"
        required
        className="border p-2 rounded"
      />
      <button type="submit" className="bg-blue-600 text-white p-2 rounded">
        Submit
      </button>
    </form>
  );
}
