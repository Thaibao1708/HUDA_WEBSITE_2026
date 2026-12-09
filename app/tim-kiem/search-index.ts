import { products } from "../san-pham/products";
import { articleCopy } from "../tin-tuc/[slug]/article-copy";
import { news, newsHref, newsImage } from "../tin-tuc/news";
import { aboutCopy, aboutMilestones } from "../ve-huda/about-copy";
import { normalizeSearch } from "./normalize";

type Result = {
  type: "Sản phẩm" | "Câu chuyện" | "Tin tức";
  title: string;
  summary: string;
  image: string;
  href: string;
  content: string;
};

const stories: Result[] = [
  {
    type: "Câu chuyện",
    title: "Từ Huế, một thương hiệu của miền Trung",
    summary: "Ra đời năm 1990 tại Huế, HUDA gắn liền với đời sống và văn hóa miền Trung.",
    image: "/images/search/hue.webp",
    href: "/ve-huda/#history-title",
    content: `Về HUDA Lịch sử hình thành Dấu mốc ${aboutCopy.history} ${aboutMilestones.flat().join(" ")}`,
  },
  {
    type: "Câu chuyện",
    title: "Nhà máy Phú Bài, nơi HUDA được nấu",
    summary: aboutCopy.positioning,
    image: "/images/search/brewery.webp",
    href: "/ve-huda/#dinh-vi",
    content: "Về HUDA Định vị",
  },
  {
    type: "Câu chuyện",
    title: "Đậm tình miền Trung",
    summary: aboutCopy.values,
    image: "/images/about-values.webp",
    href: "/ve-huda/#gia-tri",
    content: "Về HUDA Giá trị",
  },
];

const productImages: Partial<Record<string, string>> = {
  "huda-original": "/images/search/original.webp",
  "huda-ice-twist": "/images/search/ice-twist.webp",
};

const index: Result[] = [
  ...stories,
  ...products.map((product): Result => ({
    type: "Sản phẩm",
    title: product.name,
    summary: product.compactDescription,
    image: productImages[product.slug] ?? `/images/catalog/${product.slug}-list.webp`,
    href: `/san-pham/${product.slug}/`,
    content: `${product.description} ${product.detail} ${product.compactDetail} ${product.alcohol} ${product.volume} ${product.packaging}`,
  })),
  ...news.map((article): Result => ({
    type: "Tin tức",
    title: article.title,
    summary: articleCopy[article.slug].heading,
    image:
      article.image === "ice-blast" ? "/images/search/ice-blast.webp" : newsImage(article.image),
    href: newsHref(article.slug),
    content: `${article.cardTitle} ${article.category} ${articleCopy[article.slug].paragraphs.join(" ")}`,
  })),
];

// ponytail: scan the static catalog; build an index only if the content grows enough to affect input latency.
export function searchSite(query: string) {
  if (!query) return [];
  const words = query.split(" ");
  return index.filter(({ title, summary, content, type }) => {
    const text = normalizeSearch(`${title} ${summary} ${content} ${type}`);
    return words.every((word) => text.includes(word));
  });
}
