# Swipr — Kiddies Library

Next.js 15, App Router, TypeScript, Tailwind 3.4. Run it with:

```bash
npm install
npm run dev
```

## The bookshelf

The home page is a children's reading library, with a welcoming storytime
intro and a bookshelf that only displays books added to `src/data/books.ts`.
The collection is currently empty; no sample titles or book details are
invented to fill it.

Add a book by placing its cover, ordered page images, and PDF under
`public/books/[slug]/`, then add its title, author, age range, page count,
page text, and file paths to `src/data/books.ts`. It will appear on the
bookshelf and open in the reader, which supports page navigation, read-aloud,
zoom, and full-screen viewing.
