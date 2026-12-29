<script>
  let { classes = "w-full" } = $props();
</script>

<picture class="logo-container">
  <source media="(prefers-color-scheme: dark)" srcset="/ArtKill-light.svg" />
  <img
    class={classes}
    src="/ArtKilling.svg"
    alt="Art Killing Apathy"
    fetchpriority="high"
    loading="eager"
    referrerpolicy="no-referrer"
  />
</picture>

<style>
  .logo-container {
    display: block;
    position: relative;
  }

  /* Reserve the selected SVG's viewBox while it loads. */
  img {
    display: block;
    aspect-ratio: auto 571.9 / 92.5;
  }

  @media (prefers-color-scheme: dark) {
    img {
      aspect-ratio: auto 581.3 / 92.5;
    }
  }
</style>
