<script lang="ts">
    import { onMount } from 'svelte';
    import { base } from '$app/paths';
    import { books, bookSlug } from '$lib/books';

    const latestBooks = books.slice(-3).reverse();

    let list: HTMLUListElement;
    let atStart = true;
    let atEnd = false;

    function updateArrows() {
        atStart = list.scrollLeft < 5;
        atEnd = list.scrollLeft + list.clientWidth > list.scrollWidth - 5;
    }

    function scroll(direction: 1 | -1) {
        const behavior = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
        list.scrollBy({ left: direction * list.clientWidth, behavior });
    }

    onMount(updateArrows);
</script>

<svelte:window on:resize={updateArrows} />

<!--
    The three latest books and a fourth cover that leads to all books.
    On a phone three covers fill the row and the fourth appears when scrolling to the right.
    On a computer all four stand side by side.
-->
<div class="carousel-row">
    <ul id="cover-reihe" class="covers" bind:this={list} on:scroll={updateArrows}>
        {#each latestBooks as book, i (book.id)}
            <li id="cover-{i + 1}">
                <a class="group block" href="{base}/buecher/{bookSlug(book)}/">
                    <img class="cover" src="{base}{book.coverSrc}" alt="" />
                    <span class="mt-3 block text-sm leading-tight">
                        <strong class="block group-hover:underline">{book.title}</strong>
                        {book.author}
                    </span>
                </a>
            </li>
        {/each}
        <li>
            <!-- #AI-HELP: text on the fourth cover. The number is counted from the book files. -->
            <a id="alle-buecher-cover" class="cover all-books" href="{base}/buecher/">
                <span>Alle {books.length} Bücher ansehen</span>
            </a>
        </li>
    </ul>

    <!-- #AI-HELP: names of the arrows for screen readers -->
    <button
        id="pfeil-zurueck"
        class="previous btn btn-circle btn-outline btn-sm"
        aria-label="Zurück"
        disabled={atStart}
        on:click={() => scroll(-1)}
    >
        ←
    </button>
    <button
        id="pfeil-weiter"
        class="next btn btn-circle btn-outline btn-sm"
        aria-label="Weiter"
        disabled={atEnd}
        on:click={() => scroll(1)}
    >
        →
    </button>
</div>

<style>
    /* Phone: the arrows sit below the covers */
    .carousel-row {
        --gap: 0.875rem;

        display: grid;
        grid-template:
            'covers covers' auto
            'previous next' auto / 1fr auto;
        gap: 1rem 0.5rem;
    }

    .previous {
        grid-area: previous;
        justify-self: end;
    }

    .next {
        grid-area: next;
    }

    .covers {
        grid-area: covers;
        display: flex;
        gap: var(--gap);
        overflow-x: auto;
        scroll-snap-type: x mandatory;
        scrollbar-width: none; /* the arrows show that there is more */
    }

    .covers::-webkit-scrollbar {
        display: none;
    }

    @media (min-width: 640px) {
        /* Computer: all four covers side by side, nothing to scroll */
        .carousel-row {
            --gap: 1.5rem;

            display: block;
        }

        .previous,
        .next {
            display: none;
        }
    }

    li {
        flex: 0 0 calc((100% - 2 * var(--gap)) / 3);
        min-width: 0;
        scroll-snap-align: start;
        hyphens: auto;
        hyphenate-limit-chars: 9 4 4;
        overflow-wrap: break-word;
    }

    .cover {
        display: block;
        width: 100%;
        aspect-ratio: 2 / 3;
        object-fit: fill; /* a slight stretch is better than cut-off titles */
        border-radius: 2px;
    }

    /* Looks like the stand-in cover static/covers/platzhalter.svg, with text instead of the picture */
    .all-books {
        padding: 7% 7% 7% 16%;
        background: linear-gradient(90deg, #eeb8c6 9%, #f3d3da 9%);
        color: #a3123f;
        font-weight: bold;
        line-height: 1.25;
        text-align: center;
        hyphens: none;
    }

    .all-books span {
        display: flex;
        align-items: center;
        justify-content: center;
        height: 100%;
        border: 2px solid currentColor;
        border-radius: 4px;
        padding: 0.25rem;
        font-size: 0.875rem;
    }

    .all-books:hover span,
    .all-books:focus-visible span {
        text-decoration: underline;
    }

    @media (min-width: 640px) {
        li {
            flex: 0 1 8.5rem;
        }

        .all-books span {
            font-size: 1rem;
        }
    }
</style>
