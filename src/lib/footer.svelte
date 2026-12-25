<script lang="ts">
    import { base } from '$app/paths';
    import { email, instagram } from '$lib/contact';
</script>

<footer id="fusszeile" class="bg-neutral text-neutral-content">
    <div class="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 px-4 py-4 sm:px-6">
        <span class="font-bold">Die Buchclub</span>
        <a class="link-hover py-2" href="mailto:{email}">E-Mail</a>
        <a class="link-hover py-2" href={instagram}>Instagram</a>
        <a class="link-hover py-2" href="{base}/impressum/">Impressum</a>
    </div>
</footer>
