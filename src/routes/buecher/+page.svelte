<script lang="ts">
    import { base } from '$app/paths';
    import { books, booksByYear } from '$lib/books';
    import Layout from '$lib/layout.svelte';
    import Section from '$lib/section.svelte';
    import Shelf from '$lib/shelf.svelte';
    import { countryCounts, formatNumber, totalPages } from '$lib/stats';
</script>

<!-- #AI-HELP: page title and all section headings -->
<Layout title="Bücher | Die Buchclub" width="wide">
    <h1 id="seitentitel">Unsere Bücher</h1>
    <!-- #AI-HELP -->
    <p id="einleitung" class="mt-4 max-w-2xl text-lg">
        Wir lesen Romane von Frauen, meist unter 350 Seiten. Das Genre ist offen. Hier stehen alle Bücher, die wir
        bisher besprochen haben, die neuesten zuerst.
    </p>

    {#each booksByYear() as { year, books }}
        <Section id="jahr-{year}" title={year}>
            <Shelf {books} />
        </Section>
    {/each}

    <Section id="in-zahlen" title="Bücher in Zahlen">
        <!-- #AI-HELP: the numbers are counted from the book files -->
        <p>{books.length} Bücher, {countryCounts.length} Länder, {formatNumber(totalPages)} Seiten.</p>
        <!-- #AI-HELP: link text -->
        <p><a id="in-zahlen-link" class="link" href="{base}/buecher/in-zahlen/">Zu Karte und Diagrammen</a></p>
    </Section>

    <Section id="vorschlagen" title="Buch vorschlagen">
        <!-- #AI-HELP -->
        <p class="max-w-2xl">
            Du kennst ein Buch, das zu uns passt? Es sollte ein Roman von einer Autorin sein und unter 350 Seiten
            haben. <a class="link" href="{base}/mitmachen/#kontakt">Schreib uns</a> oder erzähl uns beim nächsten Treffen
            davon.
        </p>
    </Section>
</Layout>
