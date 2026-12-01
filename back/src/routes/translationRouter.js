import express from "express"
import cors from "cors"
import { pool } from "../db/connection.js"

export const translationRouter = express.Router()

const cache = new Map()
// Códigos públicos -> códigos DeepL. La lista es independiente de la entrada del cliente.
// Ejemplo de configuración futura: TRANSLATION_TARGETS={"en":"EN-US","ja":"JA"}
let targets = { en: "EN-US" }
try {
  const configured = JSON.parse(process.env.TRANSLATION_TARGETS || "{}")
  if (configured && typeof configured === "object" && !Array.isArray(configured)) {
    for (const [code, provider] of Object.entries(configured)) {
      if (/^[a-z]{2,3}(?:-[a-z0-9]{2,8})?$/.test(code) &&
          typeof provider === "string" && /^[A-Z]{2,3}(?:-[A-Z]{2,8})?$/.test(provider)) {
        Object.defineProperty(targets, code, { value: provider, enumerable: true })
      }
    }
  }
} catch { console.warn("Invalid TRANSLATION_TARGETS; using default") }
const cacheKey = (locale, text) => JSON.stringify([locale, text])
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
  // Default para clientes antiguos, pero los nuevos envían targetLanguage.
  const targetLanguage = req.body?.targetLanguage ?? "en"
  if (typeof targetLanguage !== "string" || !Object.hasOwn(targets, targetLanguage)) {
    return res.status(400).json({ error: "Unsupported target language" })
  }
  const providerTarget = targets[targetLanguage]
  if (!Array.isArray(texts) || texts.length === 0 || texts.length > 40 ||
      texts.some(text => typeof text !== "string" || !text.trim() || text.length > 2000) ||
      texts.reduce((sum, text) => sum + text.length, 0) > 8000) {
    return res.status(400).json({ error: "Invalid translation batch" })
  }

  const key = process.env.DEEPL_API_KEY?.trim()
  if (!key) return res.status(503).json({ error: "Translation service not configured" })

  const candidates = [...new Set(texts)].filter(text => !cache.has(cacheKey(targetLanguage, text)))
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
  const resolved = new Map(texts.filter(text => cache.has(cacheKey(targetLanguage, text))).map(text => [text, cache.get(cacheKey(targetLanguage, text))]))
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
        body: JSON.stringify({ text: missing, source_lang: "ES", target_lang: providerTarget }),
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
        cache.set(cacheKey(targetLanguage, text), translated)
      })
      while (cache.size > 2000) cache.delete(cache.keys().next().value)
    } catch {
      return res.status(503).json({ error: "Translation temporarily unavailable" })
    }
  }

  res.set("Cache-Control", "no-store")
  return res.json({ translations: texts.map(text => resolved.get(text) ?? null) })
})
