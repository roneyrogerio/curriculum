/**
 * The locale is composed, not answered.
 *
 * These cases are the ones that were wrong in production: an English posting
 * for a job in Brazil came back `pt-br` — the whole résumé in Portuguese
 * except the sentences the model rewrote — and a retry of the same posting
 * came back `en-us`. The language is now read off the page and the variant
 * looked up here, so neither answer depends on the model weighing a country
 * against a body of text.
 */
import { describe, expect, it } from "vitest";
import { OpenAiError } from "./client";
import { localeOf, parseTriage, triagePosting } from "./triage";

const answer = (fields: Record<string, unknown>) => ({
  output: [{ type: "message", content: [{ type: "output_text", text: JSON.stringify(fields) }] }],
  usage: { input_tokens: 1, input_tokens_details: { cached_tokens: 0 }, output_tokens: 1 }
});

describe("localeOf", () => {
  it("keeps an English posting English, whichever country pays for it", () => {
    expect(localeOf("en", "Brasil")).toBe("en-us");
    expect(localeOf("en", "Alemanha")).toBe("en-us");
    expect(localeOf("en", "Estados Unidos")).toBe("en-us");
  });

  it("lets the country pick the variant, and only the variant", () => {
    expect(localeOf("pt", "Portugal")).toBe("pt-pt");
    expect(localeOf("pt", "Brasil")).toBe("pt-br");
    expect(localeOf("en", "Reino Unido")).toBe("en-gb");
    expect(localeOf("en", "Irlanda")).toBe("en-gb");
  });

  it("reads the country as written, spacing and case included", () => {
    expect(localeOf("en", "  reino unido ")).toBe("en-gb");
  });

  it("has one résumé for Spanish and one for French, so the country is moot", () => {
    expect(localeOf("es", "Espanha")).toBe("es");
    expect(localeOf("es", "México")).toBe("es");
    expect(localeOf("fr", "Canadá")).toBe("fr");
  });
});

describe("parseTriage", () => {
  it("composes the locale from the answer rather than reading one", () => {
    const triage = parseTriage(answer({ bodyLanguage: "en", country: "Brasil" }));
    expect(triage.language).toBe("en-us");
  });
});

describe("triagePosting", () => {
  it("carries OpenAI's own message, so a retired model is named in the log", async () => {
    const retired = {
      error: {
        message: "The model `gpt-5-nano` has been deprecated, learn more here: https://platform.openai.com/docs/deprecations",
        type: "invalid_request_error",
        code: "model_not_found"
      }
    };
    const fetch = async () => new Response(JSON.stringify(retired), { status: 404 });

    const failure = await triagePosting("Vaga", { apiKey: "k", fetch: fetch as typeof globalThis.fetch }).catch((e) => e);

    expect(failure).toBeInstanceOf(OpenAiError);
    expect(failure.status).toBe(404);
    expect(failure.message).toContain("gpt-5-nano` has been deprecated");
  });

  it("falls back to the status when the body is not JSON", async () => {
    const fetch = async () => new Response("<html>bad gateway</html>", { status: 502 });

    const failure = await triagePosting("Vaga", { apiKey: "k", fetch: fetch as typeof globalThis.fetch }).catch((e) => e);

    expect(failure.message).toBe("OpenAI returned 502");
  });
});
