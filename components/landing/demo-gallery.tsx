import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { demos } from "@/lib/landing/demos";

export function DemoGallery() {
  return (
    <section className="section-spacing bg-white">
      <div className="section-container">
        <h2 className="text-display-large mb-10 text-grey-900">
          이미 만들어진 데모를 직접 만져보세요
        </h2>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {demos.map((demo) => (
            <Card
              key={demo.slug}
              className="overflow-hidden rounded-xl border-none bg-white p-0 shadow-card"
            >
              <CardContent className="flex flex-col gap-4 p-4">
                <div className="flex aspect-[9/16] items-center justify-center rounded-lg bg-grey-100">
                  <span className="text-xs text-grey-400">미리보기</span>
                </div>

                <div className="flex flex-col gap-2">
                  <Badge
                    variant="secondary"
                    className="w-fit rounded-xl bg-blue-50 px-2 py-0.5 text-xs font-bold text-blue-600"
                  >
                    {demo.category}
                  </Badge>
                  <p className="text-heading text-grey-900">{demo.name}</p>
                  <Link
                    href={`/${demo.slug}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-blue-500 hover:text-blue-600"
                  >
                    열어보기 →
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
