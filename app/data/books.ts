export interface BookEntry {
  id: string;
  title: string;
  series?: string;
  author: string;
  year: number;
  status: "reading" | "finished";
  cover: string;
  note?: string;
}

export const BOOKS: BookEntry[] = [
  {
    id: "morning-star",
    title: "Morning Star",
    series: "Red Rising #3",
    author: "Pierce Brown",
    year: 2016,
    status: "reading",
    cover: "/books/morning-star.webp",
  },
  {
    id: "golden-son",
    title: "Golden Son",
    series: "Red Rising #2",
    author: "Pierce Brown",
    year: 2015,
    status: "finished",
    cover: "/books/golden-son.webp",
  },
  {
    id: "amazing-maurice",
    title: "The Amazing Maurice and His Educated Rodents",
    author: "Terry Pratchett",
    year: 2001,
    status: "finished",
    cover: "/books/amazing-maurice.webp",
  },
  {
    id: "divine-farce",
    title: "The Divine Farce",
    author: "Michael S. A. Graziano",
    year: 2009,
    status: "finished",
    cover: "/books/divine-farce.webp",
  },
  {
    id: "short-stay-in-hell",
    title: "A Short Stay in Hell",
    author: "Steven L. Peck",
    year: 2009,
    status: "finished",
    cover: "/books/short-stay-in-hell.webp",
  },
];
