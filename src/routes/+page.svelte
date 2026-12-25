<script lang="ts">
    import { base } from '$app/paths';
    import LatestBooks from '$lib/latest-books.svelte';
    import CoverRiver from '$lib/cover-river.svelte';
    import Layout from '$lib/layout.svelte';
    import Section from '$lib/section.svelte';

    const facts = [
        ['wie-oft', 'Wie oft?', 'Etwa einmal im Monat'],
        ['wann', 'Wann?', 'Meist am Samstagabend'],
        ['wo', 'Wo?', 'In einem Café in Wien'],
        ['wie-viele', 'Wie viele?', 'Meist 6 bis 8 Leute']
    ];
</script>

<!-- #AI-HELP: title and description for search engines -->
<Layout
    title="Die Buchclub | Feministischer Buchclub in Wien"
    description="Wir sind Bücherwürmer aus Wien und lesen monatlich Romane von Frauen. Alle sind jederzeit herzlich eingeladen, egal ob Frau* oder nicht."
    width="full"
>
    <CoverRiver />

    <!--
        The column in the middle is as wide as the content of the menu, from the logo to the Mitmachen button.
        It has its own background, so that the covers only show left and right of it, also in a very tall window.
    -->
    <div class="mx-auto flex w-full max-w-6xl flex-1 flex-col lg:px-6">
        <div id="mittelspalte" class="flex-1 bg-base-100 px-4 py-10 sm:px-6 lg:px-12">
            <h1 id="seitentitel" class="sm:!text-5xl">Die Buchclub</h1>
            <p id="einleitung" class="mt-4 max-w-2xl text-lg">
                Wir sind Bücherwürmer aus Wien und lesen monatlich Romane von Frauen. Alle sind jederzeit herzlich eingeladen, egal ob
                Frau* oder nicht.
            </p>
            <p class="mt-6"><a id="start-button" class="btn btn-primary" href="{base}/mitmachen/">Ich will mitmachen</a></p>

            <Section id="zuletzt-gelesen" title="Zuletzt gelesen">
                <LatestBooks />
            </Section>

            <Section id="auf-einen-blick" title="Auf einen Blick">
                <dl class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {#each facts as [id, name, value]}
                        <div {id} class="rounded-lg bg-base-200 p-4">
                            <dt class="text-sm">{name}</dt>
                            <dd class="font-bold">{value}</dd>
                        </div>
                    {/each}
                </dl>
                <p><a id="mehr-ueber-uns-link" class="link" href="{base}/ueber-uns/">Mehr über uns und die Treffen</a></p>
            </Section>

            <div class="grid gap-x-8 sm:grid-cols-2">
                <Section id="passt" title="Passt zu dir, wenn …">
                    <ul class="list-disc space-y-2 pl-6">
                        <li>du gern liest und danach darüber reden willst</li>
                        <li>du neue Leute kennenlernen magst</li>
                        <li>du lieber flexibel aussuchst, bei welchem Buch du mitmachen willst</li>
                        <li>du es magst, wenn ein Gespräch auch mal abschweift</li>
                    </ul>
                </Section>
                <Section id="passt-nicht" title="Eher nicht, wenn …">
                    <ul class="list-disc space-y-2 pl-6">
                        <li>du eine Runde für Literaturtheorie suchst</li>
                        <li>du nur online dabei sein kannst</li>
                        <li>du keinen Kuchen, Kaffee oder Tee magst</li>
                    </ul>
                </Section>
            </div>
        </div>
    </div>
</Layout>
