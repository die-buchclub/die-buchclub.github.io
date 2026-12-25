<script lang="ts">
    import { onMount } from 'svelte';
    import { base } from '$app/paths';
    import { books } from '$lib/books';

    const rowCount = 4;
    const coversPerSecond = 0.15;

    // Only on computers: a wide window and a mouse. Elsewhere nothing is drawn and no cover is loaded.
    const computer = '(min-width: 1200px) and (hover: hover) and (pointer: fine)';
    let visible = false;
    let rows: string[][] = [];

    onMount(() => {
        const covers = books
            .map((book) => ({ src: book.coverSrc, order: Math.random() }))
            .sort((a, b) => a.order - b.order)
            .map(({ src }) => src);

        // Every row holds all covers but starts at a different one, so the same cover never sits above itself
        rows = Array.from({ length: rowCount }, (_, row) => {
            const start = Math.round((row * covers.length) / rowCount);
            return [...covers.slice(start), ...covers.slice(0, start)];
        });

        const query = matchMedia(computer);
        const update = () => (visible = query.matches);
        update();
        query.addEventListener('change', update);
        return () => query.removeEventListener('change', update);
    });
</script>

<!-- Decoration behind the page: rows of covers that slowly drift to the left -->
{#if visible}
    <div id="buecherfluss" class="river" aria-hidden="true">
        <div class="stream" style="animation-duration: {books.length / coversPerSecond}s">
            {#each rows as row}
                <div class="row">
                    <!-- Twice in a row, so that the stream can start over without a visible jump -->
                    {#each [...row, ...row] as src}
                        <img src="{base}{src}" alt="" />
                    {/each}
                </div>
            {/each}
        </div>
    </div>
{/if}

<style>
    .river {
        --gap: 1rem;
        --header: 4rem;
        --row-height: calc((100vh - var(--header) - 5 * var(--gap)) / 4);

        position: fixed;
        inset: var(--header) 0 0;
        z-index: -1;
        overflow: hidden;
        opacity: 0.6;
    }

    .stream {
        display: flex;
        flex-direction: column;
        gap: var(--gap);
        width: max-content;
        padding-top: var(--gap);
        animation: drift linear infinite;
    }

    .row {
        display: flex;
    }

    /* The gap belongs to each cover, so that half of the stream is exactly one round */
    img {
        width: calc(var(--row-height) * 2 / 3);
        max-width: none;
        height: var(--row-height);
        margin-right: var(--gap);
        border-radius: 2px;
    }

    @keyframes drift {
        to {
            transform: translateX(-50%);
        }
    }

    @media (prefers-reduced-motion: reduce) {
        .stream {
            animation: none;
        }
    }
</style>
