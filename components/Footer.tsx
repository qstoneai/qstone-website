import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-white/7">
      <div className="mx-auto max-w-5xl px-6 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <p className="text-sm font-bold tracking-widest text-slate-100 mb-1">QSTONE</p>
          <p className="text-xs text-slate-500">AI Development Company</p>
          <p className="text-xs text-slate-500 mt-1">contact@qstone.ai · 010-7520-8585</p>
        </div>

        <div className="flex flex-wrap gap-6">
          <Link href="/about" className="text-xs text-slate-500 hover:text-slate-200 transition-colors">
            회사소개
          </Link>
          <Link href="/services" className="text-xs text-slate-500 hover:text-slate-200 transition-colors">
            서비스
          </Link>
          <Link href="/contact" className="text-xs text-slate-500 hover:text-slate-200 transition-colors">
            문의
          </Link>
        </div>

        <p className="text-xs text-slate-600">
          &copy; {new Date().getFullYear()} QSTONE. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
