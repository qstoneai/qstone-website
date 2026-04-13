import type { Metadata } from "next";
import ContactClient from "./ContactClient";

export const metadata: Metadata = {
  title: "문의하기",
  description:
    "QSTONE에 문의하세요. AI 개발 프로젝트 논의, 기술 자문, 협업 제안 등 편하게 연락 주세요.",
};

export default function ContactPage() {
  return <ContactClient />;
}
