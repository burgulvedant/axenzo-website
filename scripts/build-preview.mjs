// Builds the static review copy (PREVIEW_EXPORT=1, see next.config.ts).
// robots.ts and sitemap.ts are route handlers that static export won't emit
// here, and the review copy doesn't need them, so they are set aside for the
// build and always put back afterwards.
import { renameSync, existsSync } from "node:fs";
import { execSync } from "node:child_process";

const aside = ["src/app/robots.ts", "src/app/sitemap.ts"];
for (const f of aside) if (existsSync(f)) renameSync(f, f + ".preview-off");
try {
  execSync("npx next build", { stdio: "inherit", env: { ...process.env, PREVIEW_EXPORT: "1" } });
} finally {
  for (const f of aside) if (existsSync(f + ".preview-off")) renameSync(f + ".preview-off", f);
}
execSync("node scripts/preview-export.mjs", { stdio: "inherit" });
