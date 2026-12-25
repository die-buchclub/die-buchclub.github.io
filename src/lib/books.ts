import type { Book } from '$lib/assets/Book.interface';

const modules = import.meta.glob<Book>('./assets/books/*.json', { eager: true, import: 'default' });

/** All books from src/lib/assets/books, in the order we read them. */
export const books: Book[] = Object.values(modules).sort((a, b) => a.id - b.id);
