const fs = require("node:fs");
const path = require("node:path");

const output = path.join(__dirname, "public");
fs.rmSync(output, { recursive: true, force: true });
fs.mkdirSync(output, { recursive: true });

for (const file of ["index.html", "styles.css"]) {
  fs.copyFileSync(path.join(__dirname, file), path.join(output, file));
}

fs.cpSync(path.join(__dirname, "assets"), path.join(output, "assets"), {
  recursive: true,
  filter: (source) => !source.toLowerCase().endsWith(".docx"),
});
