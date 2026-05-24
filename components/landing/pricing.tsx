import { Card, CardContent } from "@/components/ui/card";

const plans = [
  {
    name: "무료 데모",
    price: "0원",
    features: [
      "2페이지 한정",
      "godweb.com/슬러그",
      "데모 영구 보존",
      "검색엔진 노출 X",
    ],
  },
  {
    name: "정식 발행",
    price: "월 9,900원",
    features: ["페이지 추가", "SEO", "문의 폼", "방문자 통계"],
    highlighted: true,
  },
  {
    name: "커스텀 도메인",
    price: "월 19,900원",
    features: ["자체 도메인 연결", "위 모든 기능"],
  },
];

export function Pricing() {
  return (
    <section className="section-spacing bg-white">
      <div className="section-container">
        <h2 className="text-display-large mb-10 text-grey-900">요금</h2>

        <div className="grid gap-6 md:grid-cols-3">
          {plans.map((plan) => (
            <Card
              key={plan.name}
              className={`rounded-xl border p-0 ${
                plan.highlighted
                  ? "border-blue-500 bg-white shadow-card"
                  : "border-grey-200 bg-white shadow-none"
              }`}
            >
              <CardContent className="flex h-full flex-col gap-5 p-6">
                <div className="flex flex-col gap-2">
                  <h3 className="text-heading text-grey-900">{plan.name}</h3>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-bold tabular-nums text-grey-900">
                      {plan.price}
                    </span>
                    <span className="text-caption">
                      (베타 기간 무료, 가격은 변경될 수 있어요)
                    </span>
                  </div>
                </div>

                <ul className="flex flex-1 flex-col gap-2">
                  {plan.features.map((feature) => (
                    <li key={feature} className="text-body text-grey-600">
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
