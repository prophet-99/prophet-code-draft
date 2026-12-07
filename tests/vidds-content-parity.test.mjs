import assert from "node:assert/strict"
import { readFile } from "node:fs/promises"
import vm from "node:vm"
import test from "node:test"

const contentPath = new URL("../src/content/projects/drowsiness.ts", import.meta.url)

async function loadContent() {
  const source = await readFile(contentPath, "utf8")
  const expression = source
    .replace(/^import .*\n/, "")
    .replace("export const drowsinessCaseStudy =", "globalThis.content =")
  const context = { defineCaseStudyContent: (value) => value }
  vm.runInNewContext(expression, context)
  return JSON.parse(JSON.stringify(context.content))
}

test("VIDDS preserves every section identifier and type in the same localized order", async () => {
  const content = await loadContent()
  const structure = (locale) => content[locale].sections.map(({ id, type }) => ({ id, type }))
  assert.deepEqual(structure("es"), structure("en"))
  assert.equal(new Set(structure("en").map(({ id }) => id)).size, structure("en").length)
})

test("both VIDDS locales retain the original case-study media", async () => {
  const content = await loadContent()
  const originalMedia = [
    "/projects/drowsiness-project/mediapipe-face-mesh.gif",
    "/projects/drowsiness-project/vidds-components.webp",
    "/projects/drowsiness-project/vidds.webp",
    "/projects/drowsiness-project/frontend-tracker.mp4",
    "/projects/drowsiness-project/vidds-demo.mp4",
  ]
  for (const locale of ["en", "es"]) {
    const referenced = content[locale].sections.flatMap((block) =>
      [block.image?.src, block.video?.src, block.diagram?.src].filter(Boolean),
    )
    for (const asset of originalMedia) {
      assert.ok(referenced.includes(asset), `${locale} is missing ${asset}`)
    }
  }
})
