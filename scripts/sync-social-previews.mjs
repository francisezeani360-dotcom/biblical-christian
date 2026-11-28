import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const articleDir = path.join(root, "articles");
const socialDir = path.join(root, "assets", "social");
const site = "https://biblical-christian.onrender.com";
const excluded = new Set([
  "authority-of-scripture-bible-final-authority",
  "can-miracles-really-happen",
  "tongues-scripture-cessation-sign-gifts"
]);
const aliases = new Map([
  ["what-is-biblical-repentance-social-preview-compressed", "what-is-repentance"]
]);
const imageExtensions = new Set([".jpg", ".jpeg", ".png", ".webp"]);
const imageMetaPattern = /<meta\b(?=[^>]*(?:property|name)=["'](?:og:image(?::(?:secure_url|type|width|height|alt))?|twitter:image|twitter:card)["'])[^>]*>/gim;

// First remove stale preview declarations from every article except the three
// previews the site owner is deliberately keeping unchanged.
for (const fileName of fs.readdirSync(articleDir)) {
  if (!fileName.endsWith(".html")) continue;
  const slug = fileName.slice(0, -5);
  if (excluded.has(slug)) continue;
  const filePath = path.join(articleDir, fileName);
  const original = fs.readFileSync(filePath, "utf8");
  const cleaned = original.replace(imageMetaPattern, "");
  if (cleaned !== original) fs.writeFileSync(filePath, cleaned);
}

// Then add metadata only for images that actually exist in assets/social.
const images = fs.readdirSync(socialDir)
  .filter(name => imageExtensions.has(path.extname(name).toLowerCase()));
let updated = 0;

for (const imageName of images) {
  const stem = path.basename(imageName, path.extname(imageName));
  const slug = aliases.get(stem) || stem;
  if (excluded.has(slug)) continue;
  const articlePath = path.join(articleDir, slug + ".html");
  if (!fs.existsSync(articlePath)) continue;

  let html = fs.readFileSync(articlePath, "utf8");
  const title = (html.match(/<title>([\s\S]*?)<\/title>/i)?.[1] || "Biblical Christian")
    .replace(/&amp;/g, "&").trim();
  const imageUrl = site + "/assets/social/" + encodeURIComponent(imageName);
  const extension = path.extname(imageName).toLowerCase();
  const mime = ({".jpg":"image/jpeg",".jpeg":"image/jpeg",".png":"image/png",".webp":"image/webp"})[extension];
  const escapedTitle = title.replace(/&/g, "&amp;").replace(/"/g, "&quot;");
  const block = [
    '<meta property="og:image" content="' + imageUrl + '">',
    '<meta property="og:image:secure_url" content="' + imageUrl + '">',
    '<meta property="og:image:type" content="' + mime + '">',
    '<meta property="og:image:width" content="1200">',
    '<meta property="og:image:height" content="630">',
    '<meta property="og:image:alt" content="' + escapedTitle + ' — Biblical Christian">',
    '<meta name="twitter:card" content="summary_large_image">',
    '<meta name="twitter:image" content="' + imageUrl + '">'
  ].join("\n");

  html = html.replace(imageMetaPattern, "");
  const anchor = html.match(/^.*<meta property=["']og:type["'][^>]*>.*$/im);
  if (anchor) {
    html = html.replace(anchor[0], block + "\n" + anchor[0]);
  } else {
    html = html.replace("</head>", block + "\n</head>");
  }
  fs.writeFileSync(articlePath, html);
  updated++;
  console.log("Updated " + slug + " using " + imageName);
}
console.log("Social preview sync complete. Updated " + updated + " article(s).");
