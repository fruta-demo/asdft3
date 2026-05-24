import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export function PartnerCta() {
  return (
    <section className="section-spacing bg-white pb-24">
      <div className="section-container">
        <Card className="rounded-xl border border-grey-200 bg-grey-100 p-0 shadow-none">
          <CardContent className="flex flex-col items-start justify-between gap-6 p-6 md:flex-row md:items-center md:p-8">
            <p className="text-heading text-grey-800">
              디자이너이신가요? 대행사이신가요?
            </p>

            <div className="flex flex-col items-start gap-4 md:items-end">
              <p className="max-w-md text-body text-grey-600 md:text-right">
                당신의 테마를 GOD에 올리면, 고객이 알아서 데모를 만들어 상담을
                신청합니다.
              </p>
              <Button
                asChild
                variant="outline"
                className="h-12 rounded-xl border-grey-300 bg-white px-5 text-sm font-semibold text-grey-800 hover:bg-grey-50"
              >
                <Link href="/partners">파트너 신청하기 →</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
