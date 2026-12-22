import { readFileSync } from "node:fs";

const source = new URL("../public/questions.json", import.meta.url);
const { items } = JSON.parse(readFileSync(source, "utf8"));
if (!Array.isArray(items) || !items.length)
  throw Error("Missing question directory");
process.stdout.write(
  "window.ENTRIES = " + JSON.stringify(items, null, 2) + ";\n",
);
