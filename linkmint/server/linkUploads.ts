import type { Express, Request, Response } from "express";
import { randomUUID } from "node:crypto";
import { sdk } from "./_core/sdk";
import { storagePutPublic } from "./storage";
import { getLinkById, updateLink } from "./db";

const MAX_BYTES = 5 * 1024 * 1024;
const signatures: Record<string, (b: Buffer) => boolean> = {
  "image/jpeg": b => b.length > 3 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff,
  "image/png": b => b.length > 8 && b.subarray(0, 8).equals(Buffer.from([137,80,78,71,13,10,26,10])),
  "image/webp": b => b.length > 12 && b.toString("ascii", 0, 4) === "RIFF" && b.toString("ascii", 8, 12) === "WEBP",
};

export function registerLinkUploadRoute(app: Express) {
  app.post("/api/link-image", async (req: Request, res: Response) => {
    try {
      const user = await sdk.authenticateRequest(req);
      if (!user) return res.status(401).json({ error: "Sign in to upload a preview image." });
      const linkId = Number(req.body?.linkId);
      const mime = String(req.body?.mimeType || "").toLowerCase();
      const data = String(req.body?.data || "");
      if (!Number.isInteger(linkId) || !signatures[mime] || !/^[A-Za-z0-9+/]+={0,2}$/.test(data)) return res.status(400).json({ error: "Invalid image upload." });
      if (data.length > Math.ceil(MAX_BYTES * 4 / 3) + 8) return res.status(413).json({ error: "Images must be 5 MB or smaller." });
      const bytes = Buffer.from(data, "base64");
      if (!bytes.length || bytes.length > MAX_BYTES || !signatures[mime](bytes)) return res.status(400).json({ error: "Upload must be a valid JPEG, PNG, or WEBP image under 5 MB." });
      const link = await getLinkById(linkId, user.id);
      if (!link) return res.status(404).json({ error: "Link not found." });
      const ext = mime === "image/jpeg" ? "jpg" : mime.slice(6);
      const asset = await storagePutPublic(`link-previews/${link.id}/${randomUUID()}.${ext}`, bytes, mime);
      const updated = await updateLink(link.id, user.id, { imageUrl: asset.url });
      return res.json({ imageUrl: asset.url, link: updated });
    } catch (error) {
      console.error("Preview image upload failed", error);
      return res.status(500).json({ error: "Image upload failed. Check storage availability and try again." });
    }
  });
}
