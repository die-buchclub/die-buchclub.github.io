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
    /** Only if the title was translated. */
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
    /** Official text from the publisher, quoted word for word. */
    blurb?: string;
    /** Where the blurb comes from, e.g. the publisher's name. */
    blurbSource?: string;
    /** Our own short text about the author. */
    aboutAuthor?: string;
}
