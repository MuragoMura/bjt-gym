import Link from "next/link";
import { Furigana } from "@/components/Furigana";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-lg rounded-3xl border border-[#2d2a26] bg-[#161513] p-12 text-center ink-wash">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#c9a96e]/10 mb-4">
        <span className="text-2xl font-bold text-[#c9a96e]">404</span>
      </div>
      <h1 className="text-2xl font-bold text-[#f5f0e6]">Page not found</h1>
      <p className="mt-2 text-sm text-[#9e9a90]">
        <Furigana ja="このページは存在しません" reading="このページ は そんざい しません" rubyClass="text-[8px] text-[#9e9a90]/60" />
      </p>
      <Link
        href="/"
        className="btn-press mt-6 inline-flex items-center gap-2 rounded-xl bg-[#c84a3e] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#d4533e] transition-colors"
      >
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
        </svg>
        Back to home
      </Link>
    </div>
  );
}
