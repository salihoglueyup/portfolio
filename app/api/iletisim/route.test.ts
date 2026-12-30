import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { POST } from "./route";

const brief = { service: "Otomasyon", name: "Ayşe", email: "ayse@example.com", message: "Faturaları elle giriyoruz, çok sürüyor.", token: "onay", locale: "tr" };
let ip = 0;
const send = (body: unknown, from = `10.0.0.${++ip}`) =>
  POST(new Request("http://localhost/api/iletisim", { method: "POST", headers: { "x-forwarded-for": from }, body: typeof body === "string" ? body : JSON.stringify(body) }));

describe("iletişim API'si", () => {
  let human = true;
  let codes: string[] = [];
  let resend = 200;
  const mails: { to: string[]; reply_to: string; subject: string; text: string; from: string }[] = [];

  beforeEach(() => {
    human = true;
    codes = [];
    resend = 200;
    mails.length = 0;
    vi.stubEnv("TURNSTILE_SECRET_KEY", "gizli");
    vi.stubEnv("NEXT_PUBLIC_TURNSTILE_SITE_KEY", "acik");
    vi.stubEnv("RESEND_API_KEY", "deneme");
    vi.spyOn(console, "error").mockImplementation(() => {});
    vi.stubGlobal("fetch", async (url: string, init: { body: string }) => {
      if (url.includes("siteverify")) return Response.json({ success: human, "error-codes": codes });
      if (!url.includes("api.resend.com")) throw new Error(`beklenmeyen istek: ${url}`);
      mails.push(JSON.parse(init.body));
      return Response.json(resend === 200 ? {} : { name: "validation_error", message: "ayse@example.com" }, { status: resend });
    });
  });
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("mesajı iletir; yanıt adresi yazan kişidir", async () => {
    expect((await send(brief)).status).toBe(200);
    expect(mails).toHaveLength(1);
    expect(mails[0].reply_to).toBe("ayse@example.com");
    expect(mails[0].text).toContain("Faturaları elle giriyoruz");
  });

  it("anahtar yoksa kapalıdır", async () => {
    vi.stubEnv("RESEND_API_KEY", "");
    expect((await send(brief)).status).toBe(503);
  });

  it("bot kontrolü geçmezse, onay ya da e-posta yoksa göndermez", async () => {
    human = false;
    expect(await (await send(brief)).json()).toEqual({ error: "dogrulanamadi" });
    human = true;
    expect((await send({ ...brief, token: undefined })).status).toBe(400);
    expect((await send({ ...brief, email: "" })).status).toBe(400);
    expect((await send("bozuk")).status).toBe(400);
    expect(mails).toHaveLength(0);
  });

  it("gizli anahtar yanlışsa ziyaretçiyi oyalamaz: gönderilemedi der, nedeni loglar", async () => {
    human = false;
    codes = ["invalid-input-secret"];
    const res = await send(brief);
    expect(res.status).toBe(502);
    expect(await res.json()).toEqual({ error: "gonderilemedi" });
    expect(JSON.stringify(vi.mocked(console.error).mock.calls)).toContain("invalid-input-secret");
    expect(mails).toHaveLength(0);
  });

  it("görünmeyen alan doluysa göndermeden başarılı der", async () => {
    expect((await send({ ...brief, website: "x" })).status).toBe(200);
    expect(mails).toHaveLength(0);
  });

  it("e-posta servisi reddederse hata döner, kişisel bilgiyi loglamaz", async () => {
    resend = 403;
    expect((await send(brief)).status).toBe(502);
    expect(JSON.stringify(vi.mocked(console.error).mock.calls)).toContain("validation_error");
    expect(JSON.stringify(vi.mocked(console.error).mock.calls)).not.toMatch(/ayse|Ayşe|Fatura/);
  });

  it("aynı kişi saatte en çok beş mesaj gönderir", async () => {
    const statuses = [];
    for (let i = 0; i < 6; i++) statuses.push((await send(brief, "10.9.9.9")).status);
    expect(statuses).toEqual([200, 200, 200, 200, 200, 429]);
  });
});
