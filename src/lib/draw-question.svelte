<script lang="ts">
    import { questions } from '$lib/questions';

    let current = 0;

    /** Picks a random question, but never the same one twice in a row. */
    function draw() {
        const step = 1 + Math.floor(Math.random() * (questions.length - 1));
        current = (current + step) % questions.length;
    }
</script>

<div id="fragen-box" class="mt-5 rounded-lg bg-neutral p-5 text-neutral-content">
    <p class="flex min-h-14 items-center text-lg font-bold" aria-live="polite">{questions[current]}</p>
    <!-- #AI-HELP: button text -->
    <button id="fragen-button" class="btn btn-outline mt-3" type="button" on:click={draw}>Neue Frage ziehen</button>
</div>
