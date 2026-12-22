// Saves the API's projects to src/lib/projects.saved.json, which the site shows
// when the API can't be reached. Runs before `npm run dev`, or on its own with
// `npm run save-projects`. Never edit the JSON by hand: edit content/projects.
import { readFile, writeFile } from "node:fs/promises";

const api = process.env.API_BASE_URL ?? "http://localhost:8080";
const file = new URL("../src/lib/projects.saved.json", import.meta.url);

try {
  const res = await fetch(`${api}/api/projects`, { signal: AbortSignal.timeout(5000) });
  if (!res.ok) throw new Error(`status ${res.status}`);
  const projects = await res.json();
  if (!projects.some((p) => p.details)) throw new Error("this API has no project details yet");

  const saved = projects.map(
    ({ slug, name, summary, descriptionHtml, repoUrl, liveUrl, topPosition, details }) => ({
      slug, name, summary, repoUrl, liveUrl, topPosition, details,
      // Only projects with details have a page that shows the full text.
      descriptionHtml: details ? descriptionHtml : "",
    }),
  );
  const json = JSON.stringify(saved, null, 2) + "\n";
  const old = await readFile(file, "utf8").catch(() => "");
  if (old.replaceAll("\r\n", "\n") === json) {
    console.log("Saved projects are up to date.");
  } else {
    await writeFile(file, json);
    console.log("Saved projects updated. Commit src/lib/projects.saved.json.");
  }
} catch (err) {
  // The previous copy still works, so never stop the dev server for this.
  console.log(`Kept the saved projects as they are (${api}: ${err.message}).`);
}
