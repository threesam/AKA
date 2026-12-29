<script>
  let { title, description, heading = "h2", position = "center" } = $props();

  const positionClasses = {
    left: "items-start text-left",
    center: "items-center text-center",
    right: "items-end text-right",
  };

  const textAlignment = {
    left: "text-left",
    center: "text-center px-6",
    right: "text-right",
  };
</script>

<div class="flex flex-col w-full gap-4 py-12 {positionClasses[position]}">
  <svelte:element this={heading} class="font-display text-5xl lg:text-7xl">
    {title || "Section"}
  </svelte:element>
  {#if description}
    <p
      class="text-[var(--textColor)] dark:text-gray-300 max-w-xl text-lg lg:text-xl {textAlignment[
        position
      ]}"
    >
      {description}
    </p>
  {/if}
</div>
