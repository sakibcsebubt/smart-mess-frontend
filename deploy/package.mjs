// Packs the finished build (npm run build) into web.zip for the IIS server. Run it on Windows, because the build contains native files.
import { execFileSync } from "node:child_process";
import { cpSync, rmSync } from "node:fs";

const out = ".next/standalone";
cpSync(".next/static", `${out}/.next/static`, { recursive: true });
cpSync("public", `${out}/public`, { recursive: true });
for (const file of ["web.config", "start-iis.js"]) cpSync(`deploy/${file}`, `${out}/${file}`);
rmSync("web.zip", { force: true });
// The tar of Windows writes zip files and, unlike Compress-Archive, includes everything.
execFileSync(`${process.env.SystemRoot}\\System32\\tar.exe`, ["-a", "-c", "-f", "../../web.zip", "."], { cwd: out, stdio: "inherit" });
