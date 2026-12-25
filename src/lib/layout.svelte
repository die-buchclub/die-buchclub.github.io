<script lang="ts">
    import { base } from '$app/paths';
    import { page } from '$app/stores';
    import { siteUrl } from '$lib/contact';
    import Header from './header.svelte';
    import Footer from './footer.svelte';
    import JoinPrompt from './join-prompt.svelte';

    /** Title in the browser tab */
    export let title: string;
    /** One or two sentences that search engines show below the title, and messengers next to a link */
    export let description: string;
    /** "text" is a narrow column for reading, "wide" fits the shelf and charts, "full" goes edge to edge */
    export let width: 'text' | 'wide' | 'full' = 'text';
    /** The closing part with the button to Mitmachen */
    export let joinPrompt = true;

    const widths = {
        text: 'max-w-2xl px-4 py-10',
        wide: 'max-w-6xl px-4 py-10',
        full: 'flex flex-col'
    };

    // The site also answers below /die-buchclub.github.io/, so the start of the path is cut off here.
    // `base` can be a relative path like "..", that is why it is resolved first.
    $: root = new URL(`${base}/`, $page.url).pathname;
    $: address = `${siteUrl}/${$page.url.pathname.slice(root.length)}`;
</script>

<svelte:head>
    <title>{title}</title>
    <meta name="description" content={description} />
    <link rel="canonical" href={address} />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Die Buchclub" />
    <meta property="og:locale" content="de_AT" />
    <meta property="og:title" content={title} />
    <meta property="og:description" content={description} />
    <meta property="og:url" content={address} />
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
