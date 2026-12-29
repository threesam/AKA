import { defineEnvVars } from "@sveltejs/kit/env";

// Missing newsletter settings must not prevent the site from starting.
const optional = (value) => value ?? "";

export const variables = defineEnvVars({
  MAILCHIMP_API_KEY: { schema: optional },
  MAILCHIMP_SERVER_PREFIX: { schema: optional },
  MAILCHIMP_LIST_ID: { schema: optional },
  PUBLIC_DEPLOY_HOOK: { public: true, static: true, schema: optional },
});
