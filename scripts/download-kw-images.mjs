/**
 * Downloads curated Unsplash images via direct CDN URLs (no API key required).
 * Usage: node scripts/download-kw-images.mjs
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");
const PUBLIC = path.join(ROOT, "public");

function unsplash(photoId, w = 900) {
  return `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=${w}&q=80`;
}

/** Two photo IDs per product slug */
const PRODUCT_PHOTOS = {
  "portable-ssd-drive": ["photo-1597872200969-2b65d56bd16b", "photo-1628556270448-4d4e4148e1b1"],
  "usb-c-multiport-hub": ["photo-1625948515291-69613efd103f", "photo-1614624532983-4ce03382d20a"],
  "enameled-dutch-oven": ["photo-1585515320310-259814833e62", "photo-1556910103-1c02745aae4d"],
  "immersion-blender-pro": ["photo-1574269909862-7e1d70bb8078", "photo-1556911220-bff31c812dba"],
  "bamboo-bath-mat": ["photo-1584622650111-993a426fbf0a", "photo-1620626011761-996317b8d101"],
  "coding-adventure-board": ["photo-1587654780291-39c9404d746b", "photo-1515488042361-ee00e0ddd4e4"],
  "night-sky-projector": ["photo-1534796636912-3b95b3ab5986", "photo-1419242902214-272b3f66ee7a"],
  "interactive-puzzle-feeder": ["photo-1583337130417-3346a1be7dee", "photo-1548199973-03cce0bbc87b"],
  "jade-facial-roller-set": ["photo-1570172619644-dfd903668afd", "photo-1596755389378-c31d21fd1273"],
  "adjustable-dumbbell-pair": ["photo-1517836357463-d25dfeac3438", "photo-1576678927484-cc907957088c"],
  "dual-monitor-arm": ["photo-1497366216548-37526070297c", "photo-1593640408182-31c70c8268f1"],
  "modular-desk-organizer": ["photo-1586281380349-632531db7ed4", "photo-1518455027359-f3f8164ba6bd"],
  "structured-canvas-tote": ["photo-1590874103328-eac38a683ce7", "photo-1548036328-c9fa89d128fa"],
  "crossbody-day-bag": ["photo-1548036328-c9fa89d128fa", "photo-1566150905458-1bf1fc113f0d"],
  "silicone-baby-feeding-set": ["photo-1515488042361-ee00e0ddd4e4", "photo-1503454537195-1dcabb73ffb9"],
  "magnetic-building-tiles": ["photo-1566576912321-d58ddd7a6088", "photo-1587654780291-39c9404d746b"],
  "contoured-sleep-mask-set": ["photo-1541781774459-bb2af2f05b55", "photo-1522771739844-6a9f6d5f14af"],
  "acupressure-mat": ["photo-1544367567-0f2fcb009e0b", "photo-1571019614242-c5c5dee9f50b"],
  "collapsible-camping-lantern": ["photo-1504851149312-7a075b496cc7", "photo-1478131143081-80f7f84ca84d"],
  "compression-packing-cubes": ["photo-1553062407-98eeb64c6a62", "photo-1436491865332-7a61a109cab0"],
  "underbed-storage-bins": ["photo-1558618666-fcd25c85cd64", "photo-1618220179428-22790b461013"],
  "smart-led-bulb-kit": ["photo-1565814329452-e1efa11c5b89", "photo-1513506003901-1e6a229e2d15"],
  "arc-floor-lamp": ["photo-1507473885765-e6ed057f782c", "photo-1540932239986-30128078f3c5"],
};

const CATEGORY_PHOTOS = {
  electronics: "photo-1518770660439-4636190af475",
  "home-kitchen": "photo-1556911220-bff31c812dba",
  bathroom: "photo-1584622650111-993a426fbf0a",
  "educational-toys": "photo-1587654780291-39c9404d746b",
  "pet-supplies": "photo-1583337130417-3346a1be7dee",
  beauty: "photo-1596755389378-c31d21fd1273",
  "sports-outdoors": "photo-1517836357463-d25dfeac3438",
  "office-supplies": "photo-1497366216548-37526070297c",
  "fashion-accessories": "photo-1590874103328-eac38a683ce7",
  "baby-products": "photo-1515488042361-ee00e0ddd4e4",
  "toys-games": "photo-1566576912321-d58ddd7a6088",
  "health-wellness": "photo-1544367567-0f2fcb009e0b",
  outdoor: "photo-1504851149312-7a075b496cc7",
  travel: "photo-1488646953014-85cb44e25828",
  storage: "photo-1558618666-fcd25c85cd64",
  lighting: "photo-1507473885765-e6ed057f782c",
};

const BANNER_PHOTOS = {
  "hero/hero-1.jpg": "photo-1441986300917-64674bd600d8",
  "banners/featured.jpg": "photo-1555041469-a586c61ea9bc",
  "banners/about.jpg": "photo-1493663284031-b7e3aefcae8e",
};

async function download(url, dest) {
  const res = await fetch(url, {
    headers: { "User-Agent": "KWVenturesLLC/1.0 (image-setup)" },
  });
  if (!res.ok) throw new Error(`Failed ${res.status} for ${url}`);
  const buf = Buffer.from(await res.arrayBuffer());
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, buf);
  console.log("✓", path.relative(ROOT, dest));
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function main() {
  for (const [slug, ids] of Object.entries(PRODUCT_PHOTOS)) {
    for (let i = 0; i < ids.length; i++) {
      const dest = path.join(PUBLIC, "products", `${slug}-${i + 1}.jpg`);
      if (fs.existsSync(dest) && fs.statSync(dest).size > 5000) {
        console.log("skip", path.relative(ROOT, dest));
        continue;
      }
      try {
        await download(unsplash(ids[i]), dest);
      } catch (e) {
        console.error("fail", slug, i + 1, e.message);
      }
      await sleep(200);
    }
  }

  for (const [slug, id] of Object.entries(CATEGORY_PHOTOS)) {
    const dest = path.join(PUBLIC, "categories", `${slug}.jpg`);
    if (fs.existsSync(dest) && fs.statSync(dest).size > 5000) {
      console.log("skip", path.relative(ROOT, dest));
      continue;
    }
    try {
      await download(unsplash(id, 1000), dest);
    } catch (e) {
      console.error("fail category", slug, e.message);
    }
    await sleep(200);
  }

  for (const [rel, id] of Object.entries(BANNER_PHOTOS)) {
    const dest = path.join(PUBLIC, rel);
    try {
      await download(unsplash(id, 1400), dest);
    } catch (e) {
      console.error("fail banner", rel, e.message);
    }
    await sleep(200);
  }

  console.log("Done.");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
