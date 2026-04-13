"use client";

import Image from "next/image";
import { useState } from "react";

const inquiryTypes = [
  "AI 모델 개발",
  "AI 시스템 통합",
  "기술 자문",
  "기타 문의",
];

const inputClass =
  "w-full rounded-md border border-white/10 bg-elevated px-3 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-accent/50 focus:outline-none focus:ring-2 focus:ring-accent/15 transition-colors";

const labelClass = "block mb-1.5 text-xs font-medium text-slate-400";

export default function ContactClient() {
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    type: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <section className="py-24 bg-surface">
        <div className="mx-auto max-w-2xl px-6 text-center">
          <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-full border border-accent/25 bg-accent/10">
            <svg
              className="h-5 w-5 text-accent"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <h2 className="mb-3 text-xl font-semibold text-slate-50">
            문의가 접수되었습니다
          </h2>
          <p className="mb-8 text-sm text-slate-400">
            영업일 기준 1–2일 내로 회신드리겠습니다.
          </p>
          <button
            onClick={() => {
              setSubmitted(false);
              setForm({ name: "", company: "", email: "", type: "", message: "" });
            }}
            className="text-sm text-slate-500 underline underline-offset-4 hover:text-slate-200 transition-colors"
          >
            새 문의 작성
          </button>
        </div>
      </section>
    );
  }

  return (
    <div>
      {/* ── Header ───────────────────────────────────── */}
      <section className="relative overflow-hidden py-16 md:py-28">
        {/* Right-side background image — replace src with /images/contact-banner.jpg when ready */}
        <div
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-[52%] md:block"
          aria-hidden="true"
        >
          <Image
            src="/images/contact-banner.jpg"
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
              Contact
            </p>
            <h1 className="mb-5 text-4xl font-bold leading-tight tracking-tight text-slate-50 md:text-5xl">
              문의하기
            </h1>
            <p className="text-base leading-relaxed text-slate-400">
              프로젝트 개요나 기술적 질문을 보내주세요.
              구체적이지 않아도 괜찮습니다.
            </p>
          </div>
        </div>
      </section>

      {/* ── Form + Info ──────────────────────────────── */}
      <section className="py-16 md:py-20 bg-surface">
        <div className="mx-auto max-w-5xl px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">

            {/* Contact info */}
            <div>
              <h2 className="mb-6 text-sm font-semibold text-slate-100">
                연락처
              </h2>
              <div className="space-y-5">
                {[
                  { label: "이메일", value: "contact@qstone.ai" },
                  { label: "전화", value: "010-7520-8585" },
                  { label: "운영시간", value: "평일 09:00 – 18:00 KST" },
                  { label: "응답", value: "영업일 1–2일 내 회신" },
                ].map((item) => (
                  <div key={item.label}>
                    <p className="mb-0.5 text-xs font-medium text-slate-500 uppercase tracking-wider">
                      {item.label}
                    </p>
                    <p className="text-sm text-slate-200">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Form */}
            <div className="md:col-span-2">
              <form id="contact-form" onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="contact-name" className={labelClass}>
                      담당자 이름 *
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="홍길동"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-company" className={labelClass}>
                      회사명 *
                    </label>
                    <input
                      id="contact-company"
                      name="company"
                      type="text"
                      required
                      value={form.company}
                      onChange={handleChange}
                      placeholder="(주)회사이름"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-email" className={labelClass}>
                    이메일 *
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="name@company.com"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="contact-type" className={labelClass}>
                    문의 유형
                  </label>
                  <select
                    id="contact-type"
                    name="type"
                    value={form.type}
                    onChange={handleChange}
                    className={inputClass}
                  >
                    <option value="">선택 (선택사항)</option>
                    {inquiryTypes.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-message" className={labelClass}>
                    문의 내용 *
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={6}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="현재 상황, 해결하려는 문제, 일정이나 예산 규모 등 알려주실 수 있는 내용을 자유롭게 작성해 주세요."
                    className={`${inputClass} resize-none`}
                  />
                </div>

                <div className="flex items-start gap-2.5">
                  <input
                    id="contact-privacy"
                    type="checkbox"
                    required
                    className="mt-0.5 h-3.5 w-3.5 rounded accent-accent"
                  />
                  <label
                    htmlFor="contact-privacy"
                    className="text-xs text-slate-500 leading-relaxed"
                  >
                    문의 응대 목적의 개인정보 수집 및 이용에 동의합니다.
                  </label>
                </div>

                <button
                  id="contact-submit"
                  type="submit"
                  disabled={loading}
                  className="rounded-md bg-accent px-6 py-2.5 text-sm font-semibold text-slate-900 hover:bg-accent/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? "제출 중..." : "문의 제출"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
