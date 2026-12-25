import type { Book } from '$lib/assets/Book.interface';

const modules = import.meta.glob<Book>('./assets/books/*.json', { eager: true, import: 'default' });

/** All books from src/lib/assets/books, in the order we read them. */
export const books: Book[] = Object.values(modules).sort((a, b) => a.id - b.id);

/** The address of a book page, made from the title: "Die Geißel des Himmels" is die-geissel-des-himmels */
export function bookSlug(book: Book): string {
    return book.title
        .toLowerCase()
        .replace(/ä/g, 'ae')
        .replace(/ö/g, 'oe')
        .replace(/ü/g, 'ue')
        .replace(/ß/g, 'ss')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');
}

/** Books grouped by the year we discussed them, newest year and newest book first. */
export function booksByYear(): { year: string; books: Book[] }[] {
    const years = new Map<string, Book[]>();
    for (const book of [...books].reverse()) {
        const year = book.discussed.slice(0, 4);
        years.set(year, [...(years.get(year) ?? []), book]);
    }
    return [...years].map(([year, books]) => ({ year, books }));
}

const months = [
    'Jänner', 'Februar', 'März', 'April', 'Mai', 'Juni',
    'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'
];

/** "2026-03" becomes "März 2026", and "2024" stays "2024". */
export function formatDiscussed(book: Book): string {
    const [year, month] = book.discussed.split('-');
    return month ? `${months[Number(month) - 1]} ${year}` : year;
}
