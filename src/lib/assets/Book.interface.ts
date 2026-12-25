export type Genre =
    | 'Gegenwart'
    | 'Klassiker'
    | 'Science-Fiction & Dystopie'
    | 'Fantasy & Magisches'
    | 'Geschichte & Politik'
    | 'Erwachsenwerden';

export interface Book {
    /** Reading order: the newest book has the highest id. */
    id: number;
    title: string;
    /** Title in the original language, only if it differs. Persian, Japanese and Bengali titles are in Latin letters. */
    originalTitle?: string;
    author: string;
    coverSrc: string;
    /** When we discussed it: "2026-03", or just "2026" if the month is unknown. */
    discussed: string;
    genre: Genre;
    pages: number;
    /** Year of the first edition in the original language. */
    publicationYear: number;
    country: string[];
    keywords?: string[];
    /** What the book is about, in two or three sentences of our own and without spoilers. */
    summary?: string;
    /** Our own short text about the author. */
    aboutAuthor?: string;
}
