import { watch } from "node:fs"
import { readFile } from "node:fs/promises"
import { createServer } from "node:http"
import { extname, join, resolve } from "node:path"

import { buildSite, OUT_DIR, ROOT_DIR } from "./site.ts"

function parsePort(argv: string[]): number {
  const index = argv.indexOf("--port")
  if (index === -1) return 3001
  const value = Number(argv[index + 1])
  return Number.isInteger(value) && value > 0 ? value : 3001
}

const types: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png"
}

function relativePathFor(urlPath: string): string {
  const clean = decodeURIComponent(urlPath.split("?")[0].split("#")[0])
  if (clean === "/") return "index.html"
  if (clean.endsWith("/")) return join(clean.slice(1), "index.html")
  if (extname(clean) !== "") return clean.slice(1)
  return join(clean.slice(1), "index.html")
}

const port = parsePort(process.argv.slice(2))
await buildSite()

const server = createServer(async (req, res) => {
  try {
    const filePath = resolve(join(OUT_DIR, relativePathFor(req.url ?? "/")))
    if (!filePath.startsWith(OUT_DIR)) {
      res.writeHead(403, { "content-type": "text/plain; charset=utf-8" })
      res.end("Forbidden")
      return
    }
    const data = await readFile(filePath)
    res.writeHead(200, { "content-type": types[extname(filePath)] ?? "application/octet-stream" })
    res.end(data)
  } catch {
    try {
      const notFound = await readFile(join(OUT_DIR, "404.html"))
      res.writeHead(404, { "content-type": "text/html; charset=utf-8" })
      res.end(notFound)
    } catch {
      res.writeHead(404, { "content-type": "text/plain; charset=utf-8" })
      res.end("Not found")
    }
  }
})

let timer: ReturnType<typeof setTimeout> | undefined
const rebuild = (): void => {
  if (timer) clearTimeout(timer)
  timer = setTimeout(() => {
    buildSite()
      .then((result) => console.log("Rebuilt " + result.pages + " pages."))
      .catch((error: unknown) => console.error(error))
  }, 100)
}
for (const dir of ["content", "src"]) {
  watch(join(ROOT_DIR, dir), { recursive: true }, rebuild)
}

server.listen(port, "127.0.0.1", () => {
  console.log("ForgeKit Bridge docs: http://127.0.0.1:" + port)
})
