import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import type { SiteConfig } from 'vitepress'
import { SITE_URL, FIELD_DESCRIPTIONS } from './models'

const SOURCES = [
  {
    src: 'README.md',
    out: 'llms-full.txt',
    dataNote: `> 機械可読なモデル一覧: ${SITE_URL}/models.json （CSV: ${SITE_URL}/models.csv ）。この全文の表から自動生成したもので、モデル名・開発元・パラメータ数・ライセンス・公開年・Hugging Face の URL などを項目ごとに取得できます。`,
  },
  {
    src: 'en/README.md',
    out: 'en/llms-full.txt',
    dataNote: `> Machine-readable model list: ${SITE_URL}/en/models.json (CSV: ${SITE_URL}/en/models.csv). Generated from the tables below, with fields such as name, developer, parameters, license, release year, and Hugging Face URLs.`,
  },
  {
    src: 'fr/README.md',
    out: 'fr/llms-full.txt',
    dataNote: `> Liste des modèles lisible par machine : ${SITE_URL}/fr/models.json (CSV : ${SITE_URL}/fr/models.csv). Générée à partir des tableaux ci-dessous, avec des champs tels que le nom, le développeur, le nombre de paramètres, la licence, l'année de sortie et les URL Hugging Face.`,
  },
] as const

const INDEX = `# 日本語LLMまとめ (Overview of Japanese LLMs)

> 一般公開されている日本語LLM（日本語を中心に学習された大規模言語モデル）および日本語LLM評価ベンチマークの情報を、有志が継続的に収集・更新しているまとめ。モデルごとにアーキテクチャ、パラメータ数、学習データ、開発元、ライセンスを表形式で整理している。

- GitHub リポジトリ: https://github.com/llm-jp/awesome-japanese-llm
- This overview of Japanese LLMs is also available in English and French.

## 構造化データ (Structured data)

モデル一覧を表のパースなしで使うには、こちらを取得してください。README の表からビルド時に自動生成しています。
To use the model list without parsing Markdown tables, fetch these files. They are generated from the README tables at build time.

- [models.json](${SITE_URL}/models.json): 全モデルの一覧（JSON、日本語）。\`models\` 配列の各要素が表の 1 行に対応する
- [models.csv](${SITE_URL}/models.csv): 同じ内容の CSV（UTF-8 BOM 付き）
- [English models.json](${SITE_URL}/en/models.json) / [CSV](${SITE_URL}/en/models.csv)
- [Français models.json](${SITE_URL}/fr/models.json) / [CSV](${SITE_URL}/fr/models.csv)

各モデルのフィールド (Fields of each model): ${Object.keys(FIELD_DESCRIPTIONS).join(', ')}.
\`category\` は言語によらず共通のセクション ID（例: generative-scratch-general）、\`parameters\` は README に書かれたパラメータ数（例: "8b", "32b-a3b"）、\`huggingface_urls\` は Hugging Face のモデルページの URL。各フィールドの説明と生成日時は JSON の \`fields\` と \`generated_at\` にある。

## 全文 (Full content)

- [日本語版 全文](${SITE_URL}/llms-full.txt): 日本語LLM・評価ベンチマーク一覧の全文（日本語）
- [English full text](${SITE_URL}/en/llms-full.txt): Full overview of Japanese LLMs and benchmarks (English)
- [Texte intégral en français](${SITE_URL}/fr/llms-full.txt): Aperçu complet des LLM japonais (français)

## Web 版 (Web pages)

- [日本語版](${SITE_URL}/)
- [English version](${SITE_URL}/en/)
- [Version française](${SITE_URL}/fr/)
`

export const GITHUB_ONLY_BLOCK = /<!-- github-only:start -->[\s\S]*?<!-- github-only:end -->\n?/g

function resolveIncludes(content: string, srcDir: string): string {
  return content.replace(/<!--@include:\s*@\/(.+?)\s*-->/g, (_, path: string) =>
    readFileSync(resolve(srcDir, path), 'utf-8')
  )
}

function cleanForLlms(content: string): string {
  return (
    content
      // Web 版への誘導ブロック（GitHub 閲覧時のみ表示）はプレーンテキストでは不要
      .replace(GITHUB_ONLY_BLOCK, '')
      .replace(/^\[\[toc\]\]\n?/gm, '')
      .replace(/^:::\s*details.*$\n?/gm, '')
      .replace(/^:::\s*\w+\s+(.+)$/gm, '**$1**')
      .replace(/^:::\s*$\n?/gm, '')
      .replace(/<a id="[^"]*"><\/a>\s*/g, '')
      .replace(/\n{3,}/g, '\n\n')
      .trim() + '\n'
  )
}

export function generateLlmsTxt(siteConfig: SiteConfig): void {
  const { srcDir, outDir } = siteConfig
  writeFileSync(resolve(outDir, 'llms.txt'), INDEX)
  for (const { src, out, dataNote } of SOURCES) {
    const raw = readFileSync(resolve(srcDir, src), 'utf-8')
    const outPath = resolve(outDir, out)
    mkdirSync(dirname(outPath), { recursive: true })
    const text = cleanForLlms(resolveIncludes(raw, srcDir))
    // 最初の見出しの直後に構造化データへの案内を入れる
    writeFileSync(outPath, text.replace(/^(# .*\n)/, `$1\n${dataNote}\n\n`))
  }
}
