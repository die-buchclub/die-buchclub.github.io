import type { Book } from '$lib/assets/Book.interface';
import { books } from '$lib/books';
import { findCountry } from '$lib/countries';

export interface Count {
    label: string;
    count: number;
}

/** Counts how often each label occurs, most frequent first, then by alphabet. */
function countLabels(labels: string[]): Count[] {
    const counts = new Map<string, number>();
    for (const label of labels) counts.set(label, (counts.get(label) ?? 0) + 1);
    return [...counts]
        .map(([label, count]) => ({ label, count }))
        .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label, 'de'));
}

/** 6556 becomes 6.556 */
export const formatNumber = (n: number) => String(n).replace(/\B(?=(\d{3})+$)/g, '.');

export const totalPages = books.reduce((sum, book) => sum + book.pages, 0);

/** A book counts for every country in its file. */
const countryKeys = books.flatMap((book) => book.country);
export const countryCounts = countLabels(countryKeys.map((key) => findCountry(key).name));
/** Names of the coloured shapes on the map */
export const countryShapeNames = new Set(countryKeys.map((key) => findCountry(key).shape));

export const genreCounts = countLabels(books.map((book) => book.genre));

/** Only keywords that at least two books share, by alphabet */
export const sharedKeywords = countLabels(books.flatMap((book) => book.keywords ?? []))
    .filter(({ count }) => count > 1)
    .sort((a, b) => a.label.localeCompare(b.label, 'de'));

const byPages = [...books].sort((a, b) => a.pages - b.pages);
export const thinnestBook = byPages[0];
export const thickestBook = byPages[byPages.length - 1];

// #AI-HELP: the labels of the page and period groups. `from` belongs to the group, `to` to the next one.
const pageGroups = [
    { label: 'unter 150', from: 0, to: 150 },
    { label: '150 bis 199', from: 150, to: 200 },
    { label: '200 bis 249', from: 200, to: 250 },
    { label: '250 bis 299', from: 250, to: 300 },
    { label: '300 bis 349', from: 300, to: 350 },
    { label: 'ab 350', from: 350, to: Infinity }
];

const periods = [
    { label: 'Vor 1900', from: 0, to: 1900 },
    { label: '1900 bis 1949', from: 1900, to: 1950 },
    { label: '1950 bis 1979', from: 1950, to: 1980 },
    { label: '1980 bis 1999', from: 1980, to: 2000 },
    { label: '2000 bis 2019', from: 2000, to: 2020 },
    { label: 'Ab 2020', from: 2020, to: Infinity }
];

export const pageCounts: Count[] = pageGroups.map(({ label, from, to }) => ({
    label,
    count: books.filter(({ pages }) => pages >= from && pages < to).length
}));

export const booksByPeriod: { label: string; books: Book[] }[] = periods
    .map(({ label, from, to }) => ({
        label,
        books: books
            .filter(({ publicationYear }) => publicationYear >= from && publicationYear < to)
            .sort((a, b) => a.publicationYear - b.publicationYear)
    }))
    .filter(({ books }) => books.length > 0);
