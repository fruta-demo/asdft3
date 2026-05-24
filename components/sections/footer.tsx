import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-grey-200 bg-white py-10">
      <div className="section-container">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="flex flex-col gap-2">
            <span className="text-lg font-bold text-grey-900">GOD</span>
            <span className="text-caption">made with GOD</span>
          </div>

          <div className="flex flex-col gap-1 text-body text-grey-600">
            <span>(주)고드 · 사업자등록번호 000-00-00000</span>
            <span>서울특별시 강남구 테헤란로 000</span>
            <a
              href="mailto:hello@godweb.com"
              className="text-blue-500 hover:text-blue-600"
            >
              hello@godweb.com
            </a>
          </div>

          <div className="flex gap-4 text-body">
            <Link
              href="/terms"
              className="text-grey-600 hover:text-grey-800"
            >
              이용약관
            </Link>
            <Link
              href="/privacy"
              className="text-grey-600 hover:text-grey-800"
            >
              개인정보처리방침
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
