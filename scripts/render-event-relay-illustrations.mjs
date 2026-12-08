import { execFileSync } from "node:child_process"
import { mkdtemp, rm } from "node:fs/promises"
import { createRequire } from "node:module"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { fileURLToPath } from "node:url"

const require = createRequire(import.meta.url)
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || "playwright")
const output = fileURLToPath(new URL("../public/projects/event-relay-project/", import.meta.url))
const width = 640
const scale = 2

const icons = {
  api: '<rect x="4" y="6" width="32" height="28" rx="3"/><path d="M4 13h32m-21 6-5 5 5 5m10-10 5 5-5 5"/>',
  database: '<ellipse cx="20" cy="8" rx="14" ry="5"/><path d="M6 8v22c0 3 6 6 14 6s14-3 14-6V8M6 19c0 3 6 6 14 6s14-3 14-6"/>',
  message: '<rect x="4" y="8" width="32" height="24" rx="3"/><path d="m5 11 15 11 15-11"/>',
  outbox: '<path d="M4 23 10 8h20l6 15v9H4zm0 0h10l3 5h6l3-5h10M15 15h10m-5-5v10"/>',
  worker: '<path d="M20 5v4m0 22v4M5 20h4m22 0h4M9 9l3 3m16 16 3 3M9 31l3-3m16-16 3-3"/><circle cx="20" cy="20" r="11"/><circle cx="20" cy="20" r="4"/>',
  port: '<path d="M10 5H5v30h5M30 5h5v30h-5M12 20h16m-5-5 5 5-5 5"/>',
  adapter: '<path d="M9 15h22v7a8 8 0 0 1-8 8h-6a8 8 0 0 1-8-8zm6-9v9m10-9v9m-5 15v6"/>',
  queue: '<rect x="3" y="12" width="9" height="16" rx="2"/><rect x="16" y="12" width="9" height="16" rx="2"/><rect x="29" y="12" width="9" height="16" rx="2"/>',
}

function label(x, y, value, variant = "", centered = false) {
  return `<text x="${x}" y="${y}" class="${variant}"${centered ? ' text-anchor="middle"' : ""}>${value}</text>`
}

function pictogram(x, y, kind, color = "blue") {
  return `<g transform="translate(${x - 30} ${y - 30})">
    <rect width="60" height="60" rx="11" class="tile ${color}"/>
    <g transform="translate(10 10)" class="icon">${icons[kind]}</g>
  </g>`
}

function component(x, y, kind, title, color) {
  return pictogram(x, y, kind, color) + label(x, y + 56, title, "node", true)
}

function arrow(d, color = "blue") {
  return `<path d="${d}" class="arrow ${color}" marker-end="url(#${color}-tip)"/>`
}

function number(x, y, value) {
  return `<circle cx="${x}" cy="${y}" r="15" class="number"/>` + label(x, y + 7, value, "counter", true)
}

