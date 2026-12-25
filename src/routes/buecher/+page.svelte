<script lang="ts">
    import { base } from '$app/paths';
    import { books, booksByYear } from '$lib/books';
    import Layout from '$lib/layout.svelte';
    import Section from '$lib/section.svelte';
    import Shelf from '$lib/shelf.svelte';
    import { countryCounts, formatNumber, totalPages } from '$lib/stats';
</script>

<!-- #AI-HELP: description for search engines -->
<Layout
    title="Bücher | Die Buchclub"
    description="Alle {books.length} Romane von Frauen, die wir in unserem Buchclub in Wien bisher besprochen haben, die neuesten zuerst."
    width="wide"
>
    <h1 id="seitentitel">Unsere Bücher</h1>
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
        <!-- The numbers are counted from the book files -->
        <p>{books.length} Bücher, {countryCounts.length} Länder, {formatNumber(totalPages)} Seiten.</p>
        <p><a id="in-zahlen-link" class="link" href="{base}/buecher/in-zahlen/">Zu Karte und Diagrammen</a></p>
    </Section>

    <Section id="vorschlagen" title="Buch vorschlagen">
        <p class="max-w-2xl">
            Du kennst ein Buch, das zu uns passt? Am liebsten lesen wir Romane von Autorinnen mit unter 350 Seiten.
            <a class="link" href="{base}/mitmachen/#kontakt">Schreib uns</a> oder erzähl uns beim nächsten Treffen davon.
        </p>
    </Section>
</Layout>
