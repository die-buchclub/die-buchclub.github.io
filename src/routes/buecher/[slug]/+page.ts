import { error } from '@sveltejs/kit';
import { books, bookSlug } from '$lib/books';
import type { EntryGenerator, PageLoad } from './$types';

export const entries: EntryGenerator = () => books.map((book) => ({ slug: bookSlug(book) }));

export const load: PageLoad = ({ params }) => {
    const book = books.find((b) => bookSlug(b) === params.slug);
    if (!book) error(404, 'Dieses Buch haben wir nicht gefunden.'); // #AI-HELP
    // Neighbours on the shelf, which starts with the newest book
    const index = books.indexOf(book);
    return { book, newer: books[index + 1], older: books[index - 1] };
};
