import { useEffect, useState } from "react"
import { isEnglish, dictionary, translate as staticTranslate } from "./i18n"

const memory = new Map()

function inDictionary(value) {
  return typeof value === "string" && (Object.hasOwn(dictionary, value) || Object.hasOwn(dictionary, value.trim().replace(/\s+/g, " ")))
}
let database

function openDatabase() {
  if (!database) database = new Promise((resolve, reject) => {
    const request = indexedDB.open("quest-translations-en-v1", 1)
    request.onupgradeneeded = () => request.result.createObjectStore("texts")
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
    request.onblocked = () => reject(new Error("Translation database blocked"))
  }).catch(() => null)
  return database
}

async function readSaved(texts) {
  const db = await openDatabase()
  if (!db) return
  await Promise.all(texts.map(text => new Promise(resolve => {
    const request = db.transaction("texts", "readonly").objectStore("texts").get(text)
    request.onsuccess = () => {
      if (typeof request.result === "string") memory.set(text, request.result)
      resolve()
    }
    request.onerror = () => resolve()
  })))
}

async function saveTranslations(pairs) {
  for (const [source, translation] of pairs) memory.set(source, translation)
  const db = await openDatabase()
  if (!db) return
  await new Promise(resolve => {
    const transaction = db.transaction("texts", "readwrite")
    transaction.oncomplete = transaction.onerror = transaction.onabort = () => resolve()
    for (const [source, translation] of pairs) {
      transaction.objectStore("texts").put(translation, source)
    }
  })
}

function collect(data) {
  const texts = new Set()
  function add(value) {
    if (typeof value === "string" && value.trim() && value.length <= 2000 &&
        !inDictionary(value)) texts.add(value)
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

export function useCatalogTranslations(data) {
  const english = isEnglish()
  const signature = JSON.stringify(english ? collect(data) : [])
  const [, render] = useState(0)
  const [unavailable, setUnavailable] = useState(false)

  useEffect(() => {
    const texts = JSON.parse(signature)
    let active = true
    async function load() {
      if (!texts.length) {
        setUnavailable(false)
        return
      }
      try {
        await readSaved(texts.filter(text => !memory.has(text)))
        if (!active) return
        render(value => value + 1)
        const missing = texts.filter(text => !memory.has(text))
        if (!missing.length) {
          setUnavailable(false)
          return
        }
        if (!navigator.onLine) {
          setUnavailable(true)
          return
        }

        const graphqlUrl = import.meta.env.PUBLIC_GRAPHQL_URL?.trim() ||
          (import.meta.env.DEV ? "http://localhost:4000/" : "/")
        const endpoint = new URL("/api/translations", new URL(graphqlUrl, location.origin))
        for (const group of batches(missing)) {
          if (!active) return
          const response = await fetch(endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ texts: group }),
            signal: AbortSignal.timeout(20000)
          })
          if (!response.ok) throw new Error("Translation unavailable")
          const { translations } = await response.json()
          if (!Array.isArray(translations) || translations.length !== group.length ||
              translations.some(value => value !== null && (typeof value !== "string" || !value.trim()))) {
            throw new Error("Invalid translation response")
          }
          await saveTranslations(group.map((text, index) => [text, translations[index]]).filter(([, value]) => typeof value === "string"))
          if (active) render(value => value + 1)
        }
        if (active) setUnavailable(texts.some(text => !memory.has(text)))
      } catch {
        if (active) setUnavailable(true)
      }
    }
    load()
    window.addEventListener("online", load)
    return () => {
      active = false
      window.removeEventListener("online", load)
    }
  }, [signature])

  return {
    translate: value => english ? (inDictionary(value) ? staticTranslate(value) : (memory.get(value) ?? value)) : value,
    unavailable: english && unavailable
  }
}
