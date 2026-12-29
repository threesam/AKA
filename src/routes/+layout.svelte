<script>
  import "../app.css";

  import Footer from "#lib/components/Footer.svelte";

  let { children, data } = $props();
</script>

<main>
  {@render children()}
</main>

<Footer transformedWords={data.words} />
