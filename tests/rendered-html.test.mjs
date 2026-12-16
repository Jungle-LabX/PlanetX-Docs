import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

async function render(pathname = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}-${pathname}`);
  const { default: worker } = await import(workerUrl.href);
  return worker.fetch(
    new Request(`http://localhost${pathname}`, { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("server-renders the PlanetX product landing page", async () => {
  const response = await render("/");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /Your level,/);
  const feedback = html.match(/<section id="feedback"[\s\S]*?<\/section>/)?.[0] ?? "";
  assert.match(feedback, /mailto:jungle\.labx@gmail\.com/);
  assert.match(feedback, /what you’d like to see/);
  assert.match(feedback, /known-issues#main-content/);
  assert.match(html, /from orbit/);
  assert.match(html, /View on Fab/);
  assert.match(html, /Watch demo/);
  assert.match(html, /PlanetX (?:<!-- -->)?1\.0\.1/);
  assert.match(html, /Current release|Previous release/);
  assert.doesNotMatch(html, /Coming Soon/);
  assert.match(html, /1\.1\.0/);
  assert.match(html, /World Partition/);
  assert.match(html, /Runtime entry into a World Partition ground level is not supported/);
  assert.match(html, /<canvas[^>]+role="slider"/);
  assert.match(html, /type="range"/);
  assert.match(html, /href="[^"]+\/quick-start-same-world#main-content"/);
  assert.match(html, /Download the Windows demo/);
  assert.equal((html.match(/https:\/\/www\.fab\.com\/listings\/d64ca545-302a-4158-9abd-f806904a4178/g) ?? []).length, 2);
  assert.equal((html.match(/https:\/\/www\.youtube\.com\/watch\?v=N1WJU_jtTic/g) ?? []).length, 2);
  assert.doesNotMatch(html, /df90e367-3ad4-4bd9-aa6f-3f230b0637a6|Fab link pending/);
  assert.match(html, /independently developed by LabX/);
  assert.doesNotMatch(html, /World structure|Coordinate model|Editor sequence/);
  assert.doesNotMatch(html, /codex-preview|SkeletonPreview|react-loading-skeleton/i);
});

test("renders English and Korean documentation routes", async () => {
  const [english, korean, handoff] = await Promise.all([
    render("/docs/en/quick-start-same-world/"),
    render("/docs/ko/api-overview/"),
    render("/docs/en/quick-start-level-handoff/"),
  ]);
  assert.equal(english.status, 200);
  assert.equal(korean.status, 200);
  assert.equal(handoff.status, 200);
  const englishHtml = await english.text();
  assert.match(englishHtml, /Start Here/);
  assert.match(englishHtml, /Scan Sources/);
  const koreanHtml = await korean.text();
  assert.match(koreanHtml, /UPlanetXSubsystem/);
  assert.doesNotMatch(koreanHtml, /Translation pending/);
  const handoffHtml = await handoff.text();
  assert.match(handoffHtml, /id="l-orbit"/);
  assert.match(handoffHtml, /href="#l-orbit"/);
});

test("renders each document introduction once while retaining metadata descriptions", async () => {
  const response = await render("/docs/en/introduction/");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /<meta name="description" content="Thank you for downloading PlanetX\."/);
  const main = html.match(/<main\b[\s\S]*?<\/main>/i)?.[0] ?? "";
  assert.equal((main.match(/Thank you for downloading PlanetX\./g) ?? []).length, 1);
});

test("statically renders legacy aliases with canonical document metadata", async () => {
  const [overviewAlias, apiAlias, releaseAlias] = await Promise.all([
    render("/docs/en/overview/"),
    render("/docs/ko/user-api/"),
    render("/docs/en/support-release-notes/"),
  ]);
  assert.equal(overviewAlias.status, 200);
  assert.equal(apiAlias.status, 200);
  assert.equal(releaseAlias.status, 200);
  const overviewHtml = await overviewAlias.text();
  const apiHtml = await apiAlias.text();
  const releaseHtml = await releaseAlias.text();
  assert.match(overviewHtml, /Welcome to the PlanetX Documentation/);
  assert.match(overviewHtml, /rel="canonical" href="[^"]*\/docs\/en\/introduction"/);
  assert.match(apiHtml, /UPlanetXSubsystem/);
  assert.match(apiHtml, /rel="canonical" href="[^"]*\/docs\/ko\/api-overview"/);
  assert.match(releaseHtml, /Version 1\.0\.1/);
  assert.match(releaseHtml, /rel="canonical" href="[^"]*\/docs\/en\/version-1-0"/);
});

