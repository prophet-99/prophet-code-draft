import assert from "node:assert/strict"
import { access, readFile } from "node:fs/promises"
import test from "node:test"

const root = new URL("../", import.meta.url)
const contentPath = new URL("../src/content/projects/event-relay.ts", import.meta.url)
const blocksPath = new URL("../src/components/CaseStudyBlocks.astro", import.meta.url)
const architectureReadmePath = new URL("../docs/architecture/README.md", import.meta.url)
const translationsPath = new URL("../src/i18n/translations.ts", import.meta.url)
const projectsPath = new URL("../src/data/projects.ts", import.meta.url)
const diagramPaths = [
  new URL("public/projects/event-relay-project/event-relay-architecture.en.html", root),
  new URL("public/projects/event-relay-project/event-relay-architecture.es.html", root),
]
const candidatePaths = [
  new URL("../.archify/architecture-event-relay-20261207-000000/candidate.json", import.meta.url),
  new URL("../.archify/architecture-event-relay-20261207-000000/candidate.es.json", import.meta.url),
]

test("Event Relay ships equivalent bilingual architecture metadata and local media", async () => {
  const source = await readFile(contentPath, "utf8")

  for (const asset of [
    "consistency-problem.webp",
    "consistency-problem.es.webp",
    "sqs-adapter.webp",
    "sqs-adapter.es.webp",
    "notification-strategy.webp",
    "aws-serverless-evolution.webp",
    "showcase.webp",
    "event-relay-architecture.en.html",
    "event-relay-architecture.es.html",
    "event-relay-architecture.svg",
    "event-relay-architecture.es.svg",
  ]) {
    await access(new URL(`public/projects/event-relay-project/${asset}`, root))
  }

  assert.match(source, /id: "architecture-diagram"/)
  for (const stem of ["consistency-problem", "sqs-adapter"]) {
    const matches = [...source.matchAll(new RegExp(`id: "${stem}", image: \\{ src: "([^"]+)", alt: "([^"]+)",[^\\n]*caption: "([^"]+)"`, "g"))]
    assert.equal(matches.length, 2)
    assert.equal(matches[0][1], `/projects/event-relay-project/${stem}.webp`)
    assert.equal(matches[1][1], `/projects/event-relay-project/${stem}.es.webp`)
    assert.notEqual(matches[0][2], matches[1][2])
    assert.notEqual(matches[0][3], matches[1][3])
  }
  assert.match(source, /interactiveSrc: "\/projects\/event-relay-project\/event-relay-architecture\.en\.html"/)
  assert.match(source, /interactiveSrc: "\/projects\/event-relay-project\/event-relay-architecture\.es\.html"/)
  assert.match(source, /simulated channel strategy/i)
  assert.match(source, /estrategia de canal simulada/i)
  assert.match(source, /aws-serverless-evolution\.webp/)
  assert.match(source, /Conceptual illustration of a later AWS evolution with Lambda, DynamoDB, and DynamoDB Streams/)
  assert.match(source, /Ilustración conceptual de una evolución posterior en AWS con Lambda, DynamoDB y DynamoDB Streams/)
  assert.doesNotMatch(source, /database-migrations\.webp/)
})

test("Event Relay readers are not promised direct API publication or exactly-once delivery", async () => {
  const source = await readFile(contentPath, "utf8")

  assert.match(source, /does not publish directly to SQS/)
  assert.match(source, /does not make publication or recipient delivery exactly-once/)
  assert.match(source, /no publica directamente en SQS/)
  assert.match(source, /exactamente una vez/)
})

test("Event Relay frames the public implementation and later AWS evolution separately", async () => {
  const [source, translations] = await Promise.all([
    readFile(contentPath, "utf8"),
    readFile(translationsPath, "utf8"),
  ])

  assert.match(source, /public implementation.*implemented professionally at larger scale/i)
  assert.match(source, /visa application for a European government entity/i)
  assert.match(source, /AWS Lambda, DynamoDB, and DynamoDB Streams/i)
  assert.match(source, /not implemented in this repository/i)
  assert.match(source, /implementación pública.*implementé profesionalmente a mayor escala/i)
  assert.match(source, /aplicación de visados para una entidad gubernamental europea/i)
  assert.match(source, /AWS Lambda, DynamoDB y DynamoDB Streams/i)
  assert.match(source, /no se implementa en este repositorio/i)
  assert.doesNotMatch(source, /learning replica|réplica pública pequeña para aprender/i)
  assert.doesNotMatch(translations, /public learning replica|réplica pública de aprendizaje/i)
})

