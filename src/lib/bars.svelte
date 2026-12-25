<script lang="ts">
    import type { Count } from '$lib/stats';

    export let id: string;
    export let counts: Count[];

    $: max = Math.max(...counts.map(({ count }) => count));
</script>

<!-- Horizontal bars with the name on the left and the number behind the bar -->
<dl {id} class="grid max-w-2xl grid-cols-[auto_1fr] items-center gap-x-4 gap-y-3">
    {#each counts as { label, count } (label)}
        <dt class="max-w-32 leading-tight sm:max-w-none">{label}</dt>
        <dd class="flex items-center gap-2">
            {#if count > 0}
                <span class="h-5 rounded-r bg-primary" style="width: calc((100% - 2rem) * {count / max})"></span>
            {/if}
            <strong>{count}</strong>
        </dd>
    {/each}
</dl>
