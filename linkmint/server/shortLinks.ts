import type { Express, Request, Response, NextFunction } from "express";
import { createHmac, randomBytes } from "node:crypto";
import { getAdSettings, getLinkByCode, recordVisit } from "./db";
import { ENV } from "./_core/env";

const canonicalOrigin = "https://www.ogmail.tech";
const botPattern = /whatsapp|facebookexternalhit|facebot|telegrambot|twitterbot|xbot|discordbot|slackbot|linkedinbot|skypeuripreview|googlebot|bingbot|crawler|spider|preview/i;
const reserved = new Set(["api", "404", "dashboard", "links", "analytics", "settings", "privacy", "terms", "login"]);
const hashKey = ENV.cookieSecret || randomBytes(32).toString("hex");
const continueRates = new Map<string, { minute: number; count: number }>();
const escapeHtml = (value: string) => value.replace(/[&<>\"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" })[ch]!);
const usable = (link: NonNullable<Awaited<ReturnType<typeof getLinkByCode>>>) => link.enabled && (!link.expiresAt || link.expiresAt.getTime() > Date.now()) && (link.clickLimit == null || link.clicks < link.clickLimit);
const uaIsBot = (ua: string) => botPattern.test(ua);

function visitorKey(req: Request) {
  const day = new Date().toISOString().slice(0, 10);
  const material = `${day}|${req.ip || "unknown"}|${req.get("user-agent") || ""}`;
  return createHmac("sha256", hashKey).update(material).digest("hex");
}
function overRateLimit(req: Request) {
  const minute = Math.floor(Date.now() / 60_000);
  const key = createHmac("sha256", hashKey).update(req.ip || "unknown").digest("hex");
  const current = continueRates.get(key);
  if (!current || current.minute !== minute) { continueRates.set(key, { minute, count: 1 }); return false; }
  current.count += 1;
  if (continueRates.size > 10000) for (const [entry, state] of continueRates) if (state.minute < minute - 1) continueRates.delete(entry);
  return current.count > 30;
}
function deviceOf(ua: string) {
  return /mobile|android|iphone|ipad/i.test(ua) ? "mobile" : "desktop";
}
function browserOf(ua: string) {
  if (/edg\//i.test(ua)) return "Edge";
  if (/firefox\//i.test(ua)) return "Firefox";
  if (/chrome\//i.test(ua)) return "Chrome";
  if (/safari\//i.test(ua)) return "Safari";
  return "Other";
}

export function registerShortLinkRoutes(app: Express) {
  app.get("/api/link-ad/:code", async (req: Request, res: Response) => {
    try {
      const link = await getLinkByCode(String(req.params.code || ""));
      if (!link || !usable(link) || !link.monetize) return res.status(404).end();
      const settings = await getAdSettings(link.ownerId);
      if (!settings.enabled || !settings.placementHtml?.trim()) return res.status(404).end();
      res.set("Content-Security-Policy", "sandbox allow-scripts allow-popups; default-src https: data:; script-src 'unsafe-inline' 'unsafe-eval' https:; style-src 'unsafe-inline' https:; img-src https: data:; frame-src https:; connect-src https:");
      res.set("X-Content-Type-Options", "nosniff");
      res.set("Cache-Control", "no-store");
      return res.type("html").send(`<!doctype html><html><head><meta charset="utf-8"><meta name="referrer" content="no-referrer"><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#fff}</style></head><body>${settings.placementHtml}</body></html>`);
    } catch (error) { console.error("Ad placement rendering failed", error); return res.status(503).end(); }
  });

  app.post("/go/:code", async (req: Request, res: Response) => {
    try {
      const code = String(req.params.code || "");
      const link = await getLinkByCode(code);
      if (!link || !usable(link)) return res.status(410).type("text/plain").send("This link is unavailable or expired.");
      const ua = req.get("user-agent") || "";
      if (uaIsBot(ua)) return res.status(403).type("text/plain").send("Redirect is available to people using this link.");
      if (overRateLimit(req)) return res.status(429).set("Retry-After", "60").type("text/plain").send("Too many continue requests. Try again shortly.");
      await recordVisit(link, visitorKey(req), deviceOf(ua), browserOf(ua), req.get("referer")?.slice(0, 500) || null);
      return res.redirect(303, link.destination);
    } catch (error) {
      console.error("Short-link continue failed", error);
      return res.status(503).type("text/plain").send("Link service is temporarily unavailable.");
    }
  });

  app.get("/:code([A-Za-z0-9_-]{3,32})", async (req: Request, res: Response, next: NextFunction) => {
    const code = String(req.params.code || "");
    if (reserved.has(code.toLowerCase())) return next();
    try {
      const link = await getLinkByCode(code);
      if (!link || !usable(link)) return res.status(404).type("text/html").send("<!doctype html><html><head><meta charset=utf-8><title>Link unavailable</title></head><body><main><h1>This link is unavailable</h1><p>It may have expired, reached its limit, or been disabled.</p></main></body></html>");
      const title = escapeHtml(link.title);
      const description = escapeHtml(link.description || `This short link redirects to ${new URL(link.destination).hostname}.`);
      const image = link.imageUrl?.startsWith("/") ? `${canonicalOrigin}${link.imageUrl}` : link.imageUrl || "";
      const canonical = `${canonicalOrigin}/${encodeURIComponent(link.code)}`;
      const imageTags = image ? `<meta property="og:image" content="${escapeHtml(image)}"><meta name="twitter:image" content="${escapeHtml(image)}">` : "";
      const metadata = `<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title><meta name="description" content="${description}"><link rel="canonical" href="${canonical}"><meta property="og:title" content="${title}"><meta property="og:description" content="${description}">${imageTags}<meta property="og:url" content="${canonical}"><meta property="og:type" content="website"><meta name="twitter:card" content="${image ? "summary_large_image" : "summary"}"><meta name="twitter:title" content="${title}"><meta name="twitter:description" content="${description}"><meta name="robots" content="noindex,nofollow">`;
      res.set("Cache-Control", "public, max-age=60, stale-while-revalidate=300");
      res.set("X-Robots-Tag", "noindex");
      if (uaIsBot(req.get("user-agent") || "")) {
        return res.status(200).type("html").send(`<!doctype html><html lang="en"><head>${metadata}</head><body><main><h1>${title}</h1><p>${description}</p><p>Advertisement/redirect link. Destination: <a href="${escapeHtml(link.destination)}">${escapeHtml(new URL(link.destination).hostname)}</a></p></main></body></html>`);
      }
      const settings = link.monetize ? await getAdSettings(link.ownerId) : null;
      const hasAd = !!settings?.enabled && !!settings.placementHtml?.trim();
      const seconds = hasAd ? settings!.countdownSeconds : 0;
      const adFrame = hasAd ? `<iframe title="Advertisement" src="/api/link-ad/${encodeURIComponent(link.code)}" sandbox="allow-scripts allow-popups" referrerpolicy="no-referrer" style="display:block;width:100%;min-height:150px;border:1px solid #e6ebe8;border-radius:10px;background:#fff;margin:14px 0"></iframe>` : "";
      const disclosure = hasAd ? "This link is supported by advertising. You do not need to click any advertisement to continue." : link.monetize ? "Advertising is not configured for this workspace. No ad will be shown; continue when ready." : "This link redirects to the destination shown below.";
      return res.status(200).type("html").send(`<!doctype html><html lang="en"><head>${metadata}<style>body{margin:0;background:#f6f8f7;color:#17231f;font:16px system-ui,-apple-system,sans-serif}.wrap{max-width:680px;margin:10vh auto;padding:28px}.card{background:white;border:1px solid #e0e9e4;border-radius:22px;padding:32px;box-shadow:0 16px 48px #183a2910}.brand{color:#13865d;font-weight:800;font-size:18px}h1{font-size:32px;letter-spacing:-1px;margin:28px 0 8px}.disclosure{background:#eff8f3;padding:16px;border-radius:12px;margin:22px 0}.dest{overflow-wrap:anywhere;color:#49665a}.button{display:inline-block;background:#13865d;color:white;border:0;border-radius:12px;padding:14px 22px;font-weight:700;text-decoration:none;cursor:pointer}.fine{color:#697b73;font-size:13px}@media(max-width:600px){.wrap{margin:4vh auto;padding:16px}.card{padding:23px}}</style></head><body><main class="wrap"><section class="card"><div class="brand">↗ LinkMint</div><h1>One quick step to your link</h1><p>${description}</p><div class="disclosure"><strong>${hasAd ? "Advertisement-supported redirect" : "Redirect information"}</strong><p class="dest">Destination: ${escapeHtml(new URL(link.destination).hostname)}</p><p>${disclosure}</p></div>${adFrame}${seconds ? `<p id="timer">Continue available in ${seconds} seconds.</p>` : ""}<form method="post" action="/go/${encodeURIComponent(link.code)}"><button class="button" id="continue" ${seconds ? "disabled" : ""}>Continue to destination</button></form><p class="fine">You will be sent to the destination shown above. LinkMint does not ask you to click ads.</p></section></main><script>(()=>{let n=${seconds};const b=document.getElementById('continue'),t=document.getElementById('timer');if(n&&b&&t){const id=setInterval(()=>{n--;t.textContent=n>0?'Continue available in '+n+' seconds.':'You can continue now.';if(n<=0){b.disabled=false;clearInterval(id)}},1000)}})()</script></body></html>`);
    } catch (error) {
      console.error("Short-link resolution failed", error);
      return res.status(503).type("text/plain").send("Link service is temporarily unavailable.");
    }
  });
}
