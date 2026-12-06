"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[BJT Gym]", error);
  }, [error]);

  return (
    <div className="mx-auto max-w-lg rounded-3xl border border-[#c84a3e]/30 bg-[#c84a3e]/5 p-8 text-center ink-wash">
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#c84a3e]/10 mb-4">
        <svg className="h-6 w-6 text-[#c84a3e]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
        </svg>
      </div>
      <h1 className="text-xl font-bold text-[#f5f0e6]">Something went wrong</h1>
      <p className="mt-3 text-sm text-[#9e9a90]">
        {error.message || "Unexpected error. Check the terminal for Prisma / DB issues."}
      </p>
      {error.digest ? (
        <p className="mt-2 font-mono text-xs text-[#5a5650]">Digest: {error.digest}</p>
      ) : null}
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={() => reset()}
          className="btn-press rounded-xl bg-[#c84a3e] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#d4533e] transition-colors"
        >
          Try again
        </button>
        <a
          href="/"
          className="btn-press inline-flex items-center gap-1 rounded-xl border border-[#2d2a26] bg-[#201e1b] px-5 py-2.5 text-sm text-[#f5f0e6] hover:border-[#3a3632] transition-colors"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
          </svg>
          Home
        </a>
      </div>
    </div>
  );
}
