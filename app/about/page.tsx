import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "회사소개",
  description:
    "QSTONE는 AI 모델 개발과 시스템 통합을 전문으로 하는 AI 개발 기업입니다.",
};

export default function AboutPage() {
  return (
    <div>
      {/* ── Header ───────────────────────────────────── */}
      <section className="relative overflow-hidden py-16 md:py-28">
        {/* Right-side background image — replace src with /images/about-banner.jpg when ready */}
        <div
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-[52%] md:block"
          aria-hidden="true"
        >
          <Image
            src="/images/about-banner.jpg"
            alt=""
            fill
            className="object-cover opacity-55"
            priority
          />
          {/* left fade — strongest */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to right, #070c14 0%, rgba(7,12,20,0.8) 28%, rgba(7,12,20,0.25) 62%, transparent 100%)",
            }}
          />
          {/* top & bottom fade */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to bottom, #070c14 0%, transparent 20%, transparent 80%, #070c14 100%)",
            }}
          />
          {/* right edge fade */}
          <div
            className="absolute inset-0"
            style={{
              background: "linear-gradient(to left, #070c14 0%, transparent 20%)",
            }}
          />
        </div>

        {/* Content */}
        <div className="relative mx-auto max-w-5xl px-6">
          <div className="md:max-w-[560px]">
            <p className="mb-4 text-xs font-semibold text-accent/75 uppercase tracking-widest">
              About
            </p>
            <h1 className="mb-5 text-4xl font-bold leading-tight tracking-tight text-slate-50 md:text-5xl">
              회사소개
            </h1>
            <p className="text-base leading-relaxed text-slate-400">
              QSTONE는 기업 환경에서 실제로 작동하는 AI 시스템을 만드는 것을
              목표로 합니다. 연구 수준의 AI를 운영 가능한 형태로 전환하는 것이
              핵심 역량입니다.
            </p>
          </div>
        </div>
      </section>

      {/* ── Overview + Info ──────────────────────────── */}
      <section className="py-16 md:py-20 bg-surface">
        <div className="mx-auto max-w-5xl px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
            {/* Text */}
            <div className="space-y-5 text-sm text-slate-400 leading-relaxed">
              <p>
                QSTONE는 AI 모델 개발, 시스템 통합, 기술 자문을 주요 서비스로
                하는 AI 개발 전문 기업입니다.
              </p>
              <p>
                LLM 파인튜닝, RAG 파이프라인, MLOps 구축 등 다양한 AI 기술
                영역에서 엔드투엔드 납품 경험을 보유하고 있습니다.
              </p>
              <p>
                기술 구현에만 집중하는 것이 아니라, 비즈니스 요구사항을 먼저
                이해하고 그에 맞는 현실적인 솔루션을 설계합니다.
              </p>
            </div>

            {/* Facts */}
            <div className="divide-y divide-white/7">
              {[
                { label: "설립", value: "2025년" },
                { label: "소재지", value: "서울특별시" },
                { label: "주요 기술", value: "LLM, MLOps, AI 시스템 통합" },
                { label: "이메일", value: "contact@qstone.ai" },
                { label: "전화", value: "010-7520-8585" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex justify-between py-3.5"
                >
                  <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">
                    {item.label}
                  </span>
                  <span className="text-sm text-slate-200">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────── */}
      <section className="py-16">
        <div className="mx-auto max-w-5xl px-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <p className="text-sm text-slate-400">
            프로젝트를 검토하고 싶으시거나 기술적 질문이 있으시면 편하게
            연락해 주세요.
          </p>
          <Link
            href="/contact"
            id="about-cta"
            className="shrink-0 rounded-md bg-accent px-6 py-2.5 text-sm font-semibold text-slate-900 hover:bg-accent/90 transition-colors"
          >
            문의하기
          </Link>
        </div>
      </section>
    </div>
  );
}
