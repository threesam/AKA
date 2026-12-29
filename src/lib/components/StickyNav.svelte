<script>
  import { prefersReducedMotion } from "svelte/motion";
  import { onMount } from "svelte";

  let navLinks = [
    { id: "photography", label: "Photography" },
    { id: "poetry-and-spoken-word", label: "Poetry" },
    { id: "substack", label: "Newsletter" },
    { id: "podcasts", label: "Podcasts" },
    { id: "music", label: "Music" },
    { id: "articles", label: "Articles" },
    { id: "film-video", label: "Film" },
    { id: "book", label: "Book" },
  ];

  let activeSection = $state("");
  let navElement = $state(null);
  let buttonRefs = $state({});

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const navHeight = navElement?.offsetHeight || 0;
      const elementPosition = element.offsetTop - navHeight;

      window.scrollTo({
        top: elementPosition,
        behavior: prefersReducedMotion.current ? "instant" : "smooth",
      });
    }
  };

  const updateActiveSection = () => {
    const sections = navLinks.map((link) => ({
      id: link.id,
      element: document.getElementById(link.id),
    }));

    const scrollPosition = window.scrollY + 100;

    for (let i = sections.length - 1; i >= 0; i--) {
      const section = sections[i];
      if (section.element && section.element.offsetTop <= scrollPosition) {
        activeSection = section.id;
        break;
      }
    }
  };

  const scrollActiveButtonIntoView = () => {
    const activeButton = buttonRefs[activeSection];
    if (activeButton && navElement) {
      // Use requestAnimationFrame to avoid forced reflow
      requestAnimationFrame(() => {
        const navRect = navElement.getBoundingClientRect();
        const buttonRect = activeButton.getBoundingClientRect();

        // Check if button is outside the visible area
        if (
          buttonRect.left < navRect.left ||
          buttonRect.right > navRect.right
        ) {
          activeButton.scrollIntoView({
            behavior: prefersReducedMotion.current ? "instant" : "smooth",
            block: "nearest",
            inline: "center",
          });
        }
      });
    }
  };

  // Watch for activeSection changes and scroll button into view
  $effect(() => {
    if (activeSection) {
      scrollActiveButtonIntoView();
    }
  });

  onMount(() => {
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    updateActiveSection(); // Set initial active section

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
    };
  });
</script>

<nav
  bind:this={navElement}
  class="sticky top-0 left-0 z-50 bg-[var(--headerBackground)]/50 backdrop-blur-md border-b border-t border-[var(--lineColor)] shadow-sm overflow-x-scroll lg:overflow-x-auto"
>
  <div class="max-w-7xl lg:mx-auto px-4 py-3">
    <div class="flex items-center justify-start lg:justify-center space-x-1">
      {#each navLinks as link (link.id)}
        <button
          bind:this={buttonRefs[link.id]}
          aria-current={activeSection === link.id ? "location" : undefined}
          onclick={() => scrollToSection(link.id)}
          data-umami-event="nav-click"
          data-umami-event-section={link.id}
          class="font-display px-4 py-2 rounded-full text-lg font-medium transition-all border-2 duration-200 {activeSection ===
          link.id
            ? 'text-[var(--primary)] border-[var(--primary)] shadow-md'
            : 'text-[var(--textColor)] border-transparent dark:text-gray-300 hover:text-[var(--primary)]'}"
        >
          {link.label}
        </button>
      {/each}
    </div>
  </div>
</nav>