function illustration(height, body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
    <defs>
      <marker id="blue-tip" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse"><path fill="#405571" d="M0 0 10 5 0 10z"/></marker>
      <marker id="red-tip" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse"><path fill="#ac3e4d" d="M0 0 10 5 0 10z"/></marker>
    </defs>
    <style>
      text { font: 500 22px Arial, sans-serif; fill: #293d5a; }
      .title { font-size: 32px; font-weight: 700; fill: #182b47; }
      .node, .section { font-size: 23px; font-weight: 700; fill: #182b47; }
      .edge { font-size: 21px; font-weight: 700; }
      .note { font-size: 21px; }
      .warn { fill: #912934; }
      .frame { fill: #f7f9fc; stroke: #bdc9db; stroke-width: 2; }
      .db { fill: #edf4ff; stroke: #6587b8; stroke-width: 2; stroke-dasharray: 8 5; }
      .tile.blue { fill: #315e9d; }
      .tile.purple { fill: #654696; }
      .tile.orange { fill: #ad5109; }
      .tile.magenta { fill: #b01d67; }
      .tile.red { fill: #a93646; }
      .icon { fill: none; stroke: white; stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; }
      .arrow { fill: none; stroke-width: 3; }
      .arrow.blue { stroke: #405571; }
      .arrow.red { stroke: #ac3e4d; stroke-dasharray: 8 5; }
      .number { fill: #243d5c; }
      .counter { fill: white; font-size: 20px; font-weight: 700; }
    </style>
    <rect width="100%" height="100%" fill="white"/>
    ${body}
  </svg>`
}

const spanish = {
  "Transactional outbox": "Outbox transaccional",
  "Separate writes · failure example": "Escrituras separadas · ejemplo de fallo",
  "Notification API": "API de avisos",
  Broker: "Bróker",
  "Save row": "Guardar fila",
  "Send fails": "Falla el envío",
  "Notification saved · event missing": "Notificación guardada · evento ausente",
  "Event Relay · atomic write": "Event Relay · escritura atómica",
  Notification: "Notificación",
  "Outbox row": "Fila outbox",
  "Write both rows": "Guardar ambas",
  "Commit both rows or roll both back": "Confirmar ambas filas o revertirlas",
  "From outbox to Amazon SQS": "Del outbox a Amazon SQS",
  "Claims PENDING": "Reclama PENDING",
  "Outbox publisher": "Publicador outbox",
  "Publishing port": "Puerto publicador",
  "Call publish(event)": "Llamar a publish(event)",
  "Use configured adapter": "Usar adaptador asignado",
  "SQS adapter": "Adaptador SQS",
  "On success, commit PUBLISHED separately": "Si se envía, confirmar PUBLISHED aparte",
}

function comparison(t) {
  return illustration(538, `
    ${label(28, 48, t("Transactional outbox"), "title")}
    <rect x="24" y="67" width="592" height="191" rx="12" class="frame"/>
    ${label(40, 100, t("Separate writes · failure example"), "section")}
    ${component(107, 159, "database", "PostgreSQL")}
    ${component(320, 159, "api", t("Notification API"), "orange")}
    ${component(533, 159, "message", t("Broker"), "red")}
    ${arrow("M280 159H147")}
    ${arrow("M360 159H493", "red")}
    ${number(215, 159, 1)}
    ${number(425, 159, 2)}
    ${label(215, 132, t("Save row"), "edge", true)}
    ${label(425, 132, t("Send fails"), "edge warn", true)}
    ${label(320, 242, t("Notification saved · event missing"), "note warn", true)}
    <rect x="24" y="274" width="592" height="240" rx="12" class="frame"/>
    ${label(40, 309, t("Event Relay · atomic write"), "section")}
    ${component(119, 388, "api", t("Notification API"), "orange")}
    <rect x="340" y="323" width="256" height="139" rx="10" class="db"/>
    ${label(468, 349, "PostgreSQL", "node", true)}
    ${pictogram(405, 390, "message")}
    ${pictogram(530, 390, "outbox", "purple")}
    ${label(405, 443, t("Notification"), "edge", true)}
    ${label(530, 443, t("Outbox row"), "edge", true)}
    ${arrow("M157 389H329")}
    ${number(243, 389, 3)}
    ${label(245, 359, t("Write both rows"), "edge", true)}
    ${label(320, 495, t("Commit both rows or roll both back"), "note", true)}
  `)
}

function publication(t) {
  return illustration(490, `
    ${label(28, 48, t("From outbox to Amazon SQS"), "title")}
    <rect x="24" y="69" width="592" height="347" rx="12" class="frame"/>
    ${label(136, 102, t("Claims PENDING"), "edge", true)}
    ${component(136, 155, "worker", t("Outbox publisher"), "orange")}
    ${component(505, 155, "port", t("Publishing port"), "purple")}
    ${arrow("M176 155H465")}
    ${number(320, 155, 1)}
    ${label(320, 126, t("Call publish(event)"), "edge", true)}
    ${arrow("M505 222V296")}
    ${number(505, 254, 2)}
    ${label(354, 261, t("Use configured adapter"), "edge", true)}
    ${component(505, 335, "adapter", t("SQS adapter"), "purple")}
    ${component(136, 335, "queue", "Amazon SQS", "magenta")}
    ${arrow("M465 335H176")}
    ${number(320, 335, 3)}
    ${label(320, 306, "SendMessage", "edge", true)}
    ${number(49, 452, 4)}
    ${label(75, 460, t("On success, commit PUBLISHED separately"), "note")}
  `)
}

const locales = process.argv[2] ? [process.argv[2]] : ["en", "es"]
if (locales.some((locale) => locale !== "en" && locale !== "es")) {
  throw new Error("Expected en or es")
}

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_EXECUTABLE })
let scratch
try {
  scratch = await mkdtemp(join(tmpdir(), "event-relay-illustrations-"))
  for (const locale of locales) {
    const t = (text) => locale === "es" ? spanish[text] : text
    for (const [name, svg, height] of [
      ["consistency-problem", comparison(t), 538],
      ["sqs-adapter", publication(t), 490],
    ]) {
      const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: scale })
      await page.setContent(`<body style="margin:0;line-height:0">${svg}</body>`)
      const basename = locale === "es" ? `${name}.es` : name
      const screenshot = join(scratch, `${basename}.png`)
      await page.screenshot({ path: screenshot })
      await page.close()
      execFileSync("cwebp", ["-quiet", "-q", "92", screenshot, "-o", join(output, `${basename}.webp`)])
    }
  }
} finally {
  await browser.close()
  if (scratch) await rm(scratch, { recursive: true })
}
