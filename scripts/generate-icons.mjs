import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const output = path.join(root, "android", "app", "src", "main", "res");

function iconSvg(size, withBackground = false) {
  const bg = withBackground ? '<rect width="512" height="512" fill="#101820"/>' : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 512 512">
    ${bg}
    <path d="M112 55 H400 L430 91 L395 382 L256 472 L117 382 L82 91 Z"
      fill="#1a2931" stroke="#c8f169" stroke-width="18" stroke-linejoin="round"/>
    <g transform="translate(128 92) scale(4.12 4.12)">
      <g fill="none" stroke="#f4f7f8" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">
        <path d="M10 24 L8 17 Q7 14 9 13 Q11 12 12 15 L14 7 Q15 4 17 6 L17 14 L19 5 Q20 2 22 4 L22 14 L25 7 Q27 4 28 7 L26 19 L23 25 L18 29 L11 28 Z"/>
        <path d="M52 24 L54 17 Q55 14 53 13 Q51 12 50 15 L48 7 Q47 4 45 6 L45 14 L43 5 Q42 2 40 4 L40 14 L37 7 Q35 4 34 7 L36 19 L39 25 L44 29 L51 28 Z"/>
        <path d="M10 28 L9 33 L20 36 L23 29 M52 28 L53 33 L42 36 L39 29"/>
      </g>
      <circle cx="31" cy="17" r="10.5" fill="#f4f7f8"/>
      <path d="M27 10 L31 8 L36 11 L36 16 L31 19 L26 16 Z M20.8 17 L26 16 M36 16 L41.2 17 M26 16 L24 23 M36 16 L38 23 M24 23 L31 27 L38 23" fill="none" stroke="#1a2931" stroke-width="1.5" stroke-linejoin="round"/>
      <path d="M29 34 H33 V43 H43 V47 H33 V53 H39 V57 H33 V68 H29 V57 H23 V53 H29 V47 H19 V43 H29 Z" fill="#f4f7f8"/>
    </g>
  </svg>`;
}

async function writePng(svg, file, size) {
  await fs.mkdir(path.dirname(file), { recursive: true });
  await sharp(Buffer.from(svg)).resize(size, size).png().toFile(file);
}

const legacySvg = iconSvg(512, true);
for (const [density, size] of Object.entries({
  mdpi: 48, hdpi: 72, xhdpi: 96, xxhdpi: 144, xxxhdpi: 192
})) {
  const dir = path.join(output, `mipmap-${density}`);
  await writePng(legacySvg, path.join(dir, "ic_launcher.png"), size);
  await writePng(legacySvg, path.join(dir, "ic_launcher_round.png"), size);
}

const foregroundSvg = iconSvg(432, false);
await writePng(foregroundSvg, path.join(output, "drawable", "ic_launcher_foreground.png"), 432);

const adaptive = `<?xml version="1.0" encoding="utf-8"?>
<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">
    <background android:drawable="@color/ic_launcher_background"/>
    <foreground android:drawable="@drawable/ic_launcher_foreground"/>
</adaptive-icon>
`;
const values = `<?xml version="1.0" encoding="utf-8"?>
<resources>
    <color name="ic_launcher_background">#101820</color>
</resources>
`;
// Use the generated PNG launcher assets directly. This avoids Android falling
// back to the generic Capacitor/Android robot when an adaptive layer is not resolved.
const anydpi = path.join(output, "mipmap-anydpi-v26");
await fs.rm(anydpi, { recursive: true, force: true });

const manifestPath = path.join(root, "android", "app", "src", "main", "AndroidManifest.xml");
let manifest = await fs.readFile(manifestPath, "utf8");
manifest = manifest.replace(/android:icon="[^"]+"/, 'android:icon="@mipmap/ic_launcher"');
manifest = manifest.replace(/android:roundIcon="[^"]+"/, 'android:roundIcon="@mipmap/ic_launcher_round"');
await fs.writeFile(manifestPath, manifest);
await fs.mkdir(path.join(output, "values"), { recursive: true });
await fs.writeFile(path.join(output, "values", "ic_launcher_background.xml"), values);

console.log("Custom Slovak Football Manager launcher icons generated.");
