<script lang="ts">
    import Header from './header.svelte';
    import Footer from './footer.svelte';
    import JoinPrompt from './join-prompt.svelte';

    /** Title in the browser tab */
    export let title = 'Die Buchclub';
    /** "text" is a narrow column for reading, "wide" fits the shelf and charts, "full" goes edge to edge */
    export let width: 'text' | 'wide' | 'full' = 'text';
    /** The closing part with the button to Mitmachen */
    export let joinPrompt = true;

    const widths = {
        text: 'max-w-2xl px-4 py-10',
        wide: 'max-w-6xl px-4 py-10',
        full: 'flex flex-col'
    };
</script>

<svelte:head>
    <title>{title}</title>
</svelte:head>

<div class="flex min-h-screen flex-col">
    <Header />
    <main class="mx-auto w-full flex-1 {widths[width]}">
        <slot />
    </main>
    {#if joinPrompt}
        <JoinPrompt />
    {/if}
    <Footer />
</div>
