"use client";

export default function Error({ reset }) {
  return (
    <div className="flex flex-col gap-4 justify-center items-center min-h-[60vh]">
      <p className="text-gray-700">We could not load this page.</p>
      <button
        onClick={() => reset()}
        className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
      >
        Try again
      </button>
    </div>
  );
}
