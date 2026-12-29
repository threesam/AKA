import { client } from "#lib/utils/sanity.server.js";
import { transform } from "#lib/utils/transform.js";

export const prerender = false;

export async function load({ route }) {
  // Only the landing page and individual posts show related work.
  const showSliders = route.id === "/" || route.id === "/art/[slug]";
  try {
    const siteSettings = /* groq */ `*[_type == "siteSettings"][0]{
      title,
      description,
      tags,
      "image": image.asset->url, 
      "alt": image.alt, 
      wordCloud{
        "shape": shape[0],
        uselessWords
      }
    }`;

    const words = /* groq */ `*[_type == "post"]{title, "title": body[0].children[0].text}`;

    const articles = /* groq */ `*[_type == 'post' && ('articles' in categories[]->slug.current)]|order(publishedAt desc){
      "slug": slug.current,
      title,
      "image": featuredMedia.asset->url,
      "alt": featuredMedia.alt,
      publishedAt
    }`;

    // Pull poetry and spoken word for slider
    const poetryAndSpokenWord = /* groq */ `*[_type == 'post' && ('poetry-and-spoken-word' in categories[]->slug.current)]|order(publishedAt desc){
      "slug": slug.current,
      title,
      "image": featuredMedia.asset->url,
      "alt": featuredMedia.alt,
      publishedAt
    }`;

    const query = `{
      "settings": ${siteSettings},
      "words": ${words},
      "articles": ${showSliders ? articles : "[]"},
      "poetryAndSpokenWord": ${showSliders ? poetryAndSpokenWord : "[]"}
    }`;

    const data = await client.fetch(query);

    return {
      settings: data.settings,
      words:
        data.words && data.settings?.wordCloud?.uselessWords
          ? transform(data.words, data.settings.wordCloud.uselessWords)
          : [],
      articles: data.articles,
      poetryAndSpokenWord: data.poetryAndSpokenWord,
    };
  } catch (error) {
    console.error("Error loading layout data:", error);
    return {
      settings: { wordCloud: { uselessWords: [] } },
      words: [],
      articles: [],
      poetryAndSpokenWord: [],
    };
  }
}
