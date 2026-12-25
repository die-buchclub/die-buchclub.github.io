<script lang="ts">
    import { base } from '$app/paths';
    import Layout from '$lib/layout.svelte';
    import type { PageData } from './$types';

    export let data: PageData;
    $: book = data.book;
</script>

<!-- Empty shell, the facts, blurb and author section follow in step 6 -->
<Layout title="{book.title} von {book.author} | Die Buchclub">
    <div class="flex gap-5">
        <img class="w-28 self-start sm:w-44" src="{base}{book.coverSrc}" alt="Cover: {book.title}" />
        <div>
            <h1 class="!text-3xl">{book.title}</h1>
            <p class="mt-2">{book.author}</p>
        </div>
    </div>
</Layout>
