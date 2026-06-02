"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-black text-white">
      <div className="rounded-2xl border border-red-500 p-6">
        <h2 className="mb-4 text-xl font-bold">
          Something went wrong
        </h2>

        <button
          onClick={() => reset()}
          className="rounded-lg bg-cyan-500 px-4 py-2 text-black"
        >
          Try Again
        </button>
      </div>
    </div>
  );
}