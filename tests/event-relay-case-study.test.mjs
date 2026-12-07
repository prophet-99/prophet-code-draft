import assert from "node:assert/strict"
import { access, readFile } from "node:fs/promises"
import test from "node:test"

const root = new URL("../", import.meta.url)
const contentPath = new URL("../src/content/projects/event-relay.ts", import.meta.url)
const blocksPath = new URL("../src/components/CaseStudyBlocks.astro", import.meta.url)
const diagramPaths = [
  new URL("public/projects/event-relay-project/event-relay-architecture.en.html", root),
  new URL("public/projects/event-relay-project/event-relay-architecture.es.html", root),
]

test("Event Relay ships equivalent bilingual architecture metadata and local media", async () => {
  const source = await readFile(contentPath, "utf8")

  for (const asset of [
    "consistency-problem.webp",
    "sqs-adapter.webp",
    "notification-strategy.webp",
    "database-migrations.webp",
    "showcase.webp",
    "event-relay-architecture.en.html",
    "event-relay-architecture.es.html",
    "event-relay-architecture.svg",
    "event-relay-architecture.es.svg",
  ]) {
    await access(new URL(`public/projects/event-relay-project/${asset}`, root))
  }

  assert.match(source, /id: "architecture-diagram"/)
  assert.match(source, /interactiveSrc: "\/projects\/event-relay-project\/event-relay-architecture\.en\.html"/)
  assert.match(source, /interactiveSrc: "\/projects\/event-relay-project\/event-relay-architecture\.es\.html"/)
  assert.match(source, /simulated channel strategy/i)
  assert.match(source, /estrategia de canal simulada/i)
})

test("Event Relay readers are not promised direct API publication or exactly-once delivery", async () => {
  const source = await readFile(contentPath, "utf8")

  assert.match(source, /does not publish directly to SQS/)
  assert.match(source, /does not make publication or recipient delivery exactly-once/)
  assert.match(source, /no publica directamente en SQS/)
  assert.match(source, /exactamente una vez/)
})

test("Event Relay diagrams retain the local stage contract and bounded source model", async () => {
  const [blocksSource, ...diagrams] = await Promise.all([
    readFile(blocksPath, "utf8"),
    ...diagramPaths.map((path) => readFile(path, "utf8")),
  ])

  assert.match(blocksSource, /sandbox="allow-scripts"/)
  assert.match(blocksSource, /data-architecture-fallback/)
  assert.match(blocksSource, /event\.data\.type !== "vidds-ready"/)
  assert.match(blocksSource, /type: "vidds-visibility"/)
  assert.match(blocksSource, /8000/)

  for (const diagram of diagrams) {
    assert.match(diagram, /type: 'vidds-ready'/)
    assert.match(diagram, /type !== 'vidds-visibility'/)
    assert.match(diagram, /stage-offscreen/)
    assert.match(diagram, /readerPaused = false/)
    assert.doesNotMatch(diagram, /<(?:iframe|script)\b[^>]+\bsrc=["']https?:\/\//i)
    assert.doesNotMatch(diagram, /\b(?:SNS|EventBridge|Lambda|DynamoDB Streams)\b/)
  }
})

test("Event Relay keeps its localized SVG fallback visible until the verified viewer is ready", async () => {
  const source = await readFile(blocksPath, "utf8")

  assert.match(source, /data-architecture-fallback/)
  assert.match(source, /iframe:not\(\[data-ready="true"\]\)/)
  assert.match(source, /iframe\[data-ready="true"\] \+ \.architecture-stage__fallback/)
  assert.match(source, /visibility: hidden/)
  assert.match(source, /display: none/)
})