test("renders standalone product information outside the documentation hierarchy", async () => {
  const responses = await Promise.all([
    render("/faq/"),
    render("/known-issues/"),
    render("/release-notes/"),
    render("/about/"),
  ]);
  for (const response of responses) assert.equal(response.status, 200);
  const htmlPages = await Promise.all(responses.map((response) => response.text()));
  for (const html of htmlPages) {
    assert.doesNotMatch(html, /docs-sidebar|docs-utility-bar/);
  }
  assert.match(htmlPages[0], /Frequently Asked Questions/);
  assert.match(htmlPages[1], /Known Issues/);
  assert.match(htmlPages[1], /Presentation Scope/);
  assert.match(htmlPages[1], /Transition Resource/);
  assert.match(htmlPages[1], /Landscape materials/);
  assert.match(htmlPages[1], /Electric Dreams/);
  assert.match(htmlPages[1], /PlanetX Mode hides an actor/);
  assert.match(htmlPages[1], /Separate islands need independent padding/);
  assert.match(htmlPages[1], /Partition clipping area conservation failed/);
  assert.match(htmlPages[1], /mailto:jungle\.labx@gmail\.com/);
  assert.match(htmlPages[1], /release-notes#bake/);
  assert.match(htmlPages[1], /ChaosDebugDrawActor/);
  assert.match(htmlPages[2], /Release Notes/);
  assert.match(htmlPages[2], /WriteGeneratedVisualSnapshot/);
  assert.match(htmlPages[2], /Electric Dreams/);
  assert.match(htmlPages[2], /1\.0\.1/);
  assert.match(htmlPages[2], /PlanetX 1\.0\.1/);
  const history = await (await render("/docs/en/version-1-0/")).text();
  assert.match(history, /Global presentation/);
  assert.match(history, /August 23, 2026/);
  assert.match(htmlPages[3], /About LabX/);
  const about = htmlPages[3].match(/<main\b[\s\S]*?<\/main>/i)?.[0] ?? "";
  assert.doesNotMatch(about, /about-actions|github\.com|Read the documentation|<a\b/);
  const people = [...about.matchAll(/<li><span>([^<]+)<\/span>/g)].map(match => match[1]);
  assert.deepEqual(people, ["Hojun Kim", "HyunSeok Yang", "KiHoon Kim", "MinJun Jang"]);
  assert.match(about, /KiHoon Kim<\/span><span class="team-role">Project Manager/);
  assert.equal((about.match(/Project Manager/g) ?? []).length, 1);
});

test("keeps the Fab status consistent across the site and offline guides", async () => {
  const manifest = JSON.parse(await readFile(new URL("../source-docs/docs-manifest.json", import.meta.url), "utf8"));
  const state = manifest.statusLabels[manifest.releaseStatus];
  assert.equal(manifest.productVersion, "1.1.0");
  for (const url of ["/", "/release-notes/", "/docs/", "/docs/ko/compatibility-limitations/", "/docs/en/print/"]) {
    const html = await (await render(url)).text();
    assert.ok(html.includes(url.includes("/ko/") ? state.ko : state.en), url);
    assert.doesNotMatch(html, /Coming Soon|\{\{releaseStatus\}\}/);
  }
  for (const lang of ["en", "ko"]) {
    const edition = await readFile(new URL(`../public/downloads/planetx-docs-${lang}.md`, import.meta.url), "utf8");
    assert.ok(edition.includes(state[lang]));
    assert.doesNotMatch(edition, /Coming Soon|\{\{releaseStatus\}\}/);
  }
});

test("names the previous Fab version consistently in both languages and downloads", async () => {
  const manifest = JSON.parse(await readFile(new URL("../source-docs/docs-manifest.json", import.meta.url), "utf8"));
  assert.equal(manifest.previousVersion, "1.0.1");
  const generated = await readFile(new URL("../content/generated-docs.json", import.meta.url), "utf8");
  assert.doesNotMatch(generated, /\b1\.0\.2\b/);
  for (const lang of ["en", "ko"]) {
    const history = await (await render(`/docs/${lang}/version-1-0/`)).text();
    assert.match(history, /<h1[^>]*>PlanetX 1\.0\.1<\/h1>/);
    for (const slug of ["version-1-0", "version-1-1", "upgrade-1-1", "benchmarks-1-1", "installation"]) {
      const md = await readFile(new URL(`../public/downloads/${lang}/${slug}.md`, import.meta.url), "utf8");
      assert.ok(md.includes(manifest.previousVersion), slug);
      assert.doesNotMatch(md, /\b1\.0\.2\b/);
    }
  }
});

test("publishes scoped Electric Dreams comparisons in both languages", async () => {
  const bake = JSON.parse(await readFile(new URL("../content/forest-bake.json", import.meta.url), "utf8"));
  for (const lang of ["en", "ko"]) {
    const html = await (await render(`/docs/${lang}/benchmarks-1-1/`)).text();
    for (const key of ["ElectricDreams_PCGForest", "ElectricDreams_PCGCloseRange", "Epic Games", "i5-13600KF", "RTX 4070", "32 GiB", "572,150", "50.4 ms", "621.40"]) {
      assert.ok(html.includes(key), key);
    }
    for (const run of [bake.previous, bake.current]) {
      for (const value of [run.seconds, run.newBytes / 1e6, run.workingSetBytes / 2 ** 30]) {
        assert.ok(html.includes(value.toFixed(3)), value.toFixed(3));
      }
    }
    const upgrade = await (await render(`/docs/${lang}/upgrade-1-1/`)).text();
    assert.match(upgrade, /Full Validate/);
    assert.match(upgrade, /Repair in Editor/);
  }
});

test("keeps upgrade steps, bake errors, measurements and history on one page", async () => {
  const chapters = ["upgrade", "bake", "terrain", "editor", "flight", "performance", "history"];
  for (const path of ["/release-notes/", "/docs/en/version-1-1/", "/docs/ko/version-1-1/"]) {
    const html = await (await render(path)).text();
    const reader = html.slice(html.indexOf('class="release-reader"'), html.indexOf("</main>"));
    const offsets = chapters.map(id => reader.indexOf(`id="${id}"`));
    assert.ok(offsets.every((offset, i) => offset >= 0 && (!i || offsets[i-1] < offset)), path);
    assert.equal((reader.match(/<details class="release-extra"/g) ?? []).length, 7);
    assert.equal((reader.match(/class="release-chapter"/g) ?? []).length, 6);
    assert.doesNotMatch(reader, /undefined|\{\{releaseStatus\}\}/);
    const chaptersHtml = offsets.map((offset, i) => reader.slice(offset, offsets[i+1]));
    assert.match(chaptersHtml[0], /Full Validate/);
    assert.match(chaptersHtml[1], /ChaosDebugDrawActor/);
    assert.match(chaptersHtml[1], /WriteGeneratedVisualSnapshot/);
    assert.match(chaptersHtml[2], /Repair in Editor/);
    assert.match(chaptersHtml[3], /Reduce Edge Streaks/);
    assert.match(chaptersHtml[4], /5\.7\.4/);
    assert.match(chaptersHtml[5], /13600KF/);
    assert.match(chaptersHtml[5], /14\.249/);
    assert.match(chaptersHtml[5], /PCGCloseRange/);
    assert.match(chaptersHtml[6], /PlanetX 1\.0\.1/);
    const ids = [...reader.matchAll(/ id="([^"]+)"/g)].map(match => match[1]);
    assert.equal(new Set(ids).size, ids.length);
    if (path.startsWith("/release")) {
      for (const id of chapters.slice(0, -1)) assert.ok(reader.includes(`href="#${id}"`));
    } else {
      assert.match(html, /aria-controls="docs-headings"/);
      assert.match(html, /<details open/);
    }
  }
});

test("uses the canonical global navigation order", async () => {
  const html = await (await render("/")).text();
  const labels = ["Main", "Documentation", "Known Issues", "FAQ", "Release Notes", "About Us"];
  const positions = labels.map((label) => html.indexOf(`>${label}</a>`));
  assert.equal(positions.every((position) => position >= 0), true);
  assert.deepEqual([...positions].sort((a, b) => a - b), positions);
  assert.doesNotMatch(html, />Product<\/a>|>Compatibility<\/a>/);
});

test("publishes page and complete-edition documentation downloads", async () => {
  const [home, englishPrint, englishMarkdown, koreanMarkdown] = await Promise.all([
    render("/docs/"),
    render("/docs/en/print/"),
    readFile(new URL("../public/downloads/planetx-docs-en.md", import.meta.url), "utf8"),
    readFile(new URL("../public/downloads/planetx-docs-ko.md", import.meta.url), "utf8"),
  ]);
  assert.equal(home.status, 200);
  const homeHtml = await home.text();
  assert.match(homeHtml, /downloads\/planetx-docs-en\.md/);
  assert.match(homeHtml, /51(?:<!-- -->)? documentation guides/);
  assert.equal(englishPrint.status, 200);
  const printHtml = await englishPrint.text();
  assert.match(printHtml, /Complete documentation PDF/);
  assert.equal((printHtml.match(/class="docs-print__document"/g) ?? []).length, 51);
  const printMain = printHtml.match(/<main\b[\s\S]*?<\/main>/i)?.[0] ?? "";
  assert.equal((printMain.match(/Thank you for downloading PlanetX\./g) ?? []).length, 1);
  const printIds = [...printMain.matchAll(/ id="([^"]+)"/g)].map(match => match[1]);
  assert.equal(new Set(printIds).size, printIds.length);
  assert.match(printMain, /href="#en-version-1-1"/);
  assert.match(printMain, /href="#guide-index"/);
  assert.doesNotMatch(printMain, /href="\/docs\/en\/installation/);
  assert.match(printHtml, /Last reviewed (?:<!-- -->)?\d{4}-\d{2}-\d{2}/);
  assert.match(englishMarkdown, /^# PlanetX Official Documentation/m);
  assert.match(koreanMarkdown, /^# PlanetX /m);
  assert.equal((englishMarkdown.match(/^## /gm) ?? []).length, 51);
  assert.match(englishMarkdown, /^## PlanetX 1\.0\.1$/m);
  assert.doesNotMatch(englishMarkdown, /^## (Frequently Asked Questions|Known Issues)$/m);

  const manifest = JSON.parse(await readFile(new URL("../source-docs/docs-manifest.json", import.meta.url), "utf8"));
  for (const language of ["en", "ko"]) {
    for (const [alias, target] of Object.entries(manifest.aliases)) {
      const [aliasDownload, canonicalDownload] = await Promise.all([
        readFile(new URL(`../public/downloads/${language}/${alias}.md`, import.meta.url), "utf8"),
        readFile(new URL(`../public/downloads/${language}/${target}.md`, import.meta.url), "utf8"),
      ]);
      assert.equal(aliasDownload, canonicalDownload, `${language}/${alias}.md must mirror ${target}.md`);
    }
  }
});

test("renders the shared LabX footer across product, docs, print, and error routes", async () => {
  const responses = await Promise.all([
    render("/"),
    render("/docs/"),
    render("/docs/en/quick-start-same-world/"),
    render("/docs/en/print/"),
    render("/route-outside-the-chart/"),
  ]);
  for (const response of responses) {
    assert.equal(response.status === 200 || response.status === 404, true);
    const html = await response.text();
    assert.match(html, /PlanetX/);
    assert.match(html, /by LabX/);
    assert.match(html, /independently developed by LabX/);
  }
});

test("routes documentation navigation to a focusable main region", async () => {
  const response = await render("/docs/en/quick-start-same-world/");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /id="main-content"[^>]*tabindex="-1"/i);
  assert.match(html, /\/docs\/en\/quick-start-same-world#main-content/);
  assert.match(html, /\/docs\/en\/version-1-0#main-content/);
  assert.doesNotMatch(html, /\/docs\/en\/(known-issues|faq)#main-content/);

  const [focusSource, sidebarSource] = await Promise.all([
    readFile(new URL("../app/components/MainContentFocus.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/components/DocsSidebar.tsx", import.meta.url), "utf8"),
  ]);
  assert.match(focusSource, /main\.focus\(\{ preventScroll: true \}\)/);
  assert.match(focusSource, /main\.scrollIntoView/);
  assert.match(sidebarSource, /sidebar\.scrollTo/);
  assert.match(sidebarSource, /activeLinkRef/);
});

test("keeps the starter preview removed", async () => {
  const [page, layout, packageJson] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
  ]);
  assert.doesNotMatch(page, /SkeletonPreview|codex-preview/);
  assert.doesNotMatch(layout, /Starter Project|codex-preview/);
  assert.doesNotMatch(packageJson, /react-loading-skeleton|drizzle/);
  await assert.rejects(access(new URL("../app/_sites-preview/page.tsx", import.meta.url)));
});
