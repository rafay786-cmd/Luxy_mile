import assert from "node:assert/strict";
import test from "node:test";
import { contactSchema } from "../src/lib/contact-schema.ts";
import { handleContact } from "../src/server/contact-handler.ts";

const lead = {
  name: " Test Operator ", businessName: "Airport Transfer Test", email: "operator@example.com",
  website: "https://example.com", businessType: "black-car", serviceArea: "Test market",
  challenge: "We are evaluating the lead enquiry process.", consent: true, websiteCompany: "",
};

function request(payload, ip = "127.0.0.1", origin = "https://example.com") {
  return new Request("https://example.com/api/contact", {
    method: "POST", headers: { "Content-Type": "application/json", "Origin": origin, "X-Test-Ip": ip },
    body: JSON.stringify(payload),
  });
}

test("contact validation normalizes entries and rejects invalid fields", () => {
  assert.equal(contactSchema.parse(lead).name, "Test Operator");
  assert.ok(contactSchema.safeParse({ ...lead, website: "" }).success);
  assert.equal(contactSchema.safeParse({ ...lead, email: "invalid", consent: false }).success, false);
  assert.equal(contactSchema.safeParse({ ...lead, websiteCompany: "spam" }).success, false);
});

test("contact rejects cross-site posts and returns field-level errors", async () => {
  assert.equal((await handleContact(request(lead, "127.0.0.1", "https://other.example"))).status, 403);
  const response = await handleContact(request({ ...lead, consent: false }));
  assert.equal(response.status, 422);
  assert.ok((await response.json()).errors.consent);
});

test("delivery only succeeds after the provider accepts the enquiry", async (t) => {
  const keys = ["CONTACT_CLIENT_IP_HEADER", "CONTACT_FROM_EMAIL", "CONTACT_TO_EMAIL", "RESEND_API_KEY"];
  const previous = Object.fromEntries(keys.map((key) => [key, process.env[key]]));
  t.after(() => { for (const key of keys) {
    if (previous[key] === undefined) delete process.env[key];
    else process.env[key] = previous[key];
  } });
  process.env.CONTACT_CLIENT_IP_HEADER = "x-test-ip";
  delete process.env.RESEND_API_KEY;
  assert.equal((await handleContact(request(lead, "127.0.0.2"))).status, 503);

  process.env.CONTACT_FROM_EMAIL = "test@example.com";
  process.env.CONTACT_TO_EMAIL = "inbox@example.com";
  process.env.RESEND_API_KEY = "test";
  const provider = t.mock.method(globalThis, "fetch", async (_url, options) => {
    const body = JSON.parse(options.body);
    assert.equal(body.reply_to, lead.email);
    assert.deepEqual(body.to, ["inbox@example.com"]);
    assert.ok(options.headers["Idempotency-Key"]);
    return Response.json({ id: "test-accepted" });
  });

  const success = await handleContact(request(lead, "127.0.0.2"));
  assert.equal(success.status, 200);
  assert.match(success.headers.get("set-cookie"), /luxy-enquiry-received=1/);
  assert.deepEqual(await success.json(), { ok: true });

  provider.mock.mockImplementation(async () => Response.json({}, { status: 500 }));
  const failure = await handleContact(request(lead, "127.0.0.3"));
  assert.equal(failure.status, 502);
  assert.equal(failure.headers.get("set-cookie"), null);
});

test("contact limits repeated requests", async () => {
  process.env.CONTACT_CLIENT_IP_HEADER = "x-test-ip";
  try {
    for (let attempt = 0; attempt < 8; attempt++) {
      assert.equal((await handleContact(request({}, "127.0.0.4"))).status, 422);
    }
    assert.equal((await handleContact(request({}, "127.0.0.4"))).status, 429);
  } finally {
    delete process.env.CONTACT_CLIENT_IP_HEADER;
  }
});
