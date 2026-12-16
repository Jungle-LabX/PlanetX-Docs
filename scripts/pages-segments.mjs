// On Windows Next 16.2.6 can export nested __next route segments using
// filesystem separators. Its browser client requests the dotted filenames.
// Keep the route hierarchy intact and copy only segment data, never user text.
import { constants } from "node:fs";
import { copyFile, readdir, readFile } from "node:fs/promises";
import path from "node:path";

const root = path.resolve("out");
const files = await readdir(root, { recursive: true, withFileTypes: true });
let count = 0;
for (const file of files) {
  if (!file.isFile() || !file.name.endsWith(".txt")) continue;
  const from = path.join(file.parentPath, file.name);
  const parts = path.relative(root, from).split(path.sep);
  const start = parts.findIndex(part => part.startsWith("__next."));
  if (start < 0 || start === parts.length - 1) continue;
  const dir = path.join(root, ...parts.slice(0, start));
  const to = path.join(dir, parts.slice(start).join("."));
  try {
    await copyFile(from, to, constants.COPYFILE_EXCL);
    count++;
  } catch (error) {
    if (error.code !== "EEXIST" || !(await readFile(from)).equals(await readFile(to))) throw error;
  }
}
console.log(`Created ${count} static segment aliases.`);
