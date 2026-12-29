import assert from "node:assert/strict";
import { test } from "node:test";
import { createImageUrlBuilder } from "@sanity/image-url";
import { urlFor } from "../src/lib/utils/sanity.js";
import { client } from "../src/lib/utils/sanity.server.js";

test("public image URLs match the server client for cards and sharing", () => {
  const server = createImageUrlBuilder(client);
  const { projectId, dataset } = client.config();
  const id = "ced38505e9a21f744a3e36afb02ec89b8b28c4af";
  const sources = [
    `https://cdn.sanity.io/images/${projectId}/${dataset}/${id}-1888x945.png`,
    { asset: { _ref: `image-${id}-1888x945-png` } },
  ];
  for (const source of sources) {
    assert.equal(
      urlFor(source).width(560).auto("format").url(),
      server.image(source).width(560).auto("format").url(),
    );
    assert.equal(
      urlFor(source).width(1200).height(628).url(),
      server.image(source).width(1200).height(628).url(),
    );
  }
});
