import { execFileSync } from "node:child_process";
import { renameSync, rmSync } from "node:fs";
import { fileURLToPath } from "node:url";
const cwd = fileURLToPath(new URL(".", import.meta.url));
const files = [
  "index.html",
  "style.css",
  "src",
  "assets",
  "cover.jpg",
  "LICENSE",
  "README.md",
  "CONTRIBUTING.md",
  "package.mjs",
  ".gitignore",
  ".nojekyll",
];
const tmp = ".muse-source.tmp.zip";
rmSync(cwd + tmp, { force: true });
const linux = process.platform === "linux";
execFileSync(
  linux ? "zip" : "tar",
  linux ? ["-qr", tmp, ...files] : ["-a", "-cf", tmp, ...files],
  { cwd, stdio: "inherit" },
);
renameSync(cwd + tmp, cwd + "Muse-source.zip");
