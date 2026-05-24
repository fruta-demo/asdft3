const comparisons = [
  {
    label: "입력 항목 수",
    god: "한두 줄이면 끝",
    other: "20개 이상 채워야 함",
  },
  {
    label: "빈 항목",
    god: "고드가 자동으로 채워요",
    other: "빈 채로 발행됩니다",
  },
  {
    label: "디자인",
    god: "어떻게 채워도 디자인이 깨지지 않아요",
    other: "사장님이 직접 맞춰야 합니다",
  },
  {
    label: "결과 확인",
    god: "5분이면 진짜 사이트로 봐요",
    other: "시안 보고 수정하고 일주일",
  },
];

export function WhyGod() {
  return (
    <section className="section-spacing bg-grey-50">
      <div className="section-container">
        <div className="mb-10 flex flex-col gap-3">
          <h2 className="text-display-large text-grey-900">
            다른 빌더랑 뭐가 다른가요?
          </h2>
          <p className="text-lg text-grey-600">
            더 좋다는 말 대신, 차이만 보여드릴게요.
          </p>
        </div>

        <div className="overflow-hidden rounded-xl bg-white shadow-card">
          <div className="hidden grid-cols-[1fr_1fr_1fr] border-b border-grey-200 bg-grey-50 md:grid">
            <div className="p-4" />
            <div className="border-l border-grey-200 p-4 text-sm font-semibold text-blue-500">
              GOD
            </div>
            <div className="border-l border-grey-200 p-4 text-sm font-semibold text-grey-700">
              보통의 사이트 빌더
            </div>
          </div>

          {comparisons.map((row, index) => (
            <div
              key={row.label}
              className={`grid gap-4 border-grey-200 p-5 md:grid-cols-[1fr_1fr_1fr] md:gap-0 md:p-0 ${
                index < comparisons.length - 1 ? "border-b" : ""
              }`}
            >
              <div className="text-sm font-semibold text-grey-800 md:p-5">
                {row.label}
              </div>
              <div className="rounded-lg bg-blue-50 p-4 md:rounded-none md:border-l md:border-grey-200 md:bg-blue-50/50 md:p-5">
                <span className="mb-1 block text-xs font-semibold text-blue-500 md:hidden">
                  GOD
                </span>
                <p className="text-body text-grey-800">{row.god}</p>
              </div>
              <div className="rounded-lg bg-grey-50 p-4 md:rounded-none md:border-l md:border-grey-200 md:bg-white md:p-5">
                <span className="mb-1 block text-xs font-semibold text-grey-500 md:hidden">
                  보통의 사이트 빌더
                </span>
                <p className="text-body text-grey-600">{row.other}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
