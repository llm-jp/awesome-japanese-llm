// README の表から機械可読なモデル一覧 (models.json / models.csv) を生成する。
// README が唯一の正であり、ここで出力するファイルはビルド時に作る副産物。
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { resolve, dirname } from 'node:path'

export const SITE_URL = 'https://llm-jp.github.io/awesome-japanese-llm'
const REPO_URL = 'https://github.com/llm-jp/awesome-japanese-llm'

export const MODEL_SOURCES = [
  { lang: 'ja', src: 'README.md', outDir: '' },
  { lang: 'en', src: 'en/README.md', outDir: 'en' },
  { lang: 'fr', src: 'fr/README.md', outDir: 'fr' },
] as const

// モデル一覧として出力する最上位 (##) セクションのアンカー ID。
// ベンチマーク・論文・コントリビューターなどの表は対象外。
const MODEL_SECTIONS = new Set([
  'generative',
  'autoencoding',
  'embeddings',
  'multimodal',
  'speech',
  'music',
  'api-based-models',
])

type Field =
  | 'release_year'
  | 'architecture'
  | 'base_model'
  | 'context_length'
  | 'training_data'
  | 'domain'
  | 'languages'
  | 'type'
  | 'developer'
  | 'license'
  | 'platform'
  | 'huggingface_ready'

// 表の見出し (日本語・英語・フランス語) を共通のフィールド名に対応づける。上から順に判定する。
const HEADER_PATTERNS: [Field, RegExp][] = [
  ['release_year', /公開年|release year|année de sortie/i],
  ['huggingface_ready', /huggingface/i],
  ['base_model', /ベースの|ベースモデル|マージ元|base model|base du model|modèle de base|original models|modèles originaux/i],
  ['architecture', /アーキテクチャ|architecture/i],
  ['context_length', /トークン数|扱える長さ|length|longueur/i],
  ['training_data', /学習|training|entraînement/i],
  ['domain', /ドメイン|domain/i],
  ['languages', /対応言語|languages|langues/i],
  ['type', /種類|^type$/i],
  ['developer', /開発元|developer|développeur/i],
  ['license', /ライセンス|licen[cs]e/i],
  ['platform', /プラットフォーム|platform|plateforme/i],
]

// 出力フィールドの説明。JSON の "fields" と llms.txt の案内に使う。
export const FIELD_DESCRIPTIONS: Record<string, string> = {
  name: 'Model (or model series) name as written in the first column of the table.',
  url: 'Primary link of the model: announcement, paper, or Hugging Face page.',
  category: 'Anchor ID of the innermost section that contains the table (e.g. "generative-scratch-general"). Identical across languages.',
  section: 'Headings from the top-level section down to the table, in the language of the file.',
  release_year: 'Release year (integer).',
  parameters: 'Parameter sizes as written in the README (e.g. ["8b", "70b"], ["32b-a3b"]). Taken from bold sizes in the model, architecture, or base-model cells, or else from size tokens in model and variant names. Empty when the README gives none.',
  architecture: 'Base architecture (e.g. "Llama", "Qwen2.5", "ModernBERT").',
  base_model: 'Base model for continually pre-trained / post-trained models, or source models for merged models.',
  context_length: 'Maximum input (or input+output) length as written in the README (tokens unless stated otherwise).',
  training_data: 'Training data / training procedure as written in the README.',
  domain: 'Target domain for domain-specific models.',
  languages: 'Supported languages (translation models).',
  type: 'Kind of model in API tables (e.g. embedding, reranker, ASR).',
  developer: 'Developer (organization, or 個人 / Individual for individuals).',
  license: 'License or terms of use.',
  platform: 'Platforms where API-only models are offered.',
  huggingface_ready: 'Whether the model can be loaded directly with Hugging Face Transformers (encoder models only).',
  variants: 'Individual checkpoints listed in the row, each with its name and link.',
  huggingface_urls: 'Hugging Face model / collection URLs found in the row (datasets and base models excluded).',
}

const FIELD_ORDER = [
  'name',
  'url',
  'category',
  'section',
  'release_year',
  'parameters',
  'architecture',
  'base_model',
  'context_length',
  'training_data',
  'domain',
  'languages',
  'type',
  'developer',
  'license',
  'platform',
  'huggingface_ready',
  'variants',
  'huggingface_urls',
] as const

export interface Variant {
  name: string
  url: string
}

export interface ModelRecord {
  name: string
  url: string | null
  category: string
  section: string[]
  release_year: number | null
  parameters: string[]
  architecture: string | null
  base_model: string | null
  context_length: string | null
  training_data: string | null
  domain: string | null
  languages: string | null
  type: string | null
  developer: string | null
  license: string | null
  platform: string | null
  huggingface_ready: string | null
  variants: Variant[]
  huggingface_urls: string[]
}

