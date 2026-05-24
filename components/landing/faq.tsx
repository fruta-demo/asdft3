"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const faqItems = [
  {
    question: "사진이 없어도 되나요?",
    answer:
      "고드가 업종에 맞는 무료 이미지를 자동으로 채웁니다. 나중에 교체할 수 있어요.",
  },
  {
    question: "내 도메인을 쓸 수 있나요?",
    answer: "유료 플랜에서 가능합니다.",
  },
  {
    question: "디자인 수정도 되나요?",
    answer:
      "텍스트와 이미지는 관리자 페이지에서 자유롭게. 큰 구조 변경은 테마를 바꾸시면 됩니다.",
  },
  {
    question: "기존 사이트가 있어요. 옮길 수 있나요?",
    answer:
      "URL을 보내주시면 콘텐츠를 자동으로 옮겨드리는 기능을 준비 중입니다.",
  },
  {
    question: "정말 5분 안에 되나요?",
    answer: "평균 1~5분. 길어지면 이메일로 링크를 보내드려요.",
  },
  {
    question: "데이터는 안전한가요?",
    answer:
      "모든 데이터는 Supabase에 저장되며, 사장님 본인만 접근할 수 있습니다.",
  },
];

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="section-spacing bg-grey-50">
      <div className="section-container max-w-3xl">
        <h2 className="text-display-large mb-10 text-grey-900">자주 묻는 질문</h2>

        <div className="flex flex-col gap-3">
          {faqItems.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={item.question}
                className="overflow-hidden rounded-xl bg-white shadow-card"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="text-heading text-grey-900">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={cn(
                      "size-5 shrink-0 text-grey-500 transition-transform duration-200",
                      isOpen && "rotate-180"
                    )}
                  />
                </button>

                {isOpen && (
                  <div className="border-t border-grey-200 px-5 pb-5 pt-3">
                    <p className="text-body text-grey-600">{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
