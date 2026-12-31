import { error, redirect } from "@sveltejs/kit";
import { movedTo, oldSlug } from "#lib/utils/moved.js";
import { client } from "#lib/utils/sanity.server.js";

// Only reached when no other route matches: old WordPress links and typos.
export async function load({ params: { path } }) {
  const slug = oldSlug(path);
  const isPost =
    /^[a-z0-9-]+$/.test(slug) &&
    (await client.fetch(
      /* groq */ `count(*[_type == "post" && slug.current == $slug]) > 0`,
      { slug },
    ));
  const destination = isPost ? `/art/${slug}` : movedTo(path);
  if (destination) redirect(308, destination);

  error(404, "Not found");
}
