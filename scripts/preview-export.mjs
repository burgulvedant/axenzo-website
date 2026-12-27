// Turns the static export in out/ into a self-contained folder (preview/)
// that works from any sub-path: relative asset paths, .html links, and a
// <base> tag on nested pages. Used only for the private review copy.
import { cpSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync, renameSync, existsSync } from "node:fs";
import { join, relative, sep } from "node:path";

const src = "out";
const dest = "preview";
rmSync(dest, { recursive: true, force: true });
cpSync(src, dest, { recursive: true });
renameSync(join(dest, "_next"), join(dest, "next-assets"));
for (const junk of ["404.html", "_not-found.html", "index.txt", "__next.__PAGE__.txt"]) {
  rmSync(join(dest, junk), { force: true });
}

const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });

const intercept =
  '<script>addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a[href]");if(!a)return;var h=a.getAttribute("href");if(!h||/^(#|https?:|mailto:|tel:)/.test(h))return;e.stopImmediatePropagation()},true)</script>';

const pageLink = (path) => {
  // "/" -> index.html, "/about" -> about.html, "/about#x" -> about.html#x
  const [p, hash = ""] = path.split("#");
  const file = p === "/" || p === "" ? "index.html" : p.replace(/^\//, "") + ".html";
  return file + (hash ? "#" + hash : "");
};

for (const file of walk(dest)) {
  if (file.endsWith(".txt")) { rmSync(file); continue; }
  if (!/\.(html|js|css)$/.test(file)) continue;
  let s = readFileSync(file, "utf8");
  if (file.endsWith(".css")) {
    s = s.replaceAll("/_next/static/media/", "../media/");
  } else {
    s = s.replaceAll("/_next/", "./next-assets/").replaceAll("/media/axenzo-", "./media/axenzo-");
  }
  if (file.endsWith(".html")) {
    s = s.replace(/href="(\/[^"]*)"/g, (m, path) =>
      /^\/(next-assets|favicon|icon|apple-icon|media|opengraph|twitter|robots|sitemap)/.test(path) ? `href=".${path}"` : `href="${pageLink(path)}"`,
    );
    s = s.replace(/content="(https?:\/\/[^"]*)"/g, (m) => m); // leave absolute meta alone
    const depth = relative(dest, file).split(sep).length - 1;
    const head = (depth ? `<base href="${"../".repeat(depth)}">` : "") + intercept;
    s = s.replace("<head>", "<head>" + head);
  }
  writeFileSync(file, s);
}
// Route folders only held RSC payloads; drop the ones left empty.
const prune = (dir) => {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) {
      prune(p);
      if (readdirSync(p).length === 0) rmSync(p, { recursive: true });
    }
  }
};
prune(dest);
console.log("preview ready:", walk(dest).length, "files");
