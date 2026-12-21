import { build } from "esbuild";
import {
  readFileSync,
  readdirSync,
  writeFileSync,
  copyFileSync,
} from "node:fs";
const { metafile } = await build({
  entryPoints: ["src/server.mjs"],
  platform: "node",
  target: "node22",
  outfile: "dist/server.cjs",
  bundle: true,
  metafile: true,
  minify: true,
  legalComments: "inline",
});
const packages = new Set(
  Object.keys(metafile.inputs)
    .map((p) => p.match(/^node_modules\/(?:@[^/]+\/)?[^/]+/)?.[0])
    .filter(Boolean),
);
let notices = "";
for (const p of packages) {
  const files = readdirSync(p).filter((f) => /^licen[sc]e(\..*)?$/i.test(f));
  if (!files.length) throw Error("Missing license: " + p);
  for (const file of files)
    notices += p + "\n" + readFileSync(p + "/" + file, "utf8") + "\n";
}
writeFileSync("dist/THIRD-PARTY.txt", notices);
for (const f of ["manifest.json", "client.example.json"])
  copyFileSync(f, "dist/" + f);

// Keep the guide usable when the extension is unpacked outside the repository.
const repo = "https://github.com/ayoubsarri/khebbich-mcp";
const guide = readFileSync("README.md", "utf8")
  .replaceAll('src="docs/media/', 'src="' + repo + '/raw/main/docs/media/')
  .replaceAll('href="docs/', 'href="' + repo + '/blob/main/docs/')
  .replaceAll('](docs/', '](' + repo + '/blob/main/docs/')
  .replaceAll('](SECURITY.md)', '](' + repo + '/blob/main/SECURITY.md)');
writeFileSync("dist/README.md", guide);