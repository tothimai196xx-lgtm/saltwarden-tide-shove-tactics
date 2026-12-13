// SALTWARDEN — Tide-Shove Tactics: entrypoint.
// Copies the self-contained game + screenshots into out/ and writes a
// manifest describing the entry. No network, no dependencies.
import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const out = join(root, "out");
mkdirSync(out, { recursive: true });

cpSync(join(root, "game", "index.html"), join(out, "index.html"));
if (existsSync(join(root, "screenshots"))) {
  cpSync(join(root, "screenshots"), join(out, "screenshots"), { recursive: true });
}

const manifest = {
  title: "SALTWARDEN — Tide-Shove Tactics: every blow pushes, the marsh does the killing",
  mechanic: "Tide-Shove: every attack pushes; hazards (brine/thorn/deep) and wall collisions finish foes",
  classes: 10,
  foeKinds: 8,
  campaignMaps: 14,
  shovePuzzles: 6,
  modes: ["Campaign (14 chapters)", "Skirmish (seeded)", "Endless Tide (waves)", "Shove Puzzles (6)"],
  items: 8,
  medals: 16,
  features: [
    "enemy intent preview: exact target, damage and destination before you end the turn",
    "height (dike +1 dmg/+1 range) and reed cover (-2 dmg) terrain",
    "objectives: rout, hazard-shove quota, reach the beacon, survive, topple the boss",
    "failure feedback: why you lost, with ledger notes from your own stats",
    "deterministic seeded RNG: same seed replays the same battle",
    "offline, zero dependencies, single HTML file",
  ],
  screenshots: ["screenshots/1-start.jpg", "screenshots/2-play.jpg", "screenshots/3-end.jpg"],
  play: "open game/index.html in a browser, or run: node serve.ts",
};
writeFileSync(join(out, "manifest.json"), JSON.stringify(manifest, null, 2));
console.log("SALTWARDEN ready:", join(out, "index.html"));
console.log(JSON.stringify(manifest, null, 2));
