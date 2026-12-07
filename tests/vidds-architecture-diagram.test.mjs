import assert from "node:assert/strict"
import { access, readFile } from "node:fs/promises"
import vm from "node:vm"
import test from "node:test"

const root = new URL("../", import.meta.url)
const narrativePath = new URL("../src/content/projects/drowsiness.ts", import.meta.url)
const rendererPath = new URL("../src/components/CaseStudyBlocks.astro", import.meta.url)

test("localized diagram motion starts live without storing a motion preference", async () => {
  for (const locale of ["en", "es"]) {
    const source = await readFile(new URL(`../public/projects/drowsiness-project/vidds-architecture.${locale}.html`, import.meta.url), "utf8")
    const motion = source.slice(source.indexOf("Archify.motionGovernor = (function () {"), source.indexOf("    /* Authored node explanations"))
    assert.match(motion, /readerPaused = false;/)
    assert.doesNotMatch(motion, /readerPaused = readStored\(\)/)
    assert.doesNotMatch(motion, /localStorage\./)
    assert.match(motion, /readerPaused \|\| reducedMotion\(\) \|\| hasSuspension\(\)/)
    assert.match(motion, /btn\.addEventListener\('click', function \(\) \{ setPaused\(!readerPaused\); \}\)/)
  }
})

test("localized motion respects reduced motion and a temporary reader pause", async () => {
  for (const locale of ["en", "es"]) {
    const source = await readFile(new URL(`../public/projects/drowsiness-project/vidds-architecture.${locale}.html`, import.meta.url), "utf8")
    const start = source.indexOf("      function reducedMotion() {")
    const end = source.indexOf("      function ownerLabel(value) {", start)
    assert.ok(start >= 0 && end > start)
    const context = { rendering: false, motionQuery: { matches: false }, readerPaused: false, suspensions: {} }
    vm.runInNewContext(source.slice(start, end), context)
    assert.equal(context.effectivePaused(), false)
    context.motionQuery.matches = true
    assert.equal(context.effectivePaused(), true)
    context.motionQuery.matches = false
    context.readerPaused = true
    assert.equal(context.effectivePaused(), true)
    context.readerPaused = false
    context.suspensions.offscreen = true
    assert.equal(context.effectivePaused(), true)
  }
})

test("history cache restoration resets the temporary motion pause", async () => {
  for (const locale of ["en", "es"]) {
    const source = await readFile(new URL(`../public/projects/drowsiness-project/vidds-architecture.${locale}.html`, import.meta.url), "utf8")
    const motion = source.slice(source.indexOf("Archify.motionGovernor = (function () {"), source.indexOf("    /* Authored node explanations"))
    const handler = motion.match(/window\.addEventListener\('pageshow', function \(event\) \{([\s\S]*?)\n      \}\);/)
    assert.ok(handler, `${locale} must reset motion on history cache restoration`)
    const calls = []
    const listener = vm.runInNewContext(`(function(event) {${handler[1]}\n})`, { setPaused: (value) => calls.push(value) })
    listener({ persisted: false })
    assert.deepEqual(calls, [])
    listener({ persisted: true })
    assert.deepEqual(calls, [false])
  }
})

test("diagram visibility is coordinated without changing the reader pause", async () => {
  const renderer = await readFile(rendererPath, "utf8")
  assert.match(renderer, /new IntersectionObserver/)
  assert.match(renderer, /astro:before-swap/)
  assert.match(renderer, /vidds-visibility/)
  for (const locale of ["en", "es"]) {
    const source = await readFile(new URL(`../public/projects/drowsiness-project/vidds-architecture.${locale}.html`, import.meta.url), "utf8")
    assert.match(source, /event\.source !== window\.parent/)
    assert.match(source, /Archify\.motionGovernor\.suspend\('stage-offscreen'\)/)
    assert.match(source, /vidds-visibility/)
    const start = source.lastIndexOf("    (function () {\n      var releaseOffscreen = null;")
    const end = source.indexOf("    })();", start)
    assert.ok(start >= 0 && end > start)
    const parent = {}, listeners = {}, calls = []
    const context = { window: { parent, addEventListener: (name, fn) => { listeners[name] = fn } }, Archify: { motionGovernor: { suspend: () => { calls.push("suspend"); return () => calls.push("release") } } } }
    vm.runInNewContext(source.slice(start, end + "    })();".length), context)
    const send = (origin, visible) => listeners.message({ source: origin, data: { type: "vidds-visibility", visible } })
    send({}, false)
    send(parent, false)
    send(parent, false)
    send(parent, true)
    assert.deepEqual(calls, ["suspend", "release"])
  }
})

