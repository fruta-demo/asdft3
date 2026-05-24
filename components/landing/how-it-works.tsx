import { Card, CardContent } from "@/components/ui/card";

const steps = [
  {
    number: "01",
    title: "테마 고르기",
  },
  {
    number: "02",
    title: "'어떤 가게인가요?' 한 줄 적기",
  },
  {
    number: "03",
    title: "5분 기다리기",
  },
];

export function HowItWorks() {
  return (
    <section className="section-spacing bg-grey-50">
      <div className="section-container">
        <h2 className="text-display-large mb-10 text-grey-900">
          마법이 아닙니다. 3단계입니다.
        </h2>

        <div className="grid gap-4 md:grid-cols-3 md:gap-6">
          {steps.map((step) => (
            <Card
              key={step.number}
              className="rounded-xl border-none bg-white p-0 shadow-card"
            >
              <CardContent className="flex flex-col gap-3 p-5">
                <span className="text-sm font-semibold text-blue-500">
                  {step.number}
                </span>
                <p className="text-heading text-grey-900">{step.title}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
