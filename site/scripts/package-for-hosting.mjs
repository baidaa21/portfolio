// Builds two upload-ready zips in ../deploy (run with `npm run package`):
//   ubair-portfolio-source.zip   source code for Hostinger "Node.js Apps", which installs and builds on its side
//   ubair-portfolio-cpanel.zip   prebuilt standalone server (server.js) for cPanel "Setup Node.js App"
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const outDir = path.resolve(root, "..", "deploy");
const npm = process.platform === "win32" ? "npm.cmd" : "npm";

// Windows 10+ ships bsdtar, which can write zip files (-a picks the format from the extension).
// Call it by full path: Git's GNU tar is often first on PATH and cannot write zips.
const systemTar = path.join(process.env.SystemRoot ?? "C:\\Windows", "System32", "tar.exe");
const tar = process.platform === "win32" && existsSync(systemTar) ? systemTar : "tar";
const zipFolder = (folder, zipName) => {
  rmSync(path.join(outDir, zipName), { force: true });
  execFileSync(tar, ["-a", "-c", "-f", zipName, "-C", folder, "."], { cwd: outDir, stdio: "inherit" });
  console.log(`Ready: ${path.join(outDir, zipName)}`);
};
const dropSecrets = (dir) => {
  for (const f of readdirSync(dir)) if (f.startsWith(".env") && f !== ".env.example") rmSync(path.join(dir, f));
  rmSync(path.join(dir, "data"), { recursive: true, force: true });
};

mkdirSync(outDir, { recursive: true });

// 1. Source zip: everything needed to `npm install && npm run build`, nothing private or generated.
const src = path.join(outDir, "source");
rmSync(src, { recursive: true, force: true });
const skip = new Set(["node_modules", ".next", "data", "tsconfig.tsbuildinfo"]);
cpSync(root, src, {
  recursive: true,
  filter: (from) => {
    const rel = path.relative(root, from);
    const top = rel.split(path.sep)[0];
    return !skip.has(top) && !(top.startsWith(".env") && top !== ".env.example");
  },
});
zipFolder("source", "ubair-portfolio-source.zip");

// 2. Standalone build for cPanel.
execFileSync(npm, ["run", "build"], { cwd: root, stdio: "inherit", env: { ...process.env, STANDALONE: "1" }, shell: process.platform === "win32" });
const standalone = path.join(root, ".next", "standalone");
const app = path.join(outDir, "cpanel");
rmSync(app, { recursive: true, force: true });
// dereference: copy real files instead of Windows junctions, so the folder works on Linux
cpSync(standalone, app, { recursive: true, dereference: true });
cpSync(path.join(root, ".next", "static"), path.join(app, ".next", "static"), { recursive: true });
cpSync(path.join(root, "public"), path.join(app, "public"), { recursive: true });
dropSecrets(app);
writeFileSync(
  path.join(app, "README.txt"),
  [
    "Ubair Javed portfolio - prebuilt Node.js app for cPanel",
    "",
    "Application startup file:  server.js",
    "Node.js version:           20 or newer",
    "Environment variables (add them in Setup Node.js App, not in a file):",
    "  ADMIN_PASSWORD        your admin dashboard password",
    "  ADMIN_SESSION_SECRET  long random text (40+ characters)",
    "  INQUIRIES_DIR         a folder outside this app, e.g. /home/USERNAME/portfolio-inquiries",
    "  NODE_ENV              production",
    "",
  ].join("\n")
);
zipFolder("cpanel", "ubair-portfolio-cpanel.zip");

// Leave .next as a normal build so `npm run dev` / `npm start` keep working locally.
execFileSync(npm, ["run", "build"], { cwd: root, stdio: "ignore", shell: process.platform === "win32" });