test("interactive diagrams use a verified ready signal and an SVG fallback", async () => {
  const renderer = await readFile(rendererPath, "utf8")
  assert.match(renderer, /data-architecture-fallback/)
  assert.match(renderer, /vidds-ready/)
  assert.match(renderer, /event\.source === frame\.contentWindow/)
  assert.match(renderer, /8000/)
  for (const locale of ["en", "es"]) {
    const source = await readFile(new URL(`../public/projects/drowsiness-project/vidds-architecture.${locale}.html`, import.meta.url), "utf8")
    assert.match(source, /window\.parent\.postMessage\(\{ type: 'vidds-ready' \}, '\*'\)/)
  }
})

test("readiness ignores other windows and accepts a late valid viewer", async () => {
  const renderer = await readFile(rendererPath, "utf8")
  const start = renderer.indexOf('    window.addEventListener("message", (event: MessageEvent) => {')
  const end = renderer.indexOf('    }, { signal: visibilityListeners.signal })', start)
  assert.ok(start >= 0 && end > start)
  const frameWindow = {}, frame = { contentWindow: frameWindow, dataset: { ready: "timeout" } }
  let listener
  const cleared = []
  const context = { window: { addEventListener: (_name, fn) => { listener = fn }, clearTimeout: (id) => cleared.push(id) }, frames: [frame], readinessTimers: new Map([[frame, 42]]), visibilityListeners: { signal: {} } }
  vm.runInNewContext(renderer.slice(start, end + '    }, { signal: visibilityListeners.signal })'.length).replace('(event: MessageEvent)', '(event)'), context)
  listener({ source: {}, data: { type: "vidds-ready" } })
  assert.equal(frame.dataset.ready, "timeout")
  listener({ source: frameWindow, data: { type: "vidds-ready" } })
  assert.equal(frame.dataset.ready, "true")
  assert.deepEqual(cleared, [42])
})

test("an uninitialized viewer reaches the eight-second fallback deadline", async () => {
  const renderer = await readFile(rendererPath, "utf8")
  const start = renderer.indexOf("  const startReadinessTimer = (frame: HTMLIFrameElement): void => {")
  const end = renderer.indexOf("\n  }", start)
  assert.ok(start >= 0 && end > start)
  const scheduled = []
  const timers = new Map()
  const frame = { dataset: {} }
  /** @type {any} */
  const context = {
    readinessTimers: timers,
    window: { setTimeout: (callback, delay) => { scheduled.push({ callback, delay }); return 17 } },
  }
  const code = renderer.slice(start, end + 4)
    .replace('(frame: HTMLIFrameElement): void', '(frame)')
    .replace('const startReadinessTimer', 'var startReadinessTimer')
  vm.runInNewContext(code, context)
  context.startReadinessTimer(frame)
  context.startReadinessTimer(frame)
  assert.equal(scheduled.length, 1)
  assert.equal(scheduled[0].delay, 8000)
  scheduled[0].callback()
  assert.equal(frame.dataset.ready, "timeout")
  assert.equal(timers.has(frame), false)
  frame.dataset.ready = "true"
  context.startReadinessTimer(frame)
  assert.equal(scheduled.length, 1)
})

