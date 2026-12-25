<script lang="ts">
    import { base } from '$app/paths';
    import Layout from '$lib/layout.svelte';
    import Section from '$lib/section.svelte';
    import { bookSlug, booksByYear } from '$lib/books';
</script>

<!-- Empty shell, the shelf follows in step 5, one per year. #AI-HELP: all headings and link texts -->
<Layout title="Bücher | Die Buchclub" width="wide">
    <h1>Unsere Bücher</h1>
    {#each booksByYear() as { year, books }}
        <Section id={year} title={year}>
            <ul>
                {#each books as book}
                    <li>
                        <a class="link-hover inline-block py-2" href="{base}/buecher/{bookSlug(book)}/">
                            <strong>{book.title}</strong>, {book.author}
                        </a>
                    </li>
                {/each}
            </ul>
        </Section>
    {/each}
    <Section id="in-zahlen" title="Bücher in Zahlen">
        <a class="link" href="{base}/buecher/in-zahlen/">Zu Karte und Diagrammen</a>
    </Section>
    <Section id="vorschlagen" title="Buch vorschlagen"></Section>
</Layout>
