"use client";

export default function GlobalError({ error, reset }) {
  return (
    <div className="mx-auto my-12 max-w-2xl rounded-2xl border-2 border-red-600 bg-red-50 p-6 text-zinc-900">
      <h2 className="text-lg font-black text-red-700">Exact Error Message:</h2>
      <pre className="mt-3 overflow-x-auto whitespace-pre-wrap rounded-lg bg-zinc-950 p-4 text-xs text-yellow-400">
        {error?.message || String(error)}
      </pre>
      <button
        onClick={() => reset()}
        className="mt-4 rounded-lg bg-zinc-950 px-4 py-2 text-xs font-bold text-yellow-400"
      >
        Try again
      </button>
    </div>
  );
}