test("a viewer reload restarts its readiness deadline only near the viewport", async () => {
  const renderer = await readFile(rendererPath, "utf8")
  const start = renderer.indexOf("  const resetReadiness = (frame: HTMLIFrameElement): void => {")
  const end = renderer.indexOf("\n  }", start)
  assert.ok(start >= 0 && end > start)
  const calls = []
  const frame = { dataset: { ready: "true" } }
  const timers = new Map([[frame, 7]])
  const nearby = new WeakMap([[frame, true]])
  const context = { window: { clearTimeout: id => calls.push(['clear', id]) }, readinessTimers: timers, stageNearViewport: nearby, startReadinessTimer: () => calls.push(['start']) }
  const code = renderer.slice(start, end + 4).replace('(frame: HTMLIFrameElement): void', '(frame)').replace('const resetReadiness', 'var resetReadiness')
  vm.runInNewContext(code, context)
  context.resetReadiness(frame)
  assert.deepEqual(calls, [['clear', 7], ['start']])
  assert.equal(frame.dataset.ready, undefined)
  calls.length = 0
  nearby.set(frame, false)
  context.resetReadiness(frame)
  assert.deepEqual(calls, [])
})

test("localized presentation stages cannot be exited through their public controls", async () => {
  for (const locale of ["en", "es"]) {
    const source = await readFile(new URL(`../public/projects/drowsiness-project/vidds-architecture.${locale}.html`, import.meta.url), "utf8")
    const start = source.indexOf("    Archify.presentation = (function () {")
    const end = source.indexOf("    })();", start)
    assert.ok(start >= 0 && end > start)
    const attributes = new Map([["data-present", "true"]])
    const html = { getAttribute: (key) => attributes.get(key), setAttribute: (key, value) => attributes.set(key, value), removeAttribute: (key) => attributes.delete(key) }
    const button = { hidden: false, style: {}, setAttribute() {}, addEventListener(_type, listener) { this.click = listener } }
    const context = { Archify: {}, document: { documentElement: html, getElementById: (id) => id === "btn-present" ? button : {} }, window: { scrollY: 0 }, viewerText: (key) => key, requestAnimationFrame() {} }
    vm.runInNewContext(source.slice(start, end + "    })();".length), context)
    assert.equal(button.hidden, true)
    context.Archify.presentation.exit()
    assert.equal(context.Archify.presentation.active(), true)
    context.Archify.presentation.toggle()
    assert.equal(context.Archify.presentation.active(), true)
  }
})
const regenerationPath = new URL("../docs/architecture/README.md", import.meta.url)

test("VIDDS ships local Archify interactive artifacts and an SVG fallback", async () => {
  await access(new URL("public/projects/drowsiness-project/vidds-architecture.en.html", root))
  await access(new URL("public/projects/drowsiness-project/vidds-architecture.es.html", root))
  await access(new URL("public/projects/drowsiness-project/vidds-architecture.svg", root))
  const fallback = await readFile(new URL("public/projects/drowsiness-project/vidds-architecture.svg", root), "utf8")
  assert.match(fallback, /<svg\b[^>]*xmlns="http:\/\/www\.w3\.org\/2000\/svg"/)
  assert.match(fallback, /\.a-default\s*\{\s*fill:\s*none;/)
  const spanishFallback = await readFile(new URL("public/projects/drowsiness-project/vidds-architecture.es.svg", root), "utf8")
  assert.match(spanishFallback, /<svg\b[^>]*xmlns="http:\/\/www\.w3\.org\/2000\/svg"[^>]*lang="es"/)
  assert.match(spanishFallback, /Captura de cámara/)
  assert.match(spanishFallback, /\.a-default\s*\{\s*fill:\s*none;/)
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
  assert.match(source, /src: "\/projects\/drowsiness-project\/vidds-architecture\.es\.svg"/)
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
  assert.match(source, /data-architecture-fallback/)
  assert.match(source, /<img[\s\S]*src=\{block\.diagram\.src\}/)
})

test("the Archify README documents the local VIDDS regeneration path", async () => {
  const source = await readFile(regenerationPath, "utf8")

  assert.match(source, /--skill archify --agent codex/)
  assert.doesNotMatch(source, /--global/)
  assert.match(source, /## VIDDS/)
  assert.match(source, /vidds-architecture\.en\.html/)
  assert.match(source, /vidds-architecture\.es\.html/)
  assert.match(source, /present=1/)
  assert.match(source, /drowsiness-app-vidds/)
  assert.match(source, /drowsiness-app-backend/)
  assert.match(source, /drowsiness-app-frontend/)
})
