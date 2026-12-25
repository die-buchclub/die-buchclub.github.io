<script lang="ts">
    import { base } from '$app/paths';
    import { bookSlug, formatDiscussed } from '$lib/books';
    import Layout from '$lib/layout.svelte';
    import Section from '$lib/section.svelte';
    import type { PageData } from './$types';

    export let data: PageData;
    $: book = data.book;

    $: facts = [
        ['Originaltitel', book.originalTitle],
        ['Erstveröffentlichung', book.publicationYear],
        ['Seiten', book.pages],
        ['Besprochen', formatDiscussed(book)]
    ].filter(([, value]) => value);
</script>

<Layout
    title="{book.title} von {book.author} | Die Buchclub"
    description="Wir haben „{book.title}“ von {book.author} im {formatDiscussed(book)} in unserem Buchclub in Wien besprochen. Worum es geht und wer das Buch geschrieben hat."
>
    <div class="flex flex-wrap gap-6 sm:flex-nowrap">
        <img id="buch-cover" class="w-36 shrink-0 self-start shadow-md sm:w-48" src="{base}{book.coverSrc}" alt="Cover: {book.title}" />
        <div class="min-w-0 hyphens-auto break-words">
            <h1 id="seitentitel" class="!text-3xl">{book.title}</h1>
            <p id="buch-autorin" class="mt-2 text-lg">{book.author}</p>
            <dl id="buch-fakten" class="mt-5 space-y-2">
                {#each facts as [name, value]}
                    <div>
                        <dt class="text-sm">{name}</dt>
                        <dd class="font-bold">{value}</dd>
                    </div>
                {/each}
            </dl>
        </div>
    </div>

    <!-- A section only shows once its text is in the book file. "TBD" does not count as a text. -->
    {#if book.summary}
        <Section id="inhalt" title="Worum geht’s?">
            <p class="whitespace-pre-line">{book.summary}</p>
        </Section>
    {/if}

    {#if book.aboutAuthor && book.aboutAuthor !== 'TBD'}
        <Section id="autorin" title="Über {book.author}">
            <p class="whitespace-pre-line">{book.aboutAuthor}</p>
        </Section>
    {/if}

    <nav id="weitere-buecher" class="mt-12 border-t border-base-300 pt-4" aria-label="Weitere Bücher">
        <div class="flex justify-between gap-6">
            {#if data.newer}
                <a id="neueres-buch" class="link-hover py-2" href="{base}/buecher/{bookSlug(data.newer)}/">← {data.newer.title}</a>
            {/if}
            {#if data.older}
                <a id="aelteres-buch" class="link-hover ml-auto py-2 text-right" href="{base}/buecher/{bookSlug(data.older)}/">{data.older.title} →</a>
            {/if}
        </div>
        <p class="mt-4 text-center"><a id="alle-buecher-link" class="link" href="{base}/buecher/">Alle Bücher</a></p>
    </nav>
</Layout>
