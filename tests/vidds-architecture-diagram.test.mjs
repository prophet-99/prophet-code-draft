import assert from "node:assert/strict"
import { access, readFile } from "node:fs/promises"
import test from "node:test"

const root = new URL("../", import.meta.url)
const narrativePath = new URL("../src/content/projects/drowsiness.ts", import.meta.url)
const rendererPath = new URL("../src/components/CaseStudyBlocks.astro", import.meta.url)
const regenerationPath = new URL("../docs/architecture/vidds-archify.md", import.meta.url)

test("VIDDS ships local Archify interactive artifacts and an SVG fallback", async () => {
  await access(new URL("public/projects/drowsiness-project/vidds-architecture.en.html", root))
  await access(new URL("public/projects/drowsiness-project/vidds-architecture.es.html", root))
  await access(new URL("public/projects/drowsiness-project/vidds-architecture.svg", root))
})

test("VIDDS presents matching bilingual architecture narrative and diagram metadata", async () => {
  const source = await readFile(narrativePath, "utf8")

  for (const id of ["architecture-overview", "technical-decisions", "learning-outcome", "architecture-diagram"]) {
    assert.equal((source.match(new RegExp(`id: "${id}"`, "g")) || []).length, 2)
  }

  assert.doesNotMatch(source, /id: "trade-offs"/)
  assert.match(source, /title: "Technical decisions and trade-offs"/)
  assert.match(source, /title: "Decisiones técnicas y contrapartidas"/)

  assert.match(source, /src: "\/projects\/drowsiness-project\/vidds-architecture\.svg"/)
  assert.match(source, /interactiveSrc: "\/projects\/drowsiness-project\/vidds-architecture\.en\.html"/)
  assert.match(source, /interactiveSrc: "\/projects\/drowsiness-project\/vidds-architecture\.es\.html"/)
  assert.match(source, /alt: "VIDDS architecture from camera capture to incident monitoring"/)
  assert.match(source, /alt: "Arquitectura de VIDDS desde la captura de cámara hasta el monitoreo de incidencias"/)
})

test("case studies render local interactive diagrams as a theme-synced Architecture Stage", async () => {
  const source = await readFile(rendererPath, "utf8")

  assert.match(source, /block\.type === "diagram"/)
  assert.match(source, /data-architecture-stage/)
  assert.match(source, /<iframe/)
  assert.match(source, /data-archify-src=\{block\.diagram\.interactiveSrc\}/)
  assert.match(source, /title=\{block\.diagram\.interactiveTitle \|\| block\.diagram\.alt\}/)
  assert.match(source, /sandbox="allow-scripts"/)
  assert.match(source, /loading="lazy"/)
  assert.match(source, /document\.documentElement\.classList\.contains\("dark"\)/)
  assert.match(source, /searchParams\.set\("theme", theme\)/)
  assert.match(source, /searchParams\.set\("present", "1"\)/)
  assert.match(source, /new MutationObserver\(synchronizeArchitectureStages\)/)
  assert.match(source, /querySelectorAll<HTMLIFrameElement>\("\[data-architecture-stage\] iframe\[data-archify-src\]"\)/)
  assert.match(source, /!block\.diagram\.interactiveSrc && block\.title/)
  assert.match(source, /!block\.diagram\.interactiveSrc && \(block\.description \|\| block\.diagram\.caption\)/)
  assert.match(source, /<noscript>[\s\S]*<img/)
  assert.match(source, /<img[\s\S]*src=\{block\.diagram\.src\}/)
})

test("VIDDS documents a non-persistent Archify regeneration path", async () => {
  const source = await readFile(regenerationPath, "utf8")

  assert.match(source, /npx skills use tt-a1i\/archify@archify --agent codex/)
  assert.doesNotMatch(source, /--global/)
  assert.match(source, /vidds-architecture\.en\.html/)
  assert.match(source, /vidds-architecture\.es\.html/)
  assert.match(source, /present=1/)
  assert.match(source, /drowsiness-app-vidds/)
  assert.match(source, /drowsiness-app-backend/)
  assert.match(source, /drowsiness-app-frontend/)
})
