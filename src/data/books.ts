/* Books data — the site is built to hold 3 complete books.
 *
 * A book entry is: slug, title, author, ageRange, pageCount,
 * cover image, page images in order with their text, and a PDF.
 *
 * CRITICAL: do NOT invent books, titles, authors, stories,
 * characters, ages, page counts, reviews or prices. If a book
 * is not ready, its slot stays empty. Adding a book later means
 * adding a folder of page images under public/books/[slug]/ and
 * one entry here — nothing else changes.
 */

export type BookPage = {
  image: string;
  text: string;
};

export type Book = {
  slug: string;
  title: string;
  author: string;
  ageRange: string;
  pageCount: number;
  cover: string;
  pages: BookPage[];
  pdf: string;
};

export const BOOKS: Book[] = [];
