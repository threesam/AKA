<script>
  import { prefersReducedMotion } from "svelte/motion";
  import { format, parseISO } from "date-fns";
  import BackButton from "#lib/components/BackButton.svelte";
  import Banner from "#lib/components/Banner.svelte";
  import CtaButton from "#lib/components/CtaButton.svelte";
  import { generateStructuredDataHTML } from "#lib/utils/structuredData.js";
  import PortableText from "#lib/components/PortableText.svelte";
  import { randomSort } from "#lib/utils/index.js";
  import { scale } from "svelte/transition";
  import SEO from "#lib/components/SEO.svelte";
  import Slider from "#lib/components/Slider.svelte";

  let { data } = $props();
  const { post, articles, poetryAndSpokenWord } = $derived(data);
  const isPoem = $derived(post?.tags?.includes("poem"));
</script>

<svelte:head>
  {#if post}
    {@html generateStructuredDataHTML("article", {
      title: post.title,
      description: post.description,
      image: post.image,
      alt: post.alt,
      publishedAt: post.publishedAt,
      author: post.author,
      tags: post.tags,
      category: post.category,
      url: `/art/${post.slug}`,
    })}
  {/if}
</svelte:head>

{#if post}
  <SEO {...post} />

  <div>
    <!-- Full bleed hero image -->
    {#if post.image}
      {#key post.image && post.alt && post.title}
        <section
          class="relative h-[50vh] w-full overflow-hidden shadow-lg bg-[var(--background)]"
        >
          <img
            in:scale={{
              duration: prefersReducedMotion.current ? 0 : 2000,
              start: 1.1,
              opacity: 0.2,
            }}
            src={post.image + "?auto=format&quality=90&h=600"}
            alt={post.alt || post.title || "Image"}
            class="absolute top-0 left-0 object-cover w-full h-full"
            fetchpriority="high"
            decoding="async"
            referrerpolicy="no-referrer"
          />
        </section>
      {/key}
    {/if}

    <!-- Title banner -->
    <div class="border-b border-t border-[var(--lineColor)] px-6">
      <Banner heading="h1" title={post.title} position="center" />
    </div>

    <!-- Go back button -->
    <BackButton class="lg:max-w-[44rem] mx-auto" />

    <!-- Content section -->
    <section class="content mx-auto lg:px-6 py-8">
      <div class="prose prose-lg max-w-none {isPoem ? 'prose-poem' : ''}">
        {#if post.author}
          <div
            class="max-w-2xl mx-auto mb-8 text-[var(--textColor)] dark:text-gray-300"
          >
            <p>
              {format(parseISO(post.publishedAt), "yyyy-MM-dd")}<br />
              by
              <a
                href="/about"
                class="text-[var(--primary)] hover:underline"
                data-sveltekit-preload-data="tap">{post.author}</a
              >
            </p>
          </div>
        {/if}

        <PortableText value={post.body} />
      </div>
    </section>
    <div class="mt-8 py-8 border-t border-b border-[var(--lineColor)]">
      {#if post.cta}
        <div
          class="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <CtaButton
            type={post.cta.secondary ? "secondary" : "primary"}
            size="lg"
            href={post.cta.url}
            target={post.cta.external ? "_blank" : null}
            rel={post.cta.external ? "noopener noreferrer" : null}
            data-umami-event="cta-article-click"
            data-umami-event-item={post.slug}
          >
            {post.cta.text}
          </CtaButton>

          {#if post.cta.secondary && post.slug}
            <CtaButton
              type="secondary"
              size="lg"
              href="/art/{post.slug}"
              data-sveltekit-preload-data="tap"
            >
              Learn More<span class="sr-only"> about {post.title}</span>
            </CtaButton>
          {/if}
        </div>
      {:else}
        <!-- If no CTA, show a "finished" message -->
        <div
          class="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <h2 class="text-2xl font-bold">färdig</h2>
        </div>
      {/if}
    </div>
  </div>
  {#if isPoem && poetryAndSpokenWord.length > 0}
    <div class="mt-16">
      <Banner title="Other Poetry and Spoken Word" />
      <Slider
        items={randomSort(
          poetryAndSpokenWord.filter((item) => item.slug !== post.slug)
        )}
      />
    </div>
  {:else if articles.length > 0}
    <div class="mt-16">
      <Banner title="Other Articles" />
      <Slider
        items={randomSort(articles.filter((item) => item.slug !== post.slug))}
      />
    </div>
  {/if}
{/if}
