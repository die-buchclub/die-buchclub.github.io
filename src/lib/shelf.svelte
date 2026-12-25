<script lang="ts">
    import { base } from '$app/paths';
    import type { Book } from '$lib/assets/Book.interface';
    import { bookSlug } from '$lib/books';

    export let books: Book[];
</script>

<ul class="shelf">
    {#each books as book (book.id)}
        <li id="buch-{book.id}">
            <a href="{base}/buecher/{bookSlug(book)}/">
                <span class="stand">
                    <span class="book">
                        <img src="{base}{book.coverSrc}" alt="" loading="lazy" />
                    </span>
                </span>
                <span class="label">
                    <strong>{book.title}</strong>
                    <span>{book.author}</span>
                </span>
            </a>
        </li>
    {/each}
</ul>

<style>
    .shelf {
        --book-width: 5.25rem;
        --board-top: 1.1rem;
        --board-front: 0.7rem;

        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(6.4rem, 1fr));
        row-gap: 2rem;
        /* Cuts off the board that runs on after the last book */
        overflow: hidden;
    }

    @media (min-width: 640px) {
        .shelf {
            --book-width: 7.5rem;
            --board-top: 1.4rem;
            --board-front: 0.9rem;

            grid-template-columns: repeat(auto-fill, minmax(10rem, 1fr));
        }
    }

    a {
        display: block;
        height: 100%;
    }

    /* The part of the shelf below one book. Side by side they form one long board. */
    .stand {
        position: relative;
        display: flex;
        justify-content: center;
        padding: 0.75rem 0 calc(var(--board-front) + var(--board-top) * 0.45);
        perspective: 600px;
    }

    .stand::before,
    li:last-child .stand::after {
        content: '';
        position: absolute;
        bottom: 0;
        left: 0;
        width: 100%;
        height: calc(var(--board-top) + var(--board-front));
        background: linear-gradient(
            #e3cdb4 0,
            #d3b796 var(--board-top),
            #a98360 var(--board-top),
            #94704f 100%
        );
    }

    li:last-child .stand::after {
        left: 100%;
        width: 100vw;
    }

    .book {
        position: relative;
        width: var(--book-width);
        aspect-ratio: 2 / 3;
        transform: rotateY(-25deg);
        transform-style: preserve-3d;
        transition: transform 0.5s ease;
    }

    a:hover .book,
    a:focus-visible .book {
        transform: rotateY(0deg);
    }

    img {
        position: absolute;
        width: 100%;
        height: 100%;
        object-fit: fill; /* a slight stretch is better than cut-off titles */
        border-radius: 0 2px 2px 0;
        box-shadow: 2px 3px 8px rgb(0 0 0 / 0.35);
    }

    /* The pages of the book, seen from the side */
    .book::before {
        content: '';
        position: absolute;
        top: 1.5%;
        right: 0;
        width: 1.25rem;
        height: 97%;
        background: linear-gradient(90deg, #fff, #ddd6cc);
        transform: rotateY(90deg);
        transform-origin: right;
    }

    .label {
        display: block;
        padding: 0.6rem 0.4rem 0;
        font-size: 0.875rem;
        line-height: 1.3;
        text-align: center;
        hyphens: auto;
        hyphenate-limit-chars: 9 4 4;
        overflow-wrap: break-word;
    }

    .label strong,
    .label span {
        display: block;
    }

    a:hover strong,
    a:focus-visible strong {
        text-decoration: underline;
    }

    @media (prefers-reduced-motion: reduce) {
        .book {
            transition: none;
        }
    }
</style>
