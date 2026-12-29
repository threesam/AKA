import { createImageUrlBuilder } from "@sanity/image-url";

export const sanityProject = {
  projectId: "ppo5s5uj",
  dataset: "production",
};

const builder = createImageUrlBuilder(sanityProject);

export const urlFor = (source) => {
  return builder.image(source);
};