// [text](url)。URL 内の 1 段の括弧も許容する。
const LINK = /\[((?:[^\[\]]|\[[^\[\]]*\])*)\]\(((?:[^()\s]|\([^()\s]*\))+)\)/g
const BOLD = /\*\*(.+?)\*\*/g
// 太字で書かれたパラメータ数 (例: 172b, 8x7b, 32b-a3b, 1b(1.4b))
const PARAM_SIZE = /^(?:\d+x)?\d+(?:\.\d+)?\s*[kmbt](?:-a\d+(?:\.\d+)?[mb])?(?:\s*\(\d+(?:\.\d+)?[mb]\))?$/i
// 太字がないときにモデル名・バリアント名から拾うサイズ表記 (例: ruri-v3-310m, 8x13b)
const NAME_SIZE = /(?<![\w.])(?:\d+x)?\d+(?:\.\d+)?[mb](?:-a\d+(?:\.\d+)?[mb])?(?![\w.])/gi

function splitRow(line: string): string[] {
  const trimmed = line.trim().replace(/^\|/, '').replace(/\|$/, '')
  return trimmed.split('|').map((c) => c.trim())
}

function isSeparator(line: string): boolean {
  return /^\|(\s*:?-+:?\s*\|)+\s*$/.test(line.trim())
}

/** Markdown のセルをプレーンテキストにする。<br> は改行にする。 */
export function toPlain(cell: string): string {
  return cell
    .replace(LINK, '$1')
    .replace(/\[\^[^\]]+\]/g, '')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(BOLD, '$1')
    .replace(/`([^`]*)`/g, '$1')
    .replace(/[ \t]+/g, ' ')
    .split('\n')
    .map((s) => s.trim())
    .join('\n')
    .trim()
}

function links(cell: string): Variant[] {
  return [...cell.matchAll(LINK)].map((m) => ({ name: toPlain(m[1]), url: m[2] }))
}

function paramSizes(cell: string): string[] {
  return [...cell.matchAll(BOLD)].map((m) => m[1].trim()).filter((s) => PARAM_SIZE.test(s))
}

/**
 * "Main<br>([v1](u1), [v2](u2))" や "◯ ([v1](u1), ...)" の形のセルを本体とバリアント一覧に分ける。
 * 末尾の括弧がリンクで始まる場合だけバリアントとみなす。
 */
function splitVariants(cell: string): { main: string; variants: Variant[] } {
  const m = cell.match(/^(.*?)(?:<br>|\s)\s*(\(\s*\[.*\))\s*((?:\[\^[^\]]+\]\s*)*)$/)
  if (m && LINK.test(m[2])) {
    LINK.lastIndex = 0
    return { main: m[1] + (m[3] ?? ''), variants: links(m[2]) }
  }
  LINK.lastIndex = 0
  return { main: cell, variants: [] }
}

function isHuggingFaceModelUrl(url: string): boolean {
  return /^https?:\/\/huggingface\.co\//.test(url) && !/huggingface\.co\/(datasets|spaces|papers|docs|blog)\//.test(url)
}

function uniq<T>(xs: T[]): T[] {
  return [...new Set(xs)]
}

function emptyToNull(s: string | undefined): string | null {
  return s === undefined || s === '' ? null : s
}

export function parseModels(markdown: string, source = 'README.md'): ModelRecord[] {
  const lines = markdown.split('\n')
  const records: ModelRecord[] = []
  const headings: string[] = [] // index 0 = ## (level 2)
  let topAnchor: string | null = null
  let pendingAnchor: string | null = null
  let category: string | null = null
  let inCodeBlock = false

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]
    if (/^```/.test(line)) inCodeBlock = !inCodeBlock
    if (inCodeBlock) continue

    const anchor = line.match(/^<a id="([^"]+)"><\/a>\s*$/)
    if (anchor) {
      pendingAnchor = anchor[1]
      continue
    }

    const heading = line.match(/^(#{2,6})\s+(.*)$/)
    if (heading) {
      const level = heading[1].length
      headings.length = level - 2
      headings[level - 2] = toPlain(heading[2])
      if (level === 2) topAnchor = pendingAnchor
      if (pendingAnchor) category = pendingAnchor
      pendingAnchor = null
      continue
    }

    // 表の開始: 見出し行 + 区切り行
    if (!line.startsWith('|') || !isSeparator(lines[i + 1] ?? '')) continue
    const header = splitRow(line)
    i += 2
    const rows: string[][] = []
    for (; i < lines.length && lines[i].startsWith('|'); i++) rows.push(splitRow(lines[i]))
    i--

    if (!topAnchor || !MODEL_SECTIONS.has(topAnchor) || !category) continue

    const fields: (Field | null)[] = header.map((h, idx) => {
      if (idx === 0) return null
      const plain = toPlain(h).replace(/\n/g, ' ')
      const hit = HEADER_PATTERNS.find(([, re]) => re.test(plain))
      if (!hit) console.warn(`[models] ${source}: unmapped column "${plain}" in section "${category}"`)
      return hit ? hit[0] : null
    })

    for (const cells of rows) {
      const rawName = cells[0] ?? ''
      const nameSplit = splitVariants(rawName)
      const nameLinks = links(nameSplit.main)
      const record: ModelRecord = {
        name: toPlain(nameSplit.main),
        url: nameLinks[0]?.url ?? null,
        category,
        section: headings.filter(Boolean),
        release_year: null,
        parameters: [],
        architecture: null,
        base_model: null,
        context_length: null,
        training_data: null,
        domain: null,
        languages: null,
        type: null,
        developer: null,
        license: null,
        platform: null,
        huggingface_ready: null,
        variants: [...nameSplit.variants],
        huggingface_urls: [],
      }
      const paramCells = [rawName]
      const hfCells = [rawName]

      fields.forEach((field, idx) => {
        if (!field) return
        const cell = cells[idx] ?? ''
        switch (field) {
          case 'release_year': {
            const y = toPlain(cell).match(/\d{4}/)
            record.release_year = y ? Number(y[0]) : null
            break
          }
          case 'architecture':
          case 'base_model':
          case 'huggingface_ready': {
            const { main, variants } = splitVariants(cell)
            record[field] = emptyToNull(toPlain(main))
            record.variants.push(...variants)
            paramCells.push(cell)
            if (field !== 'base_model') hfCells.push(cell)
            else hfCells.push(variants.map((v) => `[${v.name}](${v.url})`).join(' '))
            break
          }
          default:
            record[field] = emptyToNull(toPlain(cell))
        }
      })

      record.parameters = uniq(paramCells.flatMap(paramSizes))
      if (record.parameters.length === 0) {
        const names = [record.name, ...record.variants.map((v) => v.name)]
        record.parameters = uniq(names.flatMap((n) => [...n.matchAll(NAME_SIZE)].map((m) => m[0].toLowerCase())))
      }
      record.huggingface_urls = uniq(
        hfCells.flatMap(links).map((l) => l.url).filter(isHuggingFaceModelUrl),
      )
      records.push(record)
    }
  }
  return records
}

