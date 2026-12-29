<script>
  import { onMount } from "svelte";
  import WordCloud from "wordcloud";

  // Props using Svelte 5 runes
  let {
    words = [],
    shape = "circle",
    opacity = 0.1,
    className = "",
    ...restProps
  } = $props();

  // State using Svelte 5 runes
  let canvasElement = $state(null);
  let containerElement = $state(null);
  let near = $state(false);
  let isDark = $state(false);
  let width = $state(0);
  let height = $state(0);

  onMount(() => {
    const theme = window.matchMedia("(prefers-color-scheme: dark)");
    const change = () => { isDark = theme.matches; };
    change();
    theme.addEventListener("change", change);

    const resize = new ResizeObserver(([entry]) => {
      width = Math.floor(entry.contentRect.width);
      height = Math.floor(entry.contentRect.height);
    });
    resize.observe(containerElement);

    // The hero and footer share this component. Only allocate a cloud as
    // it approaches the viewport. Keep completed artwork when scrolling back.
    let observer;
    if (typeof IntersectionObserver === "undefined") {
      near = true;
    } else {
      observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
          near = true;
          observer.disconnect();
        }
      }, { rootMargin: "300px" });
      observer.observe(containerElement);
    }
    return () => {
      observer?.disconnect();
      resize.disconnect();
      theme.removeEventListener("change", change);
    };
  });

  $effect(() => {
    if (!near || !width || !height || !words.length) return;
    const canvas = canvasElement;
    const options = {
      list: words,
      color: isDark ? "#e5e7eb" : "#374151",
      backgroundColor: isDark ? "#000000" : "#ffffff",
      fontFamily: "anton",
      gridSize: Math.max(3, Math.floor(Math.min(width, height) / 50)),
      minSize: 1,
      weightFactor: 5,
      // Give scrolling and input time between the library's text rasterizations.
      wait: 8,
      shape,
      ...restProps,
    };
    const frame = requestAnimationFrame(() => {
      canvas.width = width;
      canvas.height = height;
      WordCloud(canvas, options);
    });

    return () => {
      cancelAnimationFrame(frame);
      // Cancel just this canvas on resize, theme change or navigation.
      // WordCloud.stop() would also stop the other visible cloud.
      canvas.dispatchEvent(new Event("wordcloudstart"));
    };
  });
</script>

<div
  bind:this={containerElement}
  class="relative w-full h-full overflow-hidden {className}"
>
  <canvas
    bind:this={canvasElement}
    class="absolute inset-0 w-full h-full"
    style="opacity: {opacity};"
  ></canvas>
</div>
