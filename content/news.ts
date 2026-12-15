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
    title: "HUDA Wonderverse 2026 Đánh thức nhịp đêm Cố đô",
    cardTitle: "Đêm nhạc Cố đô cùng HUDA Wonderverse 2026",
    category: "Sự kiện",
    image: "wonderverse",
    date: "2026-06-25",
  },
  {
    slug: "huda-beach-water-fest-2026",
    title: "HUDA Beach Water Fest 2026 Đón sóng, bung hết chất hè",
    cardTitle: "Đón sóng mát, quẩy hết mình cùng HUDA Beach Water Fest",
    category: "Sự kiện",
    image: "beach-water",
    date: "2026-08-03",
  },
  {
    slug: "huda-trao-qua-tet-mien-trung",
    title: "HUDA – Trọn nghĩa miền Trung Sẻ chia Tết ấm",
    cardTitle: "HUDA mang Tết sum vầy đến bà con miền Trung",
    category: "Cộng đồng",
    image: "tet",
    date: "2026-05-26",
  },
  {
    slug: "huda-ice-blast-2018",
    title: "HUDA ICE BLAST – Làn gió mát lạnh ra mắt tại Huế 2018",
    cardTitle: "HUDA Ice Blast – Đánh thức cơn sảng khoái mát lạnh",
    category: "Sự kiện",
    image: "ice-blast",
    date: "2026-04-28",
  },
  {
    slug: "huda-bong-da-bien",
    title: "HUDA – Sân cát rực lửa Gắn kết tình miền biển",
    cardTitle: "Cháy hết mình với Lễ hội bóng đá biển HUDA",
    category: "Sự kiện",
    image: "football",
    date: "2026-06-03",
  },
  {
    slug: "huda-festival-hue-2024",
    title: "HUDA – Thắp sáng cuộc vui tại Festival Huế 2024",
    cardTitle: "Thắp lửa cuộc vui cùng HUDA giữa Festival Huế",
    category: "Sự kiện",
    image: "festival",
    date: "2026-11-05",
  },
  {
    slug: "huda-sun-carnival-2025",
    title: "HUDA Sun Carnival 2025 Hội ngộ giữa nắng vàng",
    cardTitle: "Rực nắng cuộc vui với HUDA Sun Carnival 2025",
    category: "Sự kiện",
    image: "sun-carnival",
    date: "2026-05-24",
  },
] as const satisfies readonly NewsArticle[];

export type NewsSlug = (typeof news)[number]["slug"];

export const newsHref = (slug: string) => `/tin-tuc/${slug}/`;
export const newsImage = (image: string) => `/images/news/${image}.webp`;
export const displayDate = (date: string) => date.split("-").reverse().join("/");
