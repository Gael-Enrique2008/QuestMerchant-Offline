import { useEffect, useState } from "react"
import { DEFAULT_LOCALE, LOCALES, getCurrentLocale, localizedPath, isLocale } from "./locales.mjs"

// Cada archivo messages/<locale>.js exporta un diccionario español -> idioma.
const messages = import.meta.glob("./messages/*.js", { eager: true, import: "default" })
function dictionaryFor(locale) {
  return messages[`./messages/${locale}.js`] || {}
}
function normalized(value) { return value.trim().replace(/\s+/g, " ") }
function inDictionary(value, locale) {
  if (typeof value !== "string") return false
  const dictionary = dictionaryFor(locale)
  return Object.hasOwn(dictionary, value) || Object.hasOwn(dictionary, normalized(value))
}
export function translateFor(value, locale = DEFAULT_LOCALE) {
  if (typeof value !== "string" || locale === DEFAULT_LOCALE || !isLocale(locale)) return value
  const dictionary = dictionaryFor(locale)
  if (Object.hasOwn(dictionary, value)) return dictionary[value]
  const key = normalized(value)
  return Object.hasOwn(dictionary, key) ? dictionary[key] : value
}
export const translate = (value, locale = getCurrentLocale()) => translateFor(value, locale)
export function changeLanguage(locale) {
  if (!isLocale(locale)) return
  location.href = localizedPath(location.pathname, locale) + location.search + location.hash
}
const memory = new Map()
const cacheKey = (locale, text) => JSON.stringify([locale, text])
const has = (locale, text) => memory.has(cacheKey(locale, text))
const get = (locale, text) => memory.get(cacheKey(locale, text))
let database
function openDatabase() {
  if (!database) database = new Promise((resolve, reject) => {
    if (typeof indexedDB === "undefined") return resolve(null)
    const request = indexedDB.open("quest-translations-v2", 1)
    request.onupgradeneeded = () => request.result.createObjectStore("texts")
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
    request.onblocked = () => reject(new Error("Translation database blocked"))
  }).catch(() => null)
  return database
}
async function readSaved(locale, texts) {
  const db = await openDatabase()
  if (!db) return
  await Promise.all(texts.map(text => new Promise(resolve => {
    const key = cacheKey(locale, text)
    const request = db.transaction("texts", "readonly").objectStore("texts").get(key)
    request.onsuccess = () => {
      if (typeof request.result === "string") memory.set(key, request.result)
      resolve()
    }
    request.onerror = () => resolve()
  })))
}
async function saveTranslations(locale, pairs) {
  for (const [text, value] of pairs) memory.set(cacheKey(locale, text), value)
  const db = await openDatabase()
  if (!db) return
  await new Promise(resolve => {
    const transaction = db.transaction("texts", "readwrite")
    transaction.oncomplete = transaction.onerror = transaction.onabort = () => resolve()
    for (const [text, value] of pairs) transaction.objectStore("texts").put(value, cacheKey(locale, text))
  })
}

function collect(data, locale) {
  const texts = new Set()
  function add(value) {
    if (typeof value === "string" && value.trim() && value.length <= 2000 &&
        !inDictionary(value, locale)) texts.add(value)
  }
  function product(item) {
    if (!item) return
    add(item.nombre)
    add(item.descripcion)
    add(item.categoria?.nombre)
    for (const category of item.categorias || []) add(category.nombre)
  }
  for (const item of data?.productos || []) product(item)
  product(data?.producto)
  for (const category of data?.categorias || []) add(category.nombre)
  return [...texts].sort()
}

function batches(texts) {
  const groups = []
  let group = []
  let size = 0
  for (const text of texts) {
    if (group.length >= 40 || size + text.length > 8000) {
      groups.push(group)
      group = []
      size = 0
    }
    group.push(text)
    size += text.length
  }
  if (group.length) groups.push(group)
  return groups
}


// Reutiliza solicitudes concurrentes para un mismo idioma y lote.
const pending = new Map()
async function loadBatch(locale, group) {
  const key = JSON.stringify([locale, group])
  if (pending.has(key)) return pending.get(key)
  const task = (async () => {
    const graphqlUrl = import.meta.env.PUBLIC_GRAPHQL_URL?.trim() ||
      (import.meta.env.DEV ? "http://localhost:4000/" : "/")
    const endpoint = new URL("/api/translations", new URL(graphqlUrl, location.origin))
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ texts: group, targetLanguage: locale }),
      signal: AbortSignal.timeout(20000)
    })
    if (!response.ok) throw new Error("Translation unavailable")
    const { translations } = await response.json()
    if (!Array.isArray(translations) || translations.length !== group.length ||
        translations.some(value => value !== null && (typeof value !== "string" || !value.trim()))) {
      throw new Error("Invalid translation response")
    }
    await saveTranslations(locale, group.map((text, index) => [text, translations[index]]).filter(([, value]) => typeof value === "string"))
  })()
  pending.set(key, task)
  try { await task } finally { pending.delete(key) }
}

export function useCatalogTranslations(data, prefetch = false) {
  const locale = getCurrentLocale()
  const targets = prefetch ? LOCALES.filter(code => code !== DEFAULT_LOCALE) :
    locale === DEFAULT_LOCALE ? [] : [locale]
  const signature = JSON.stringify(targets.map(code => [code, collect(data, code)]))
  const [, render] = useState(0)
  const [unavailable, setUnavailable] = useState(false)
  useEffect(() => {
    let active = true
    let loading = false
    const work = JSON.parse(signature)
    async function load() {
      if (loading) return
      loading = true
      try {
        for (const [target, texts] of work) {
          await readSaved(target, texts.filter(text => !has(target, text)))
          if (!active) return
          render(value => value + 1)
          const missing = texts.filter(text => !has(target, text))
          if (navigator.onLine) {
            for (const group of batches(missing)) {
              if (!active) return
              try { await loadBatch(target, group) } catch { /* conservar textos originales */ }
              if (active) render(value => value + 1)
            }
          }
        }
      } finally {
        loading = false
        if (active) setUnavailable(work.some(([target, texts]) => target === locale && texts.some(text => !has(target, text))))
      }
    }
    load().catch(() => {})
    window.addEventListener("online", load)
    return () => {
      active = false
      window.removeEventListener("online", load)
    }
  }, [signature, locale])
  return {
    translate: value => locale === DEFAULT_LOCALE ? value :
      inDictionary(value, locale) ? translateFor(value, locale) : get(locale, value) ?? value,
    unavailable: locale !== DEFAULT_LOCALE && unavailable
  }
}
