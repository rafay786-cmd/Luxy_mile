import { receiptCookie } from "@/const/contact";
import { z } from "zod";
import { contactSchema } from "@/lib/contact-schema";
import type { ContactResponse } from "@/types/contact";
import { deliverEnquiry, getDeliverySettings } from "./enquiries";
import { allowEnquiry } from "./rate-limit";

const maxBodyBytes = 20_000;
const unavailable = "We couldn't receive your enquiry right now. Please try again later.";

function reply(payload: ContactResponse, status: number) {
  return Response.json(payload, { status, headers: { "Cache-Control": "no-store" } });
}

async function readJson(request: Request) {
  const stream = request.body?.getReader();
  if (!stream) throw new Error("Missing request body");
  const decoder = new TextDecoder();
  let size = 0;
  let text = "";
  while (true) {
    const { value, done } = await stream.read();
    if (done) break;
    size += value.byteLength;
    if (size > maxBodyBytes) {
      await stream.cancel();
      throw new RangeError("Request too large");
    }
    text += decoder.decode(value, { stream: true });
  }
  return JSON.parse(text + decoder.decode()) as unknown;
}

export async function handleContact(request: Request) {
  const origin = request.headers.get("origin");
  const allowedOrigins = [new URL(request.url).origin];
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
  if (siteUrl) {
    try { allowedOrigins.push(new URL(siteUrl).origin); } catch { /* Ignore an invalid optional URL. */ }
  }
  if (request.headers.get("sec-fetch-site") === "cross-site" || (origin && !allowedOrigins.includes(origin))) {
    return reply({ ok: false, message: "Submit your enquiry from the contact page." }, 403);
  }
  if (request.headers.get("content-type")?.split(";")[0].trim() !== "application/json") {
    return reply({ ok: false, message: "This form requires a JSON request." }, 415);
  }

  try {
    if (!await allowEnquiry(request)) return reply({ ok: false, message: "Too many attempts. Please try again in a few minutes." }, 429);
  } catch {
    console.error("Luxy Miles contact rate limiter unavailable");
    return reply({ ok: false, message: unavailable }, 503);
  }

  let payload: unknown;
  try {
    payload = await readJson(request);
  } catch (error) {
    return reply({ ok: false, message: "The enquiry could not be read. Check your entries and try again." }, error instanceof RangeError ? 413 : 400);
  }
  const result = contactSchema.safeParse(payload);
  if (!result.success) {
    return reply({ ok: false, message: "Check the highlighted fields and try again.", errors: z.flattenError(result.error).fieldErrors }, 422);
  }

  const delivery = getDeliverySettings();
  if (!delivery) return reply({ ok: false, message: unavailable }, 503);
  try {
    await deliverEnquiry(result.data, delivery);
    const response = reply({ ok: true }, 200);
    const secure = new URL(request.url).protocol === "https:" ? "; Secure" : "";
    response.headers.set("Set-Cookie", `${receiptCookie}=1; Path=/thank-you; Max-Age=900; HttpOnly; SameSite=Lax${secure}`);
    return response;
  } catch {
    console.error("Luxy Miles contact delivery failed");
    return reply({ ok: false, message: unavailable }, 502);
  }
}
