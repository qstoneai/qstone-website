import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "QSTONE — AI Development",
  description:
    "QSTONE는 기업 맞춤형 AI 솔루션을 설계하고 구현하는 AI 개발 전문 기업입니다.",
};

export default function HomePage() {
  return (
    <div>
      {/* ── Hero ─────────────────────────────────────── */}
      <section className="relative overflow-hidden py-20 md:py-32">
        {/* Background image — right half, fades into page on all four edges */}
        <div
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-[50%] md:block"
          aria-hidden="true"
        >
          <Image
            src="/images/hero-ai-visual-v2.jpg"
            alt=""
            fill
            className="object-cover opacity-55"
            priority
          />
          {/* left fade — strongest, merges image into background */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to right, #070c14 0%, rgba(7,12,20,0.88) 38%, rgba(7,12,20,0.22) 72%, transparent 100%)",
            }}
          />
          {/* top & bottom fade */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to bottom, #070c14 0%, transparent 18%, transparent 82%, #070c14 100%)",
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

        {/* Accent glow */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 50% at 50% -10%, rgba(56,189,248,0.07), transparent)",
          }}
        />

        {/* Content */}
        <div className="relative mx-auto max-w-5xl px-6">
          <div className="md:max-w-[660px]">
            <span className="mb-6 inline-flex items-center rounded-full border border-accent/25 bg-accent/5 px-3 py-1 text-xs font-medium tracking-wide text-accent/75">
              AI Development Company
            </span>
            <h1 className="mb-6 text-5xl font-bold leading-[1.08] tracking-tight text-slate-50 md:text-6xl">
              AI를 실제로
              <br />
              구현합니다.
            </h1>
            <p className="mb-10 max-w-xl text-base leading-relaxed text-slate-400 md:text-lg">
              QSTONE는 기업의 비즈니스 문제를 AI로 해결합니다.
              모델 개발부터 시스템 통합까지 — 직접 설계하고, 직접 만듭니다.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/contact"
                id="hero-cta-contact"
                className="rounded-md bg-accent px-6 py-2.5 text-sm font-semibold text-slate-900 transition-colors hover:bg-accent/90"
              >
                문의하기
              </Link>
              <Link
                href="/services"
                id="hero-cta-services"
                className="rounded-md border border-white/15 px-6 py-2.5 text-sm font-medium text-slate-300 transition-colors hover:border-white/30 hover:text-white"
              >
                서비스 보기
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Services ─────────────────────────────────── */}
      <section className="py-20 bg-surface">
        <div className="mx-auto max-w-5xl px-6">
          <p className="mb-8 text-xs font-semibold text-slate-500 uppercase tracking-widest">
            주요 서비스
          </p>
          <div className="divide-y divide-white/7 border-t border-white/7">
            {[
              {
                no: "01",
                title: "AI 모델 개발",
                desc: "LLM 파인튜닝, RAG 파이프라인, 분류·예측 모델—기업 데이터를 기반으로 실제 배포 가능한 AI 모델을 개발합니다.",
              },
              {
                no: "02",
                title: "AI 시스템 통합",
                desc: "개발된 AI를 기존 서비스·업무 시스템과 연결합니다. API 설계, MLOps 구축, 클라우드 배포까지 원스톱으로 지원합니다.",
              },
              {
                no: "03",
                title: "기술 자문",
                desc: "AI 도입 방향, 아키텍처 설계, 기술 스택 선정 등 AI 전환 과정에서 실질적인 기술 결정을 함께합니다.",
              },
            ].map((item) => (
              <div key={item.no} className="grid grid-cols-12 gap-4 py-7">
                <span className="col-span-1 pt-0.5 text-xs text-slate-600">
                  {item.no}
                </span>
                <h3 className="col-span-11 text-sm font-semibold text-slate-100 md:col-span-3">
                  {item.title}
                </h3>
                <p className="col-span-11 text-sm leading-relaxed text-slate-400 md:col-span-8 md:col-start-5">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-6 text-right">
            <Link
              href="/services"
              className="text-xs text-slate-500 transition-colors hover:text-accent"
            >
              서비스 전체 보기 →
            </Link>
          </div>
        </div>
      </section>

      {/* ── Trust signals ────────────────────────────── */}
      <section className="py-20 bg-elevated">
        <div className="mx-auto max-w-5xl px-6">
          <p className="mb-10 text-xs font-semibold text-slate-500 uppercase tracking-widest">
            왜 QSTONE인가
          </p>
          <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
            {[
              {
                title: "문제 중심 접근",
                body: "AI 기술을 먼저 제안하지 않습니다. 비즈니스 문제를 먼저 이해하고, 그에 맞는 방법론을 선택합니다.",
              },
              {
                title: "직접 구현",
                body: "전략 제언에서 끝나지 않습니다. 설계한 솔루션을 직접 개발하고 운영 환경에 배포합니다.",
              },
              {
                title: "운영 가능한 결과물",
                body: "납품 후에도 유지보수 가능한 코드와 문서를 제공합니다. 내재화와 장기 운영을 고려하여 만듭니다.",
              },
            ].map((item) => (
              <div key={item.title}>
                <h3 className="mb-3 text-sm font-semibold text-slate-100">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-400">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────── */}
      <section className="py-20">
        <div className="mx-auto max-w-5xl px-6 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="mb-1 text-base font-semibold text-slate-100">
              AI 도입을 검토 중이신가요?
            </h2>
            <p className="text-sm text-slate-400">
              개략적인 상황만으로도 충분합니다. 먼저 이야기 나눠봅시다.
            </p>
          </div>
          <Link
            href="/contact"
            id="home-bottom-cta"
            className="shrink-0 rounded-md bg-accent px-6 py-2.5 text-sm font-semibold text-slate-900 transition-colors hover:bg-accent/90"
          >
            문의하기
          </Link>
        </div>
      </section>
    </div>
  );
}
