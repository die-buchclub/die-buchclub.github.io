<script lang="ts">
    import { email } from '$lib/contact';
    import Layout from '$lib/layout.svelte';

    const name = 'Marina Mitrovic';
    const city = 'Wien';
</script>

<svelte:head>
    <!-- Asks search engines not to list this page, so the name doesn't lead here -->
    <meta name="robots" content="noindex" />
</svelte:head>

<Layout title="Impressum | Die Buchclub" description="Impressum der Website von Die Buchclub." joinPrompt={false}>
    <h1 id="seitentitel">Impressum</h1>
    <p id="angaben" class="mt-4">
        {name}, {city}<br />
        <a class="link" href="mailto:{email}">{email}</a>
    </p>
    <p id="zweck" class="mt-4">Nicht kommerzielle Website eines Buchclubs in Wien.</p>
</Layout>
