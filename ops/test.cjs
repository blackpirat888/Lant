#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.resolve(__dirname, "..");
const BASE = "https://blackpirat888.github.io/Lant";
const LANGS = [
  { code: "en", htmlLang: "en", hreflang: "en", prefix: "" },
  { code: "ru", htmlLang: "ru", hreflang: "ru", prefix: "ru/" },
  { code: "de", htmlLang: "de", hreflang: "de", prefix: "de/" },
  { code: "es", htmlLang: "es", hreflang: "es", prefix: "es/" },
  { code: "zh", htmlLang: "zh-Hans", hreflang: "zh-Hans", prefix: "zh/" },
  { code: "ja", htmlLang: "ja", hreflang: "ja", prefix: "ja/" },
  { code: "ko", htmlLang: "ko", hreflang: "ko", prefix: "ko/" },
];

let passed = 0;
let failed = 0;

function check(label, cond, detail) {
  if (cond) {
    passed++;
  } else {
    failed++;
    console.error("FAIL:", label, detail || "");
  }
}

function validatePage(relFile, expectedLang, expectedCanonical, expectHreflangCount) {
  const full = path.join(ROOT, relFile);
  check(`${relFile} exists`, fs.existsSync(full));
  if (!fs.existsSync(full)) return;
  const src = fs.readFileSync(full, "utf8");

  check(`${relFile} DOCTYPE`, src.trimStart().startsWith("<!DOCTYPE html>"));
  check(`${relFile} lang="${expectedLang}"`, src.includes(`<html lang="${expectedLang}">`));
  check(`${relFile} self-referencing canonical`, src.includes(`<link rel="canonical" href="${expectedCanonical}">`));
  check(`${relFile} zero hardcoded project counts`, !/All\s+\d+\s+Colibri|Все\s+проекты\s*·\s*\d+|Все\s+\d+\s+проект/i.test(src));

  const hreflangMatches = src.match(/rel="alternate"\s+hreflang="/g) || [];
  check(`${relFile} hreflang == ${expectHreflangCount}`, hreflangMatches.length === expectHreflangCount, `got ${hreflangMatches.length}`);

  const ldRegex = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g;
  let m;
  let ldCount = 0;
  while ((m = ldRegex.exec(src)) !== null) {
    ldCount++;
    try {
      JSON.parse(m[1]);
      check(`${relFile} JSON-LD #${ldCount} valid`, true);
    } catch (e) {
      check(`${relFile} JSON-LD #${ldCount} valid`, false, e.message);
    }
  }
  if (expectHreflangCount > 0) {
    check(`${relFile} has JSON-LD`, ldCount >= 1);
  }

  const jsRegex = /<script>([\s\S]*?)<\/script>/g;
  let jm;
  let jsIdx = 0;
  while ((jm = jsRegex.exec(src)) !== null) {
    jsIdx++;
    try {
      new vm.Script(jm[1], { filename: `${relFile}#script${jsIdx}` });
      check(`${relFile} inline JS #${jsIdx} compiles`, true);
    } catch (e) {
      check(`${relFile} inline JS #${jsIdx} compiles`, false, e.message);
    }
  }

  const hrefRegex = /href="([^"]+)"/g;
  let hm;
  while ((hm = hrefRegex.exec(src)) !== null) {
    const raw = hm[1];
    if (
      raw.startsWith("http://") ||
      raw.startsWith("https://") ||
      raw.startsWith("mailto:") ||
      raw.startsWith("data:") ||
      raw.startsWith("#")
    ) {
      continue;
    }
    const cleanRel = raw.split("#")[0].split("?")[0];
    if (!cleanRel) continue;
    const target = path.resolve(path.dirname(full), cleanRel);
    const exists = fs.existsSync(target) || fs.existsSync(path.join(target, "index.html"));
    check(`${relFile} link resolves: ${raw}`, exists, target);
  }
}

for (const l of LANGS) {
  validatePage(`${l.prefix}index.html`, l.htmlLang, `${BASE}/${l.prefix}`, 8);
  validatePage(`${l.prefix}manual-renewal-reminders/index.html`, l.htmlLang, `${BASE}/${l.prefix}manual-renewal-reminders/`, 8);
}

validatePage("get/index.html", "en", `${BASE}/get/`, 0);

// Verify critical legal & Google Play / UTM invariants
const enRoot = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
check("EN root has #privacy 13-section policy", enRoot.includes('id="privacy"') && enRoot.includes("13. Changes and contact"));
check("EN root has #terms 12-section terms", enRoot.includes('id="terms"') && enRoot.includes("12. Governing law and disputes"));
check("EN root preserves live Google Play URL", enRoot.includes("https://play.google.com/store/apps/details?id=app.lant.finance"));
check("EN root preserves utm_campaign referrer forwarding", enRoot.includes("utm_campaign="));

const ruRoot = fs.readFileSync(path.join(ROOT, "ru/index.html"), "utf8");
check("RU /ru/ has full 13-section RU privacy", ruRoot.includes("13. Изменения и контакт"));
check("RU /ru/ has full 12-section RU terms", ruRoot.includes("12. Применимое право и споры"));

const readme = fs.readFileSync(path.join(ROOT, "README.md"), "utf8");
check("README first badge is OFFICIAL_SITE-LANT_ORGANIZER", readme.indexOf("OFFICIAL_SITE-LANT_ORGANIZER") < readme.indexOf("GOOGLE_PLAY-LIVE"));
check("README preserves ./assets/og-cover.png", readme.includes("./assets/og-cover.png"));
check("assets/og-cover.png exists", fs.existsSync(path.join(ROOT, "assets/og-cover.png")));

const sitemap = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
check("sitemap has 15 URLs", (sitemap.match(/<loc>/g) || []).length === 15);
check("sitemap has zh-Hans hreflang", sitemap.includes('hreflang="zh-Hans"'));

console.log(`Lant 7-Language SEO Audit: ${passed} passed, ${failed} failed.`);
if (failed > 0) process.exit(1);
