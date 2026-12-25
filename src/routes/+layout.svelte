<script lang="ts">
    import '../app.css';
    import { afterNavigate } from '$app/navigation';
    import { countPage } from '$lib/tracking';

    afterNavigate(({ type, from, to }) => {
        // "enter" is the first page, GoatCounter counts that one itself. Jumps within a page don't count.
        if (type !== 'enter' && from?.url.pathname !== to?.url.pathname) countPage();
    });
</script>

<slot />
