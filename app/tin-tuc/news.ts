export type NewsArticle = {
  slug: string;
  title: string;
  cardTitle: string;
  category: "Sự kiện" | "Cộng đồng" | "Tin mới";
  image: string;
  date: string;
};

// Sample publication dates, fixed so static builds and sort order stay stable.
export const news = [
  {
    slug: "huda-wonderverse-2026",
    title: "HUDA Wonderverse 2026 Hòa nhịp cùng Cố đô",
    cardTitle: "HUDA – Huế Wonderverse Music Fest 2026",
    category: "Sự kiện",
    image: "wonderverse",
    date: "2026-06-25",
  },
  {
    slug: "huda-beach-water-fest-2026",
    title: "HUDA Beach Water Fest Gọi sóng hè 2026",
    cardTitle: "Đại nhạc hội biển sôi động HUDA Beach Water Fest 2026",
    category: "Sự kiện",
    image: "beach-water",
    date: "2026-08-03",
  },
  {
    slug: "huda-trao-qua-tet-mien-trung",
    title: "HUDA – Gửi Tết ấm Trao tình miền Trung",
    cardTitle: "Hành trình ý nghĩa HUDA trao quà Tết miền Trung",
    category: "Cộng đồng",
    image: "tet",
    date: "2026-05-26",
  },
  {
    slug: "huda-ice-blast-2018",
    title: "HUDA ICE BLAST – Chính thức ra mắt tại Huế 2018",
    cardTitle: "Dòng bia HUDA Ice Blast chính thức ra mắt tại Huế 2018",
    category: "Sự kiện",
    image: "ice-blast",
    date: "2026-04-28",
  },
  {
    slug: "huda-bong-da-bien",
    title: "HUDA – Bóng lăn trên cát Kết nối mùa hè",
    cardTitle: "Khuấy động mùa hè cùng Lễ hội bóng đá biển Huda",
    category: "Sự kiện",
    image: "football",
    date: "2026-06-03",
  },
  {
    slug: "huda-festival-hue-2024",
    title: "HUDA – Sắc hội Cố đô Festival Huế 2024",
    cardTitle: "Bùng nổ cảm xúc cùng lễ hội bia tại Festival Huế 2024",
    category: "Sự kiện",
    image: "festival",
    date: "2026-11-05",
  },
  {
    slug: "huda-sun-carnival-2025",
    title: "HUDA Sun Carnival 2025 Hẹn nhau dưới nắng hè",
    cardTitle: "Đại tiệc mùa hè bùng nổ HUDA Sun Carnival 2025",
    category: "Sự kiện",
    image: "sun-carnival",
    date: "2026-05-24",
  },
] as const satisfies readonly NewsArticle[];

export type NewsSlug = (typeof news)[number]["slug"];

export const newsHref = (slug: string) => `/tin-tuc/${slug}/`;
export const newsImage = (image: string) => `/images/news/${image}.webp`;
export const displayDate = (date: string) => date.split("-").reverse().join("/");
