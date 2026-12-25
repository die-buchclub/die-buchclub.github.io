<script lang="ts">
    import { countryShapes, mapSize } from '$lib/world-map-shapes';

    /** Names of the shapes to colour */
    export let highlighted: Set<string>;
    /** Describes the map for screen readers */
    export let label: string;

    // Coloured countries come last so that their outline lies on top
    $: shapes = Object.entries(countryShapes).sort(
        ([a], [b]) => Number(highlighted.has(a)) - Number(highlighted.has(b))
    );
</script>

<svg id="weltkarte" class="h-auto w-full" viewBox="0 0 {mapSize.width} {mapSize.height}" role="img" aria-label={label}>
    {#each shapes as [name, d] (name)}
        <path
            {d}
            class="stroke-base-100 {highlighted.has(name) ? 'fill-primary' : 'fill-base-300'}"
            stroke-width="0.7"
        />
    {/each}
</svg>
