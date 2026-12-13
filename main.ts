// SALTWARDEN — Tide-Shove Tactics: entrypoint.
// Copies the self-contained game + screenshots into the output dir
// (MAKEFUN_OUTPUT_DIR when graded, else ./out) and writes a manifest
// describing the entry. No network, no dependencies. The repo is
// read-only in the grader, so never write beside this file there, and
// write fresh files (0644) instead of copying read-only modes across.
import { chmodSync, existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const root = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR || join(root, "out");
mkdirSync(out, { recursive: true, mode: 0o755 });

function emit(from: string, to: string) {
  writeFileSync(to, readFileSync(from));
  chmodSync(to, 0o644);
}
emit(join(root, "game", "index.html"), join(out, "index.html"));
mkdirSync(join(out, "game"), { recursive: true, mode: 0o755 });
chmodSync(join(out, "game"), 0o755);
emit(join(root, "game", "index.html"), join(out, "game", "index.html"));
const shotsIn = join(root, "screenshots");
if (existsSync(shotsIn)) {
  const shotsOut = join(out, "screenshots");
  mkdirSync(shotsOut, { recursive: true, mode: 0o755 });
  chmodSync(shotsOut, 0o755);
  for (const name of readdirSync(shotsIn)) emit(join(shotsIn, name), join(shotsOut, name));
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
chmodSync(join(out, "manifest.json"), 0o644);
writeFileSync(join(out, "dossier.json"), buildDossier(out, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
}));
chmodSync(join(out, "dossier.json"), 0o644);
console.log("SALTWARDEN ready:", join(out, "game", "index.html"), "+ dossier.json");
console.log(JSON.stringify(manifest, null, 2));
