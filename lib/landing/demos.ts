export type DemoItem = {
  slug: string;
  category: string;
  name: string;
};

export const demos: DemoItem[] = [
  {
    slug: "cafe-ahead",
    category: "카페",
    name: "카페 아헤드",
  },
  {
    slug: "studio-mono",
    category: "디자인 스튜디오",
    name: "스튜디오 모노",
  },
  {
    slug: "salon-rosa",
    category: "미용실",
    name: "살롱 로사",
  },
  {
    slug: "workshop-oak",
    category: "목공방",
    name: "오크 공방",
  },
];
