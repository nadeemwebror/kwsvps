/**
 * Media Downloader for Khaitan World School
 * Run: node scripts/download-media.mjs
 * Downloads all media from the current website into public/images/
 */

import { writeFile, mkdir } from "fs/promises";
import { existsSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const PUBLIC = join(__dirname, "..", "public");

const downloads = [
  // ── Logo ──
  { url: "https://khaitanworld.com/wp-content/uploads/2025/03/newlogo.gif", dest: "newlogo.gif" },
  { url: "https://khaitanworld.com/wp-content/uploads/2025/07/kwsimg1.png", dest: "images/logo-header.png" },
  { url: "https://khaitanworld.com/wp-content/uploads/elementor/thumbs/showcase-school-1024x1024-1-rjo2goh950xyasy239rv81jquvmdbil78r5txr0n9s.webp", dest: "images/showcase-badge.webp" },

  // ── Awards ──
  { url: "https://khaitanworld.com/wp-content/uploads/2024/11/tss.png", dest: "images/awards/times-school-survey.png" },
  { url: "https://khaitanworld.com/wp-content/uploads/2024/11/kwsaward2.png", dest: "images/awards/education-world.png" },
  { url: "https://khaitanworld.com/wp-content/uploads/2024/11/kwwsnewawrd.jpg", dest: "images/awards/life-recognition.jpg" },

  // ── About / Leadership ──
  { url: "https://khaitanworld.com/wp-content/uploads/2022/08/priyali.jpg", dest: "images/about/principal.jpg" },

  // ── Commitment / Pillar Images ──
  { url: "https://khaitanworld.com/wp-content/uploads/2022/08/acadamicup1.jpg", dest: "images/commitments/academic.jpg" },
  { url: "https://khaitanworld.com/wp-content/uploads/2022/08/cityzenup1.jpg", dest: "images/commitments/citizen.jpg" },
  { url: "https://khaitanworld.com/wp-content/uploads/2022/08/creativeup1.jpg", dest: "images/commitments/creative.jpg" },
  { url: "https://khaitanworld.com/wp-content/uploads/2022/08/emotionalup1.jpg", dest: "images/commitments/emotional.jpg" },
  { url: "https://khaitanworld.com/wp-content/uploads/2022/08/physicsup1.jpg", dest: "images/commitments/physical.jpg" },
  { url: "https://khaitanworld.com/wp-content/uploads/2022/08/technolgyup1.jpg", dest: "images/commitments/technology.jpg" },

  // ── Campus ──
  { url: "https://khaitanworld.com/wp-content/uploads/2022/07/bhoomi_poojan.jpg", dest: "images/campus/campus-aerial.jpg" },
  { url: "https://khaitanworld.com/wp-content/uploads/2022/11/kws_video_banner3_mbl.jpg", dest: "images/campus/campus-banner.jpg" },
  { url: "https://khaitanworld.com/wp-content/uploads/2025/08/kwsenroll1.jpg", dest: "images/campus/enroll-banner.jpg" },

  // ── Testimonial parent photos ──
  { url: "https://khaitanworld.com/wp-content/uploads/2024/11/kirannew.jpg", dest: "images/testimonials/kiran.jpg" },
  { url: "https://khaitanworld.com/wp-content/uploads/2024/11/narita.jpg", dest: "images/testimonials/narita.jpg" },
  { url: "https://khaitanworld.com/wp-content/uploads/2024/11/vijay.jpg", dest: "images/testimonials/vijay.jpg" },

  // ── Events / Gallery ──
  { url: "https://khaitanworld.com/wp-content/uploads/2022/10/christmas1.jpg", dest: "images/gallery/christmas.jpg" },
  { url: "https://khaitanworld.com/wp-content/uploads/2022/04/ParentWalk-in.jpg", dest: "images/gallery/parent-walk-in.jpg" },
  { url: "https://khaitanworld.com/wp-content/uploads/2022/05/orientationthumb-min.png", dest: "images/gallery/orientation.png" },
  { url: "https://khaitanworld.com/wp-content/uploads/2022/05/student-_led-_conference1-1.jpg", dest: "images/gallery/student-led-conference.jpg" },
  { url: "https://khaitanworld.com/wp-content/uploads/2022/10/inaugurationceremony6.jpg", dest: "images/gallery/inauguration.jpg" },
  { url: "https://khaitanworld.com/wp-content/uploads/2022/10/openday7.jpg", dest: "images/gallery/open-day.jpg" },
  { url: "https://khaitanworld.com/wp-content/uploads/2022/10/teacherinduction5.jpg", dest: "images/gallery/teacher-induction.jpg" },
  { url: "https://khaitanworld.com/wp-content/uploads/2022/11/infa.jpg", dest: "images/gallery/infrastructure-1.jpg" },
  { url: "https://khaitanworld.com/wp-content/uploads/2022/11/infa2.jpg", dest: "images/gallery/infrastructure-2.jpg" },
  { url: "https://khaitanworld.com/wp-content/uploads/2022/11/sports_gallery1.jpg", dest: "images/gallery/sports-1.jpg" },
  { url: "https://khaitanworld.com/wp-content/uploads/2023/09/sports_new.jpg", dest: "images/gallery/sports-2.jpg" },

  // ── Blog images ──
  { url: "https://khaitanworld.com/wp-content/uploads/2026/01/How-I-went-from-lazy-student-to-a-success.png", dest: "images/blog/lazy-to-success.png" },
  { url: "https://khaitanworld.com/wp-content/uploads/2026/01/CAN-I-SCORE-95-ABOVE-IN-10TH-BOARDS.png", dest: "images/blog/score-95-boards.png" },
  { url: "https://khaitanworld.com/wp-content/uploads/2025/12/How-much-screen-time-is-too-much-for-kids.png", dest: "images/blog/screen-time.png" },

  // ── Popup / Misc ──
  { url: "https://khaitanworld.com/wp-content/uploads/2025/07/kwspopup1.jpg", dest: "images/popup-banner.jpg" },

  // ── Hero Video (desktop) ──
  { url: "https://khaitanworld.com/wp-content/uploads/2025/08/kwsdesktopnew.mov", dest: "videos/hero-desktop.mov" },
  { url: "https://khaitanworld.com/wp-content/uploads/2025/08/kwsmobilenew.mov", dest: "videos/hero-mobile.mov" },

  // ── Favicon ──
  { url: "https://khaitanworld.com/wp-content/uploads/2023/01/cropped-favicon-1-192x192.png", dest: "images/favicon.png" },
];

async function ensureDir(filePath) {
  const dir = dirname(filePath);
  if (!existsSync(dir)) {
    await mkdir(dir, { recursive: true });
  }
}

async function download(url, dest) {
  const fullPath = join(PUBLIC, dest);
  await ensureDir(fullPath);

  try {
    const res = await fetch(url, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        "Referer": "https://khaitanworld.com/",
        "Accept": "image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8",
      },
      redirect: "follow",
    });

    if (!res.ok) {
      console.log(`  ❌ ${dest} — HTTP ${res.status}`);
      return false;
    }

    const buffer = Buffer.from(await res.arrayBuffer());
    await writeFile(fullPath, buffer);
    const sizeMB = (buffer.length / (1024 * 1024)).toFixed(2);
    const sizeKB = (buffer.length / 1024).toFixed(1);
    const sizeStr = buffer.length > 1024 * 1024 ? `${sizeMB} MB` : `${sizeKB} KB`;
    console.log(`  ✅ ${dest} (${sizeStr})`);
    return true;
  } catch (err) {
    console.log(`  ❌ ${dest} — ${err.message}`);
    return false;
  }
}

async function main() {
  console.log("\n🎓 Khaitan World School — Media Downloader");
  console.log("━".repeat(50));
  console.log(`\nDownloading ${downloads.length} files to public/...\n`);

  let success = 0;
  let failed = 0;

  for (const { url, dest } of downloads) {
    const ok = await download(url, dest);
    if (ok) success++;
    else failed++;
  }

  console.log(`\n━${"━".repeat(49)}`);
  console.log(`✨ Done! ${success} downloaded, ${failed} failed.\n`);

  if (success > 0) {
    console.log("Next step: run 'npm run dev' to see images in the website!\n");
  }
}

main();
