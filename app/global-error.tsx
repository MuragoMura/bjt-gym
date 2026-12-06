"use client";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="ja">
      <body className="min-h-screen bg-[#0c0b0a] px-4 py-16 text-[#f5f0e6] antialiased">
        <div className="mx-auto max-w-lg rounded-3xl border border-[#c84a3e]/30 bg-[#c84a3e]/5 p-8 text-center ink-wash">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#c84a3e]/10 mb-4">
            <svg className="h-6 w-6 text-[#c84a3e]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
            </svg>
          </div>
          <h1 className="text-xl font-bold text-[#f5f0e6]">BJT Gym — critical error</h1>
          <p className="mt-3 text-sm text-[#9e9a90]">
            {error.message || "Root layout failed. Is SQLite / Prisma configured? Run npx prisma migrate dev in bjt-gym."}
          </p>
          <button
            type="button"
            onClick={() => reset()}
            className="btn-press mt-6 rounded-xl bg-[#c84a3e] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#d4533e] transition-colors"
          >
            Try again
          </button>
        </div>
      </body>
    </html>
  );
}
