<script>
  let { classes = "w-full" } = $props();
</script>

<div class="logo-container">
  <!-- Dark mode logo -->
  <img
    class="{classes} dark-logo"
    src="/ArtKill-light.svg"
    alt="full logo for art killing apathy"
    fetchpriority="high"
    loading="eager"
    referrerpolicy="no-referrer"
  />
  <!-- Light mode logo -->
  <img
    class="{classes} light-logo"
    src="/ArtKilling.svg"
    alt="full logo for art killing apathy"
    fetchpriority="high"
    loading="eager"
    referrerpolicy="no-referrer"
  />
</div>

<style>
  .logo-container {
    position: relative;
  }

  /* Reserve the SVG viewBoxes before the browser receives the images. */
  .dark-logo {
    aspect-ratio: auto 581.3 / 92.5;
    display: none;
  }

  .light-logo {
    aspect-ratio: auto 571.9 / 92.5;
    display: block;
  }

  @media (prefers-color-scheme: dark) {
    .dark-logo {
      display: block;
    }

    .light-logo {
      display: none;
    }
  }
</style>
