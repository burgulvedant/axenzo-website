// Launch guard: refuses a launch build while the site still holds sample
// testimonials, [gap] markers or [confirm] markers. Run: npm run build:launch
import { readFileSync, readdirSync, statSync } from "node:fs"
import { join } from "node:path"

const problems = []
if (/placeholder:\s*true/.test(readFileSync("src/content/site.ts", "utf8")))
  problems.push("Testimonials are still samples (src/content/site.ts → testimonials.placeholder).")

const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]))
// The Gap component itself and the stylesheet demo are not page copy.
const skip = [join("src", "components", "brand.tsx"), join("src", "app", "stylesheet", "page.tsx")]
for (const file of walk("src").filter((f) => /\.(tsx?|mdx?)$/.test(f) && !skip.includes(f))) {
  const text = readFileSync(file, "utf8")
  const gaps = (text.match(/\[gap\]|<Gap\b/g) || []).length
  const confirms = (text.match(/\[confirm\]/g) || []).length
  if (gaps) problems.push(`${file}: ${gaps} [gap] marker(s)`)
  if (confirms) problems.push(`${file}: ${confirms} [confirm] marker(s)`)
}

if (problems.length) {
  console.error("Not ready to launch:\n  " + problems.join("\n  "))
  process.exit(1)
}
console.log("Launch check passed.")
