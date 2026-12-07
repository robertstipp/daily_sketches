import fs from "node:fs";
import path from "node:path";

const now = new Date();

const year = String(now.getFullYear());
const month = String(now.getMonth() + 1).padStart(2, "0");
const day = String(now.getDate()).padStart(2, "0");

const directory = path.join("sketches", year, month, day);
const destination = path.join(directory, "sketch.js");

fs.mkdirSync(directory, { recursive: true });

if (fs.existsSync(destination)) {
  console.log("Today's sketch already exists.");
  process.exit(0);
}

fs.copyFileSync("templates/sketch.js", destination);

console.log(`Created ${destination}`);
