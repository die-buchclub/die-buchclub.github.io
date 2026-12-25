<script lang="ts">
    import { email, instagram, whatsapp } from '$lib/contact';
    import { faqs } from '$lib/faqs';
    import Layout from '$lib/layout.svelte';
    import Section from '$lib/section.svelte';
    import { countEvent } from '$lib/tracking';
</script>

<!-- #AI-HELP: description for search engines -->
<Layout
    title="Mitmachen | Die Buchclub"
    description="So kommst du zu unseren Treffen in Wien: Tritt der WhatsApp-Community bei und such dir ein Buch aus. Mit Antworten auf häufige Fragen."
    joinPrompt={false}
>
    <h1 id="seitentitel">Komm dazu</h1>
    <ol id="schritte" class="mt-4 list-decimal space-y-2 pl-6 text-lg">
        <li>Tritt unserer WhatsApp-Community bei.</li>
        <li>Such dir ein Treffen aus und tritt der Gruppe dafür bei.</li>
        <li>Komm vorbei!</li>
    </ol>

    <Section id="nummer" title="Wer sieht meine Nummer?">
        <p>
            In der Community sehen nur die Admins deine Nummer. Trittst du der Gruppe für ein Treffen bei, sehen sie
            auch die anderen in dieser Gruppe.
        </p>
        <p><a id="whatsapp-button" class="btn btn-primary" href={whatsapp} on:click={() => countEvent('whatsapp-button', 'WhatsApp öffnen')}>WhatsApp öffnen</a></p>
    </Section>

    <Section id="fragen" title="Häufige Fragen">
        {#each faqs as { question, answer }, i}
            <details id="frage-{i + 1}" class="collapse collapse-arrow bg-base-200">
                <summary class="collapse-title font-bold">{question}</summary>
                <div class="collapse-content space-y-2">
                    {#each answer as paragraph}
                        <p>{paragraph}</p>
                    {/each}
                </div>
            </details>
        {/each}
    </Section>

    <Section id="kontakt" title="Keine Antwort gefunden?">
        <p>Schreib uns, wir freuen uns.</p>
        <p class="flex flex-wrap gap-3">
            <a id="email-button" class="btn btn-outline" href="mailto:{email}">E-Mail</a>
            <a id="instagram-button" class="btn btn-outline" href={instagram}>Instagram</a>
        </p>
        <p>{email}</p>
    </Section>
</Layout>
