/* Book metadata and rendered page assets used by the on-site reader. */

export type BookPage = {
  image: string;
  text: string;
};

export type Book = {
  slug: string;
  title: string;
  author?: string;
  ageRange?: string;
  pageCount: number;
  cover: string;
  pageImages?: string[];
  pageAspectRatio?: number;
  pages: BookPage[];
};

function pdfPageImages(slug: string, pageCount: number) {
  return Array.from(
    { length: pageCount },
    (_, index) => `/books/${slug}/pages/page-${String(index + 1).padStart(3, "0")}.webp`,
  );
}

export const BOOKS: Book[] = [
  { slug: "dont-follow-the-silver-moths", title: "Don't Follow the Silver Moths", pageCount: 10, cover: "/books/dont-follow-the-silver-moths/cover.webp", pageImages: pdfPageImages("dont-follow-the-silver-moths", 10), pageAspectRatio: 1.4151, pages: [] },
  { slug: "ella-and-the-runaway-rainbow", title: "Ella and the Runaway Rainbow", pageCount: 21, cover: "/books/ella-and-the-runaway-rainbow/cover.webp", pageImages: pdfPageImages("ella-and-the-runaway-rainbow", 21), pageAspectRatio: 1, pages: [] },
  { slug: "floor-two-tomatoes", title: "Floor Two Tomatoes", pageCount: 13, cover: "/books/floor-two-tomatoes/cover.webp", pageImages: pdfPageImages("floor-two-tomatoes", 13), pageAspectRatio: 1, pages: [] },
  { slug: "goodnight-little-harbour", title: "Goodnight Little Harbour", pageCount: 8, cover: "/books/goodnight-little-harbour/cover.webp", pageImages: pdfPageImages("goodnight-little-harbour", 8), pageAspectRatio: 1.4151, pages: [] },
  { slug: "one-two-sleep", title: "One, Two, Sleep", pageCount: 11, cover: "/books/one-two-sleep/cover.webp", pageImages: pdfPageImages("one-two-sleep", 11), pageAspectRatio: 1, pages: [] },
  { slug: "room-on-the-bench", title: "Room on the Bench", pageCount: 10, cover: "/books/room-on-the-bench/cover.webp", pageImages: pdfPageImages("room-on-the-bench", 10), pageAspectRatio: 1, pages: [] },
  { slug: "shhh-the-house-is-sleeping", title: "Shhh! The House Is Sleeping", pageCount: 13, cover: "/books/shhh-the-house-is-sleeping/cover.webp", pageImages: pdfPageImages("shhh-the-house-is-sleeping", 13), pageAspectRatio: 1, pages: [] },
  { slug: "tea-at-the-tree-door", title: "Tea at the Tree Door", pageCount: 12, cover: "/books/tea-at-the-tree-door/cover.webp", pageImages: pdfPageImages("tea-at-the-tree-door", 12), pageAspectRatio: 0.7067, pages: [] },
  { slug: "the-bell-beneath-the-ferns", title: "The Bell Beneath the Ferns", pageCount: 8, cover: "/books/the-bell-beneath-the-ferns/cover.webp", pageImages: pdfPageImages("the-bell-beneath-the-ferns", 8), pageAspectRatio: 0.7067, pages: [] },
  { slug: "the-kite-that-wouldnt-share-the-wind", title: "The Kite That Wouldn't Share the Wind", pageCount: 11, cover: "/books/the-kite-that-wouldnt-share-the-wind/cover.webp", pageImages: pdfPageImages("the-kite-that-wouldnt-share-the-wind", 11), pageAspectRatio: 1, pages: [] },
  { slug: "the-night-my-shadow-left-without-me", title: "The Night My Shadow Left Without Me", pageCount: 11, cover: "/books/the-night-my-shadow-left-without-me/cover.webp", pageImages: pdfPageImages("the-night-my-shadow-left-without-me", 11), pageAspectRatio: 1, pages: [] },
  { slug: "the-street-that-hummed", title: "The Street That Hummed", pageCount: 17, cover: "/books/the-street-that-hummed/cover.webp", pageImages: pdfPageImages("the-street-that-hummed", 17), pageAspectRatio: 1, pages: [] },
  { slug: "the-top-shelf", title: "The Top Shelf", pageCount: 8, cover: "/books/the-top-shelf/cover.webp", pageImages: pdfPageImages("the-top-shelf", 8), pageAspectRatio: 0.7067, pages: [] },
  { slug: "the-tucked-lighthouse", title: "The Tucked Lighthouse", pageCount: 11, cover: "/books/the-tucked-lighthouse/cover.webp", pageImages: pdfPageImages("the-tucked-lighthouse", 11), pageAspectRatio: 1.4151, pages: [] },
];
