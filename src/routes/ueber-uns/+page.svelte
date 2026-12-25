<script lang="ts">
    import { onMount } from 'svelte';
    import { base } from '$app/paths';
    import DrawQuestion from '$lib/draw-question.svelte';
    import Layout from '$lib/layout.svelte';
    import Section from '$lib/section.svelte';
    import { countSections } from '$lib/tracking';

    onMount(() => countSections('ueber-uns'));
</script>

<!-- #AI-HELP: description for search engines -->
<Layout
    title="Über uns | Die Buchclub"
    description="Wer zu uns kommt, wie ein Treffen in Wien abläuft und was wir mit „feministisch lesen“ meinen."
>
    <h1 id="seitentitel">Über uns</h1>
    <p id="einleitung" class="mt-4 text-lg">Wir sind Bücherwürmer aus Wien, die gern lesen und noch lieber darüber (hinaus) reden.</p>

    <Section id="wer-kommt" title="Wer kommt?">
        <p>
            Es gibt keine fixe Gruppe. In unserer Community sind über 100 Leute, und zu einem Treffen kommen meist 6
            bis 8, die gerade Lust haben. Noch nie hat sich eine Konstellation wiederholt!
        </p>
        <p>Meistens sind ein, zwei Leute zum ersten Mal dabei.</p>
        <p>
            Vom Alter her sind wir bunt gemischt, die meisten etwa zwischen 22 und 38, mit Ausreißern nach oben und
            unten. Oft sind mehr Frauen dabei, aber es sind ausdrücklich ALLE jederzeit herzlich eingeladen, egal ob
            Frau* oder nicht. Ein männlicher Stammgast ist jedes Mal am Start.
        </p>
        <p>Eine Person aus der Runde organisiert die Treffen und moderiert ein bisschen.</p>
    </Section>

    <Section id="treffen" title="So läuft ein Treffen ab">
        <p>
            Wir treffen uns etwa einmal im Monat in einem Café in Wien, meist am Samstagabend.
        </p>
        <ol id="ablauf" class="list-decimal space-y-2 pl-6">
            <li>Wir setzen uns zusammen, plaudern und bestellen Getränke.</li>
            <li>Etwa eine Stunde reden wir dezidiert über das Buch, mit minimaler Moderation für Struktur.</li>
            <li>Nach genügend Ergründung schweifen wir ab und plaudern meist noch einige Zeit weiter.</li>
        </ol>
        <p>
            Wir reden darüber, wie uns das Buch gefallen hat, was wir über die Themen denken, über Politik und
            alles, was uns sonst einfällt. Um Literaturtheorie geht es selten.
        </p>
        <p>
            Infos zum nächsten Treffen bezüglich welches Buch, wann und wo, findest du in unserer
            <a class="link" href="{base}/mitmachen/">WhatsApp-Community</a>.
        </p>
    </Section>

    <Section id="feministisch-lesen" title="Was heißt „feministisch lesen“?">
        <p>
            Mit Feminismus meinen wir dabei eine bunte Sammlung an Theorien und keine bestimmte Bewegung.
            Vorgaben gibt es keine, und Theorie wird nicht abgeprüft. Spannend wird es gerade, weil alle ihren
            eigenen Zugang mitbringen.
        </p>
        <p>
            Man kann einen Text aus vielen Blickwinkeln betrachten, zum Beispiel marxistisch, psychoanalytisch oder
            postkolonial. Wir setzen uns den Feminismus-Hut auf und reden über alles, was uns auffällt.
        </p>
        <p>Wenn du beim Lesen eine Anregung magst, zieh dir eine Frage:</p>
        <DrawQuestion />
    </Section>

    <Section id="gut-zu-wissen" title="Gut zu wissen">
        <ul class="list-disc space-y-2 pl-6">
            <li>Nicht fertig gelesen? Kein Problem, wenn dich Spoiler nicht stören. Komm gerne trotzdem vorbei!</li>
            <li>
                Du musst nicht jeden Monat dabei sein. Such dir einfach aus, bei welchem Buch du mitmachen willst.
            </li>
            <li>Sind wir zu viele, teilen wir uns auf zwei Termine auf, damit alle zu Wort kommen.</li>
        </ul>
    </Section>
</Layout>
