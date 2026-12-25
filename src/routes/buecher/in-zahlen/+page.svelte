<script lang="ts">
    import { base } from '$app/paths';
    import Layout from '$lib/layout.svelte';
    import Section from '$lib/section.svelte';
</script>

<!-- Empty shell, the charts follow in step 7. #AI-HELP: all headings and link texts -->
<Layout title="Bücher in Zahlen | Die Buchclub" width="wide">
    <h1>Bücher in Zahlen</h1>
    <Section id="karte" title="Wurzeln unserer Autorinnen"></Section>
    <Section id="seiten" title="Wie dick sind unsere Bücher?"></Section>
    <Section id="erstveroeffentlichung" title="Erstveröffentlichung"></Section>
    <Section id="genres" title="Genres"></Section>
    <Section id="themen" title="Worum es oft geht"></Section>
    <p class="mt-10"><a class="link" href="{base}/buecher/">Zurück zu den Büchern</a></p>
</Layout>