test("Event Relay documents the AWS CDC source boundary and image provenance", async () => {
  const source = await readFile(architectureReadmePath, "utf8")

  assert.match(source, /aws-serverless-evolution\.webp/)
  assert.match(source, /docs\.aws\.amazon\.com\/prescriptive-guidance\/latest\/cloud-design-patterns\/transactional-outbox\.html/)
  assert.match(source, /DynamoDB Streams.*Lambda/i)
  assert.match(source, /not implemented in this public repository/i)
  assert.match(source, /OpenAI ImageGen/i)
  assert.match(source, /Legacy asset provenance was not recorded/i)
  assert.doesNotMatch(source, /database-migrations\.webp/)
})

test("Event Relay records the professional-storytelling validation without adding AWS to the local diagram", async () => {
  const [readme, ...diagrams] = await Promise.all([
    readFile(architectureReadmePath, "utf8"),
    ...diagramPaths.map((path) => readFile(path, "utf8")),
  ])

  assert.match(readme, /Storytelling amendment validation — 2026-12-07/)
  assert.match(readme, /public implementation.*professional work/i)
  assert.match(readme, /55 tests/i)
  for (const diagram of diagrams) {
    assert.doesNotMatch(diagram, /\b(?:Lambda|DynamoDB|DynamoDB Streams)\b/)
  }
})

test("Event Relay presents its complete verified stack without code-analysis controls", async () => {
  const [projects, ...diagrams] = await Promise.all([
    readFile(projectsPath, "utf8"),
    ...diagramPaths.map((path) => readFile(path, "utf8")),
  ])

  for (const technology of [
    "Python",
    "FastAPI",
    "PostgreSQL",
    "Amazon SQS",
    "LocalStack \\(AWS\\)",
    "Docker",
  ]) {
    assert.match(projects, new RegExp(`name: "${technology}"`))
  }

  assert.match(projects, /import FastApiIcon from "@\/components\/icons\/FastApi\.astro"/)
  assert.match(projects, /import DockerIcon from "@\/components\/icons\/Docker\.astro"/)
  assert.match(projects, /tags: \[TAGS\.PYTHON, TAGS\.FASTAPI, TAGS\.POSTGRESQL, TAGS\.SQS, TAGS\.LOCALSTACK, TAGS\.DOCKER\]/)
  assert.doesNotMatch(projects, /name: "(?:Pydantic|SQLAlchemy|Alembic|Docker Compose|Pytest|Ruff)"/)
  for (const diagram of diagrams) {
    assert.doesNotMatch(diagram, /id="code-analysis-info"/)
    assert.doesNotMatch(diagram, /<dialog id="code-analysis-dialog"/)
  }
})

test("Event Relay documents its user-centered white and blue-gray notification showcase", async () => {
  const readme = await readFile(architectureReadmePath, "utf8")

  assert.match(readme, /showcase\.webp/)
  assert.match(readme, /white background and blue-gray user-centered notification scene/i)
  assert.match(readme, /database, queue, and person receiving a push notification/i)
})

test("Event Relay diagrams retain the local stage contract and bounded source model", async () => {
  const [blocksSource, ...diagramAndCandidateSources] = await Promise.all([
    readFile(blocksPath, "utf8"),
    ...diagramPaths.map((path) => readFile(path, "utf8")),
    ...candidatePaths.map((path) => readFile(path, "utf8")),
  ])
  const diagrams = diagramAndCandidateSources.slice(0, diagramPaths.length)
  const candidates = diagramAndCandidateSources.slice(diagramPaths.length)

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
    assert.doesNotMatch(diagram, /learning replica|réplica de aprendizaje/i)
  }

  for (const candidate of candidates) {
    assert.doesNotMatch(candidate, /learning replica|réplica de aprendizaje/i)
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
