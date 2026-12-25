<script lang="ts">
    /** Address of the section within the page, e.g. "treffen" for /ueber-uns/#treffen */
    export let id: string;
    export let title: string;
</script>

<section {id} class="mt-10">
    <h2>{title}</h2>
    <div class="mt-3 space-y-4">
        <slot />
    </div>
</section>
