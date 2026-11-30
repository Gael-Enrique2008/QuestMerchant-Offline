import express from "express"
import cors from "cors"
import { pool } from "../db/connection.js"

export const translationRouter = express.Router()

const cache = new Map()
let requestWindow = Date.now()
let requestCount = 0
let day = new Date().toISOString().slice(0, 10)
let characters = 0

function allowed(origin) {
  const configured = (process.env.TRANSLATION_ALLOWED_ORIGINS || "")
    .split(",").map(value => value.trim().replace(/\/$/, "")).filter(Boolean)
  return configured.includes(origin)
}

translationRouter.use((req, res, next) => {
  if (!allowed(req.get("Origin"))) {
    return res.status(403).json({ error: "Origin not allowed" })
  }
  next()
})
translationRouter.use(cors({ methods: ["POST"], allowedHeaders: ["Content-Type"] }))
translationRouter.use(express.json({ limit: "32kb" }))

translationRouter.post("/", async (req, res) => {
  const texts = req.body?.texts
  if (!Array.isArray(texts) || texts.length === 0 || texts.length > 40 ||
      texts.some(text => typeof text !== "string" || !text.trim() || text.length > 2000) ||
      texts.reduce((sum, text) => sum + text.length, 0) > 8000) {
    return res.status(400).json({ error: "Invalid translation batch" })
  }

  const key = process.env.DEEPL_API_KEY?.trim()
  if (!key) return res.status(503).json({ error: "Translation service not configured" })

  const candidates = [...new Set(texts)].filter(text => !cache.has(text))
  // Translate only text currently published in the catalog, not arbitrary
  // user input, profiles, shipping addresses or payment information.
  let missing
  try {
    if (candidates.length) {
      const { rows } = await pool.query(
        `SELECT nombre AS text FROM producto WHERE activo AND nombre = ANY($1::text[])
         UNION SELECT descripcion AS text FROM producto WHERE activo AND descripcion = ANY($1::text[])
         UNION SELECT nombre AS text FROM categoria WHERE activo AND nombre = ANY($1::text[])`,
        [candidates]
      )
      const allowedTexts = new Set(rows.map(row => row.text))
      missing = candidates.filter(text => allowedTexts.has(text))
    } else missing = []
  } catch {
    return res.status(503).json({ error: "Catalog unavailable" })
  }
  const resolved = new Map(texts.filter(text => cache.has(text)).map(text => [text, cache.get(text)]))
  if (missing.length) {
    const now = Date.now()
    if (now - requestWindow >= 60000) {
      requestWindow = now
      requestCount = 0
    }
    const today = new Date().toISOString().slice(0, 10)
    if (today !== day) {
      day = today
      characters = 0
    }
    const cost = missing.reduce((sum, text) => sum + [...text].length, 0)
    const configuredLimit = Number(process.env.TRANSLATION_DAILY_LIMIT || 15000)
    const limit = Number.isFinite(configuredLimit) && configuredLimit >= 0 ? Math.min(configuredLimit, 50000) : 15000
    if (requestCount >= 15 || characters + cost > limit) {
      return res.status(429).json({ error: "Translation limit reached" })
    }

    // Reserve the quota before awaiting the provider, including concurrent requests.
    requestCount++
    characters += cost
    try {
      const host = key.endsWith(":fx") ? "https://api-free.deepl.com" : "https://api.deepl.com"
      const result = await fetch(host + "/v2/translate", {
        method: "POST",
        headers: {
          Authorization: "DeepL-Auth-Key " + key,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ text: missing, source_lang: "ES", target_lang: "EN-US" }),
        signal: AbortSignal.timeout(12000)
      })
      if (!result.ok) {
        console.warn("DeepL translation status:", result.status)
        return res.status(503).json({ error: "Translation temporarily unavailable" })
      }
      const data = await result.json()
      if (!Array.isArray(data.translations) || data.translations.length !== missing.length ||
          data.translations.some(item => typeof item?.text !== "string" || !item.text.trim())) {
        return res.status(502).json({ error: "Invalid translation response" })
      }
      missing.forEach((text, index) => {
        const translated = data.translations[index].text
        resolved.set(text, translated)
        cache.set(text, translated)
      })
      while (cache.size > 2000) cache.delete(cache.keys().next().value)
    } catch {
      return res.status(503).json({ error: "Translation temporarily unavailable" })
    }
  }

  res.set("Cache-Control", "no-store")
  return res.json({ translations: texts.map(text => resolved.get(text) ?? null) })
})
