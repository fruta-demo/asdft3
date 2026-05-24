import Link from "next/link";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="section-spacing bg-white">
      <div className="section-container">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col gap-6">
            <h1 className="text-display-hero text-grey-900">
              5분이면 내 가게 모바일 사이트.
            </h1>
            <p className="text-lg text-grey-600">
              비워둔 곳은 고드가 채워드려요.
            </p>

            <div className="flex flex-col gap-4 pt-2">
              <Button
                asChild
                size="lg"
                className="h-14 rounded-2xl bg-blue-500 px-5 text-[17px] font-semibold hover:bg-blue-600"
              >
                <a
                  href="https://app.godweb.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  내 사이트 데모 만들기
                </a>
              </Button>

              <Link
                href="/partners"
                className="text-sm font-semibold text-blue-500 hover:text-blue-600"
              >
                디자이너·대행사이신가요? 파트너로 함께하기 →
              </Link>
            </div>

            <p className="text-caption pt-2">
              이미 127명의 사장님이 GOD으로 데모를 만들었어요.
            </p>
          </div>

          <div className="flex justify-center lg:justify-end">
            <div className="w-full max-w-[280px]">
              <div className="rounded-[2rem] border border-grey-200 bg-grey-100 p-3 shadow-card">
                <div className="flex aspect-[9/19] items-center justify-center rounded-[1.5rem] bg-grey-200">
                  <span className="text-sm text-grey-500">데모 미리보기</span>
                  {/* TODO: 실제 데모 임베드 */}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
