export interface BookEntry {
  id: string;
  title: string;
  series?: string;
  author: string;
  year: number;
  status: "reading" | "finished";
  badge: string;
  cover: string;
  note?: string;
}

export const BOOKS: BookEntry[] = [
  {
    id: "golden-son",
    title: "Golden Son",
    series: "Red Rising #2",
    author: "Pierce Brown",
    year: 2015,
    status: "reading",
    badge: "Reading now",
    cover: "/books/golden-son.webp",
    note: "Jumping straight into Book II—still remember the core plot and ending of Red Rising.",
  },
  {
    id: "amazing-maurice",
    title: "The Amazing Maurice and His Educated Rodents",
    author: "Terry Pratchett",
    year: 2001,
    status: "finished",
    badge: "Finished · #3",
    cover: "/books/amazing-maurice.webp",
    note: "Third read in a 3-day sprint.",
  },
  {
    id: "divine-farce",
    title: "The Divine Farce",
    author: "Michael S. A. Graziano",
    year: 2009,
    status: "finished",
    badge: "Finished · #2",
    cover: "/books/divine-farce.webp",
    note: "Second read in the 3-day sprint.",
  },
  {
    id: "short-stay-in-hell",
    title: "A Short Stay in Hell",
    author: "Steven L. Peck",
    year: 2009,
    status: "finished",
    badge: "Finished · #1",
    cover: "/books/short-stay-in-hell.webp",
    note: "Started the 3-day sprint with this one.",
  },
];
