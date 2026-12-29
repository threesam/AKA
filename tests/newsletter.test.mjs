// Run after pnpm build. Exercise the Netlify handler without any live credentials.
import assert from "node:assert/strict";
import { test } from "node:test";
import client from "@mailchimp/mailchimp_marketing";

test("an unconfigured newsletter never forwards an address", async (t) => {
  process.env.MAILCHIMP_API_KEY = "invalid";
  process.env.MAILCHIMP_SERVER_PREFIX = "invalid";
  delete process.env.MAILCHIMP_LIST_ID;
  const send = t.mock.method(client.lists, "setListMember", async () => ({
    status: "pending",
  }));
  const { default: handler } =
    await import("../.netlify/v1/functions/sveltekit-render.mjs");

  const submit = (email) =>
    handler(
      new Request("http://localhost/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      }),
      { ip: "127.0.0.1" },
    );

  assert.equal((await submit("invalid")).status, 422);
  const response = await submit("reader@example.invalid");
  assert.equal(send.mock.callCount(), 0);
  assert.equal(response.status, 503);
  assert.deepEqual(await response.json(), { error: "subscribe failed" });
});
