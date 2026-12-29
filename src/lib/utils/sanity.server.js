import { createClient } from "@sanity/client";
import { sanityProject } from "./sanity.js";

export const client = createClient({
  ...sanityProject,
  apiVersion: "2025-10-05",
  useCdn: true,
});
