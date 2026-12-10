import sharp from "sharp";

const width = 1280;
const height = 640;

const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <defs>
    <pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse">
      <path d="M 32 0 L 0 0 0 32" fill="none" stroke="#25252b" stroke-width="1"/>
    </pattern>
    <linearGradient id="glow" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#ff6b4a" stop-opacity="0.22"/>
      <stop offset="1" stop-color="#ff6b4a" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <rect width="${width}" height="${height}" fill="#0b0b0d"/>
  <rect width="${width}" height="${height}" fill="url(#grid)" opacity="0.55"/>
  <circle cx="1080" cy="120" r="310" fill="url(#glow)"/>
  <g transform="translate(980 170)">
    <path d="M85 0 L170 44 L170 132 L85 176 L0 132 L0 44 Z" fill="none" stroke="#ff6b4a" stroke-width="3"/>
    <path d="M42 122 L128 122 L142 146 L28 146 Z" fill="#ff6b4a"/>
    <rect x="76" y="86" width="18" height="36" fill="#ff6b4a"/>
    <path d="M85 18 L94 40 L118 44 L100 60 L105 84 L85 72 L65 84 L70 60 L52 44 L76 40 Z" fill="#ff6b4a" opacity="0.92"/>
    <path d="M152 52 L162 36 M160 84 L178 80 M146 112 L160 124" stroke="#ff6b4a" stroke-width="3" stroke-linecap="round" opacity="0.8"/>
  </g>
  <text x="84" y="118" fill="#ff6b4a" font-family="Consolas, ui-monospace, monospace" font-size="22" letter-spacing="6">AI FORGE / 2026</text>
  <text x="80" y="260" fill="#f4f4f0" font-family="Segoe UI, Arial, sans-serif" font-size="92" font-weight="800" letter-spacing="-4">AI FORGE</text>
  <text x="84" y="332" fill="#f4f4f0" font-family="Segoe UI, Arial, sans-serif" font-size="40" font-weight="500">Forge the engineer who ships.</text>
  <text x="84" y="396" fill="#a6a6ad" font-family="Segoe UI, Arial, sans-serif" font-size="25">Offline-first AI-engineering academy · 7 tracks · 120 lessons</text>
  <rect x="84" y="448" width="292" height="2" fill="#ff6b4a"/>
  <text x="84" y="512" fill="#d6d6d2" font-family="Consolas, ui-monospace, monospace" font-size="20">Next.js · TypeScript · Capacitor · Android</text>
  <text x="84" y="556" fill="#7e7e86" font-family="Consolas, ui-monospace, monospace" font-size="18">github.com/WinterWizad/ai-forge</text>
</svg>`;

await sharp(Buffer.from(svg))
  .png()
  .toFile("docs/social-preview.png");

console.log("wrote docs/social-preview.png");
