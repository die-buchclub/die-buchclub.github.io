<script lang="ts">
    import { base } from '$app/paths';
    import Bars from '$lib/bars.svelte';
    import { books, bookSlug } from '$lib/books';
    import Layout from '$lib/layout.svelte';
    import Section from '$lib/section.svelte';
    import {
        booksByPeriod,
        countryCounts,
        countryShapeNames,
        formatNumber,
        genreCounts,
        pageCounts,
        sharedKeywords,
        thickestBook,
        thinnestBook,
        totalPages
    } from '$lib/stats';
    import WorldMap from '$lib/world-map.svelte';

    // #AI-HELP: names of the big numbers
    const totals = [
        ['Bücher', books.length],
        ['Seiten', totalPages],
        ['Länder', countryCounts.length]
    ] as const;

    // #AI-HELP
    const extremes = [
        ['Das dünnste', thinnestBook],
        ['Das dickste', thickestBook]
    ] as const;
</script>

<!-- All numbers are counted from the book files. #AI-HELP: page title, all headings and link texts -->
<Layout title="Bücher in Zahlen | Die Buchclub" width="wide">
    <h1 id="seitentitel">Bücher in Zahlen</h1>

    <dl id="kennzahlen" class="mt-6 flex flex-wrap gap-x-10 gap-y-4">
        {#each totals as [name, value]}
            <div class="flex flex-col-reverse">
                <dt>{name}</dt>
                <dd class="text-4xl font-bold text-primary">{formatNumber(value)}</dd>
            </div>
        {/each}
    </dl>

    <Section id="karte" title="Wurzeln unserer Autorinnen">
        <!-- #AI-HELP -->
        <WorldMap highlighted={countryShapeNames} label="Weltkarte mit den Ländern aus der Liste darunter" />
        <ul id="laender-liste" class="flex flex-wrap gap-x-6 gap-y-2">
            {#each countryCounts as { label, count } (label)}
                <li>{label} <strong>{count}</strong></li>
            {/each}
        </ul>
        <!-- #AI-HELP -->
        <p class="text-sm">Manche Autorinnen haben Wurzeln in zwei Ländern und zählen für beide.</p>
    </Section>

    <Section id="seiten" title="Wie dick sind unsere Bücher?">
        <!-- #AI-HELP -->
        <p>Anzahl der Bücher nach Seiten</p>
        <Bars id="seiten-balken" counts={pageCounts} />
        <ul id="duennstes-dickstes">
            {#each extremes as [name, book]}
                <li>
                    {name}: <a class="link" href="{base}/buecher/{bookSlug(book)}/">{book.title}</a>, {book.pages} Seiten
                </li>
            {/each}
        </ul>
    </Section>

    <Section id="erstveroeffentlichung" title="Erstveröffentlichung">
        <ol id="zeitleiste" class="max-w-2xl border-l-2 border-primary">
            {#each booksByPeriod as { label, books } (label)}
                <li class="relative pb-6 pl-6 last:pb-0">
                    <span class="absolute -left-[7px] top-1.5 h-3 w-3 rounded-full bg-primary" aria-hidden="true"></span>
                    <h3 class="font-bold">{label}</h3>
                    <ul class="mt-1">
                        {#each books as book (book.id)}
                            <li class="flex gap-4 py-1">
                                <span class="tabular-nums">{book.publicationYear}</span>
                                <span class="min-w-0">
                                    <a class="link" href="{base}/buecher/{bookSlug(book)}/">{book.title}</a>
                                    <span class="block text-sm">{book.author}</span>
                                </span>
                            </li>
                        {/each}
                    </ul>
                </li>
            {/each}
        </ol>
    </Section>

    <Section id="genres" title="Genres">
        <Bars id="genre-balken" counts={genreCounts} />
    </Section>

    <Section id="themen" title="Worum es oft geht">
        <!-- #AI-HELP -->
        <p>Themen, die in mindestens zwei Büchern vorkommen. Je größer das Wort, desto mehr Bücher.</p>
        <ul id="themen-wolke" class="flex max-w-4xl flex-wrap items-baseline justify-center gap-x-5 gap-y-1 leading-tight text-primary">
            {#each sharedKeywords as { label, count } (label)}
                <li style="font-size: {0.55 + count * 0.3}rem">
                    {label}<span class="sr-only"> ({count} Bücher)</span>
                </li>
            {/each}
        </ul>
    </Section>

    <p class="mt-10"><a id="zurueck-link" class="link" href="{base}/buecher/">Zurück zu den Büchern</a></p>
</Layout>