function csvEscape(value: unknown): string {
  const s = value === null || value === undefined ? '' : String(value)
  return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s
}

export function toCsv(records: ModelRecord[]): string {
  const header = FIELD_ORDER.join(',')
  const body = records.map((r) =>
    FIELD_ORDER.map((f) => {
      const v = r[f]
      if (f === 'variants') return csvEscape((v as Variant[]).map((x) => `${x.name} <${x.url}>`).join('; '))
      if (f === 'section') return csvEscape((v as string[]).join(' > '))
      if (Array.isArray(v)) return csvEscape(v.join('; '))
      return csvEscape(v)
    }).join(','),
  )
  // Excel で文字化けしないよう BOM を付ける
  return '﻿' + [header, ...body].join('\r\n') + '\r\n'
}

export function toJson(records: ModelRecord[], lang: string, generatedAt: string): string {
  const prefix = lang === 'ja' ? '' : `/${lang}`
  const readme = lang === 'ja' ? 'README.md' : `${lang}/README.md`
  return (
    JSON.stringify(
      {
        title: 'Overview of Japanese LLMs: model list',
        description:
          'Machine-readable list of the models in the "Overview of Japanese LLMs" (日本語LLMまとめ). Generated automatically from the tables in the README; the README is the source of truth.',
        language: lang,
        source: `${REPO_URL}/blob/main/${readme}`,
        homepage: `${SITE_URL}${prefix}/`,
        csv: `${SITE_URL}${prefix}/models.csv`,
        license: 'Apache-2.0 (this list). Each model has its own license; see the "license" field.',
        generated_at: generatedAt,
        count: records.length,
        fields: FIELD_DESCRIPTIONS,
        models: records,
      },
      null,
      2,
    ) + '\n'
  )
}

export function generateModelData(srcDir: string, outDir: string, generatedAt = new Date().toISOString()): void {
  for (const { lang, src, outDir: sub } of MODEL_SOURCES) {
    const records = parseModels(readFileSync(resolve(srcDir, src), 'utf-8'), src)
    const dir = resolve(outDir, sub)
    mkdirSync(dir, { recursive: true })
    writeFileSync(resolve(dir, 'models.json'), toJson(records, lang, generatedAt))
    writeFileSync(resolve(dir, 'models.csv'), toCsv(records))
  }
}
