<script lang="ts">
    import { base } from '$app/paths';
    import DrawQuestion from '$lib/draw-question.svelte';
    import Layout from '$lib/layout.svelte';
    import Section from '$lib/section.svelte';
</script>

<!-- #AI-HELP: page title and all section headings -->
<Layout title="Über uns | Die Buchclub">
    <h1 id="seitentitel">Über uns</h1>
    <!-- #AI-HELP -->
    <p id="einleitung" class="mt-4 text-lg">Wir sind Bücherwürmer aus Wien, die gern lesen und noch lieber darüber reden.</p>

    <Section id="wer-kommt" title="Wer kommt?">
        <!-- #AI-HELP -->
        <p>
            Meist sind wir 6 bis 8 Leute, vom Alter her bunt gemischt. Ein, zwei neue Gesichter sind fast immer
            dabei. Du bist also in guter Gesellschaft.
        </p>
        <!-- #AI-HELP -->
        <p>Alle sind herzlich eingeladen, ob Frau* oder nicht.</p>
        <!-- #AI-HELP: a few words about the host can follow here later -->
        <p>
            Eine Person aus der Runde organisiert die Treffen und moderiert ein bisschen, wenn es mal still wird.
        </p>
    </Section>

    <Section id="treffen" title="So läuft ein Treffen ab">
        <!-- #AI-HELP -->
        <p>
            Wir treffen uns etwa einmal im Monat in einem Café in Wien, meist am Samstagabend, manchmal auch am
            Freitag oder Sonntag.
        </p>
        <!-- #AI-HELP -->
        <ol id="ablauf" class="list-decimal space-y-2 pl-6">
            <li>Wir setzen uns zusammen, plaudern und bestellen Getränke.</li>
            <li>Etwa eine Stunde reden wir frei über das Buch.</li>
            <li>Dann schweifen wir ab und plaudern meist noch 1 bis 1,5 Stunden weiter.</li>
        </ol>
        <!-- #AI-HELP -->
        <p>
            Wir reden darüber, wie uns das Buch gefallen hat, was wir über die Themen denken, über Politik und
            alles, was uns sonst einfällt. Um Literaturtheorie geht es selten.
        </p>
        <!-- #AI-HELP -->
        <p>
            Das nächste Buch, den Termin und das Café findest du in unserer WhatsApp-Community.
            <a class="link" href="{base}/mitmachen/">So kommst du hinein</a>
        </p>
    </Section>

    <Section id="feministisch-lesen" title="Was heißt „feministisch lesen“?">
        <!-- #AI-HELP: shortened from the old page "Feministische Literaturkritik" -->
        <p>
            Man kann einen Text aus vielen Blickwinkeln betrachten, zum Beispiel marxistisch, psychoanalytisch oder
            postkolonial. Wir setzen uns den Feminismus-Hut auf und reden über alles, was uns auffällt.
        </p>
        <!-- #AI-HELP: shortened from the old page "Feministische Literaturkritik" -->
        <p>
            Mit Feminismus meinen wir dabei eine bunte Sammlung an Theorien und keine bestimmte Bewegung.
            Vorgaben gibt es keine, und Theorie wird nicht abgeprüft. Spannend wird es gerade, weil alle ihren
            eigenen Zugang mitbringen.
        </p>
        <!-- #AI-HELP -->
        <p>Wenn du beim Lesen eine Anregung magst, zieh dir eine Frage:</p>
        <DrawQuestion />
    </Section>

    <Section id="gut-zu-wissen" title="Gut zu wissen">
        <!-- #AI-HELP -->
        <ul class="list-disc space-y-2 pl-6">
            <li>
                Nicht fertig gelesen? Kein Problem, wenn dich Spoiler nicht stören. Das geht 25 bis 50 % von uns so.
            </li>
            <li>Komm einfach dann, wenn dich das Buch interessiert.</li>
            <li>Sind wir viele, teilen wir uns auf zwei Termine auf, damit alle zu Wort kommen.</li>
        </ul>
    </Section>
</Layout>
