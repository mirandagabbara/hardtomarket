// Pings Bing, Yandex and other IndexNow engines with URLs from the live sitemap.
// Usage: node scripts-indexnow.mjs              -> URLs whose lastmod is today or later (UTC)
//        node scripts-indexnow.mjs --since 2026-11-18
//        node scripts-indexnow.mjs --all
// Runs automatically after `npm run deploy`.
import fs from "node:fs";

const host = "hardtomarket.com";
const key =
  (fs.existsSync(".indexnow-key") && fs.readFileSync(".indexnow-key", "utf8").trim()) ||
  fs.readdirSync("public").find((f) => /^[a-f0-9]{32}\.txt$/.test(f))?.replace(".txt", "");
if (!key) throw new Error("No IndexNow key found");

const args = process.argv.slice(2);
const all = args.includes("--all");
const since = args.includes("--since") ? args[args.indexOf("--since") + 1] : new Date().toISOString().slice(0, 10);

const xml = await (await fetch(`https://${host}/sitemap.xml`, { cache: "no-store" })).text();
const entries = [...xml.matchAll(/<url>\s*<loc>(.*?)<\/loc>\s*(?:<lastmod>(.*?)<\/lastmod>)?/g)].map((m) => ({ loc: m[1], lastmod: m[2] ?? "" }));
const urlList = entries.filter((e) => all || e.lastmod.slice(0, 10) >= since).map((e) => e.loc);
if (!urlList.length) {
  console.log("IndexNow: nothing changed since", since);
  process.exit(0);
}
const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host, key, keyLocation: `https://${host}/${key}.txt`, urlList }),
});
console.log("IndexNow", res.status, urlList.length, "urls", all ? "(all)" : `(changed since ${since})`);
