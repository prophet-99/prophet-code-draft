import assert from "node:assert/strict"
import { readFile } from "node:fs/promises"
import test from "node:test"

test("VIDDS and Event Relay use the wide layout while other case studies retain the standard container", async () => {
  const [page, container, blocks] = await Promise.all([
    readFile(new URL("../src/components/ProjectCaseStudyPage.astro", import.meta.url), "utf8"),
    readFile(new URL("../src/components/SectionContainer.astro", import.meta.url), "utf8"),
    readFile(new URL("../src/components/CaseStudyBlocks.astro", import.meta.url), "utf8"),
  ])
  assert.match(page, /const usesWideLayout = projectId === "drowsiness" \|\| projectId === "event-relay"/)
  assert.equal((page.match(/<SectionContainer wide=\{usesWideLayout\}/g) || []).length, 6)
  assert.match(container, /wide \? "max-w-\[56rem\]" : "container lg:max-w-4xl md:max-w-2xl"/)
  assert.match(blocks, /wide \? "w-full" : "mx-auto max-w-2xl"/)
  assert.match(blocks, /wide && "max-w-\[50rem\]"/)
  assert.match(blocks, /wide \? "w-full" : "mx-auto max-w-3xl"/)
})
