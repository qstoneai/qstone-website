import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "서비스",
  description:
    "Qstone의 AI 모델 개발, 시스템 통합, 기술 자문 서비스를 소개합니다.",
};

interface Service {
  id: string;
  title: string;
  image?: string; // add path here when the file is ready
  description: string;
  scope: string[];
}

const services: Service[] = [
  {
    id: "model-development",
    title: "AI 모델 개발",
    // image: "/images/service-model-dev.jpg",
    description:
      "도메인 특화 데이터를 기반으로 LLM 파인튜닝, 분류·예측 모델, 멀티모달 시스템 등 실제 배포 가능한 AI 모델을 개발합니다.",
    scope: [
      "LLM 파인튜닝 및 RLHF",
      "RAG 파이프라인 설계",
      "분류·예측·이상탐지 모델",
      "멀티모달 시스템 개발",
      "컴퓨터 비전 기반 영상 분석 모델 개발",
      "모델 평가 및 품질 검증",
    ],
  },
  {
    id: "system-integration",
    title: "AI 시스템 통합",
    // image: "/images/service-system-integration.jpg",
    description:
      "개발된 AI 모델을 기존 업무 시스템과 통합합니다. API 설계, 인프라 구성, 배포 자동화까지 운영 환경 전반을 지원합니다.",
    scope: [
      "AI API 설계 및 구현",
      "기존 SaaS/ERP 연동",
      "MLOps 파이프라인 구축",
      "클라우드 인프라 설계 (AWS, GCP)",
      "모니터링 및 알림 설정",
      "운영 문서 및 인계 지원",
    ],
  },
  {
    id: "consulting",
    title: "기술 자문",
    description:
      "AI 도입 초기 단계에서 기술 타당성 검토, 아키텍처 설계, 팀 구성 방향 등 전략적 기술 결정을 지원합니다.",
    scope: [
      "AI 도입 타당성 분석",
      "기술 아키텍처 리뷰",
      "벤더 및 오픈소스 도구 선정",
      "데이터 전략 수립",
      "AI 팀 구성 및 역량 계획",
      "단계별 로드맵 수립",
    ],
  },
  {
    id: "training-education",
    title: "AI Training & Education",
    // image: "/images/service-training.jpg",
    description:
      "다수의 기업 및 정부기관을 대상으로 700시간 이상의 머신러닝·딥러닝 교육을 수행하였습니다. 실무 중심 커리큘럼을 기반으로, 조직의 AI 역량 내재화와 실제 적용을 목표로 한 교육을 제공합니다.",
    scope: [
      "기업 및 공공기관 대상 AI 전문 교육",
      "머신러닝·딥러닝 실무 중심 강의",
      "LLM 및 최신 AI 기술 트레이닝",
      "프로젝트 기반 커스터마이즈 교육",
      "데이터 분석 및 모델링 실습",
      "조직 내 AI 역량 강화 및 내재화 지원",
    ],
  },
];

export default function ServicesPage() {
  return (
    <div>
      {/* ── Header ───────────────────────────────────── */}
      <section className="relative overflow-hidden py-16 md:py-28">
        {/* Right-side background image — fades into page on all edges */}
        <div
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-[52%] md:block"
          aria-hidden="true"
        >
          <Image
            src="/images/services-banner.jpg"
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
              Services
            </p>
            <h1 className="mb-5 text-4xl font-bold leading-tight tracking-tight text-slate-50 md:text-5xl">
              서비스
            </h1>
            <p className="text-base leading-relaxed text-slate-400">
              AI 모델 개발부터 시스템 통합, 기술 자문까지
              필요한 단계에 맞춰 지원합니다.
            </p>
          </div>
        </div>
      </section>

      {/* ── Services ─────────────────────────────────── */}
      <section className="py-16 md:py-20 bg-surface">
        <div className="mx-auto max-w-5xl px-6">
          <div className="divide-y divide-white/7 border-t border-white/7">
            {services.map((service, i) => (
              <div
                key={service.id}
                id={service.id}
                className="grid grid-cols-1 gap-8 py-12 md:grid-cols-5"
              >
                {/* Left: optional image + meta */}
                <div className="md:col-span-2">
                  {service.image && (
                    <div className="relative mb-5 h-36 overflow-hidden rounded-lg">
                      <Image
                        src={service.image}
                        alt={service.title}
                        fill
                        className="object-cover opacity-80"
                      />
                      <div
                        className="pointer-events-none absolute inset-0"
                        style={{
                          background:
                            "linear-gradient(to bottom, transparent 40%, rgba(12,18,33,0.85) 100%)",
                        }}
                      />
                    </div>
                  )}
                  <div className="mb-2 text-xs text-slate-600">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <h2 className="mb-3 text-2xl font-bold tracking-tight text-slate-50">
                    {service.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-slate-400">
                    {service.description}
                  </p>
                </div>

                {/* Right: scope */}
                <div className="md:col-span-3">
                  <p className="mb-4 text-xs font-medium text-slate-500 uppercase tracking-wider">
                    수행 범위
                  </p>
                  <ul className="grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
                    {service.scope.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2.5 text-sm text-slate-300"
                      >
                        <span className="h-1 w-1 shrink-0 rounded-full bg-accent/60" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────── */}
      <section className="py-16">
        <div className="mx-auto max-w-5xl px-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <p className="text-sm text-slate-400">
            개략적인 요구사항만으로도 충분합니다. 먼저 이야기 나눠봅시다.
          </p>
          <Link
            href="/contact"
            id="services-cta"
            className="shrink-0 rounded-md bg-accent px-6 py-2.5 text-sm font-semibold text-slate-900 transition-colors hover:bg-accent/90"
          >
            문의하기
          </Link>
        </div>
      </section>
    </div>
  );
}
