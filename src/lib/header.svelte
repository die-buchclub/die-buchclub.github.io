<script lang="ts">
    import { base } from '$app/paths';
    import { page } from '$app/stores';
    import BookIcon from '$lib/assets/favicon.png';

    const links = [
        { href: `${base}/buecher/`, label: 'Bücher' },
        { href: `${base}/ueber-uns/`, label: 'Über uns' }
    ];
</script>

<header class="sticky top-0 z-20 border-b border-base-300 bg-base-100">
    <nav class="mx-auto flex max-w-6xl items-center gap-1 px-3 py-2 sm:gap-3 sm:px-6" aria-label="Hauptmenü">
        <a class="mr-auto flex items-center gap-2 text-xl font-bold" href="{base}/" aria-label="Die Buchclub, Startseite">
            <img src={BookIcon} alt="" class="h-10 w-10" />
            <span class="hidden sm:inline">Die Buchclub</span>
        </a>
        {#each links as { href, label }}
            <a
                class="rounded-lg px-2 py-3 hover:text-primary sm:px-3"
                class:active={$page.url.pathname.startsWith(href)}
                aria-current={$page.url.pathname.startsWith(href) ? 'page' : undefined}
                {href}>{label}</a>
        {/each}
        <a class="btn btn-primary min-h-11 h-11 px-3 sm:px-4" href="{base}/mitmachen/">Mitmachen</a>
    </nav>
</header>

<style>
    .active {
        font-weight: 700;
        text-decoration: underline;
        text-decoration-thickness: 2px;
        text-underline-offset: 6px;
    }
</style>
