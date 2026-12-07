import assert from "node:assert/strict"
import { access, readFile } from "node:fs/promises"
import test from "node:test"

const rendererPath = new URL("../src/components/CaseStudyBlocks.astro", import.meta.url)

test("video blocks use the established wide media presentation", async () => {
  const source = await readFile(rendererPath, "utf8")

  assert.match(source, /block\.type === "video"/)
  assert.match(source, /case-study-block--wide/)
  assert.match(source, /return block\.video\.accessibleName/)
})

test("video blocks render accessible native playback and a visible caption", async () => {
  const source = await readFile(rendererPath, "utf8")

  assert.match(source, /<video/)
  assert.match(source, /controls/)
  assert.match(source, /preload="metadata"/)
  assert.match(source, /aria-label=\{block\.video\.accessibleName\}/)
  assert.match(source, /<source src=\{block\.video\.src\} type="video\/mp4"/)
  assert.match(source, /<figcaption[\s\S]*\{block\.video\.caption\}/)
})

test("the field-test video uses a local WebP poster in both locales", async () => {
  const renderer = await readFile(new URL("../src/components/CaseStudyBlocks.astro", import.meta.url), "utf8")
  const content = await readFile(new URL("../src/content/projects/drowsiness.ts", import.meta.url), "utf8")
  assert.match(renderer, /poster=\{block\.video\.poster\}/)
  assert.equal((content.match(/poster: "\/projects\/drowsiness-project\/vidds-demo-poster\.webp"/g) || []).length, 2)
  await access(new URL("../public/projects/drowsiness-project/vidds-demo-poster.webp", import.meta.url))
})

test("the monitoring video uses the privacy-reviewed local WebP poster in both locales", async () => {
  const content = await readFile(new URL("../src/content/projects/drowsiness.ts", import.meta.url), "utf8")
  assert.equal((content.match(/poster: "\/projects\/drowsiness-project\/frontend-tracker-poster\.webp"/g) || []).length, 2)
  await access(new URL("../public/projects/drowsiness-project/frontend-tracker-poster.webp", import.meta.url))
})

test("VIDDS reserves video dimensions before media metadata loads", async () => {
  const renderer = await readFile(rendererPath, "utf8")
  const content = await readFile(new URL("../src/content/projects/drowsiness.ts", import.meta.url), "utf8")
  assert.match(renderer, /width=\{block\.video\.width\}/)
  assert.match(renderer, /height=\{block\.video\.height\}/)
  assert.match(renderer, /aspect-ratio: var\(--video-width\) \/ var\(--video-height\)/)
  assert.equal((content.match(/width: 1920,\s*height: 1004/g) || []).length, 2)
  assert.equal((content.match(/width: 480,\s*height: 848/g) || []).length, 2)
})

test("portrait videos are centered and height-constrained without cropping landscape videos", async () => {
  const source = await readFile(rendererPath, "utf8")

  assert.match(source, /block\.video\.orientation === "portrait"/)
  assert.match(source, /max-h-\[75vh\]/)
  assert.match(source, /md:max-h-\[70vh\]/)
  assert.match(source, /w-auto object-contain/)
  assert.match(source, /h-auto w-full/)
  assert.match(source, /justify-center bg-black/)
})
