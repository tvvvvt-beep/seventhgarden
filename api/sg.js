// KASSIS.「signifiant」 葉書購入者向けゲート（tasks#2 C7469032401 / C7469066583）
// POST /api/sg {code} → 検証。GET /api/sg?code=XXXX → 音声配信（権利確認完了まで assets/signifiant.mp3 不在 = 503）。
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));

function loadCodes() {
  try {
    return JSON.parse(fs.readFileSync(path.join(here, "sg-codes.json"), "utf8"));
  } catch {
    return [];
  }
}

const norm = (c) => String(c || "").trim().toUpperCase();

export default async function handler(req, res) {
  const codes = loadCodes();
  let code = null;
  if (req.method === "POST") {
    let raw = "";
    for await (const chunk of req) raw += chunk;
    try {
      code = norm(JSON.parse(raw || "{}").code);
    } catch {
      code = null;
    }
  } else if (req.method === "GET") {
    code = norm(req.query.code || "");
  }
  if (!code || !codes.includes(code)) {
    res.status(403).json({ ok: false, error: "invalid code" });
    return;
  }
  const fmt = String(req.query.fmt || "mp3").toLowerCase() === "wav" ? "wav" : "mp3";
  const AUDIO = path.join(here, "assets", `signifiant.${fmt}`);
  if (!fs.existsSync(AUDIO)) {
    res.status(503).json({ ok: false, error: "音源はまだ公開されていません（権利確認待ち）" });
    return;
  }
  const data = fs.readFileSync(AUDIO);
  res.setHeader("Content-Type", fmt === "wav" ? "audio/wav" : "audio/mpeg");
  res.setHeader("Content-Disposition", `attachment; filename="KASSIS-signifiant.${fmt}"`);
  res.send(data);
}
