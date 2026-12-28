---
paths:
  - "README.md"
  - "en/README.md"
  - "fr/README.md"
---

# Model Addition Guidelines

## Section Selection (Most Important)

Placement has **two levels**: choose the `###` section by training approach, then the `####` subsection by domain (汎用 vs ドメイン特化型). Stopping after the first level is the most common placement mistake.

### Level 1: training approach (`###`)

Models are classified into sections based on training approach. **Evidence is required for classification.**

| Section | Criteria |
|---------|----------|
| スクラッチ学習モデル | Models pre-trained from scratch on Japanese data |
| 海外モデルに日本語で継続事前学習を行ったモデル | **Clear evidence** of continual pre-training on Japanese data (e.g., "Pre-training", "Continual pre-training", "Additional pre-training" in documentation) |
| 海外モデルに日本語で事後学習を行ったモデル（継続事前学習なし、または詳細不明） | Post-training only (SFT/DPO/RL), no continual pre-training, OR **training details unknown** |

**Critical Rules:**
- **When in doubt, use "事後学習のみ、または詳細不明"** - Do NOT assume continual pre-training without evidence
- Check HuggingFace README for explicit statements about training methodology
- "Optimized for Japanese" or "Japanese chat model" alone is NOT evidence of continual pre-training
- Models derived from Japanese continual pre-training models (e.g., Swallow, ELYZA) belong in 継続事前学習 section

### Level 2: 汎用 vs ドメイン特化型 (`####`)

Every main generative `###` section (スクラッチ学習モデル / 継続事前学習 / 事後学習のみ, and テキストからの画像生成) is split into `#### 汎用` and `#### ドメイン特化型`. Both levels must be decided before writing the row.

- **A domain focus overrides the base-model family.** A model built from a Japanese base (LLM-jp-4, PLaMo, ...) but trained or intended mainly for one domain (医療 / 金融 / 学術・科学 / 法務 / 対話 / ビジネス など) belongs in ドメイン特化型, not 汎用. Precedent: `sci-llm-jp-4-8b-thinking` (base `llm-jp-4-8b-base`, continual pre-training on academic texts) → スクラッチ学習モデル > ドメイン特化型, alongside SIP-med-LLM (医療) and PLaMo 3.0 Fin (金融).
- **The ドメイン特化型 tables have a `ドメイン` column.** A row with nothing to put there, or one that does not fit the target table's header, is in the wrong subsection.
- Reuse the domain labels already in the file (JA `医療` / `金融` / `学術` / `対話` / `ビジネス`; EN `Medical` / `Finance` / `Science` / `Dialog` / `Business`; FR `Médical` / `Finance` / `Science` / `Dialogue` / `Affaires`).

Before inserting, run `grep -n '^### \|^#### ' README.md`, read the target table's header row, and only then place the model. Do not pick the section from a nearby model name alone.

## Non-generative (encoder / embedding) models

Encoder / embedding models (BERT, RoBERTa, DeBERTa, ELECTRA, LUKE, BigBird, ModernBERT, **LayoutLM / LayoutLMv2 / LayoutLMv3**, etc.) do **NOT** belong in the generative LLM sections above. They go in the **autoencoding (エンコーダ) section**, which is split into 汎用 and ドメイン特化型.

- Within 汎用, place a new model next to its **architecture family** (e.g., a new LayoutLM variant directly after the existing LayoutLM entry), following the section's existing grouping rather than strict size ordering.
- The table columns differ from the generative tables: `モデル | アーキテクチャ | 最大トークン長 | 学習テキスト | 開発元 | ライセンス | 公開`.
- **最大トークン長 gotcha**: RoBERTa-based models report `max_position_embeddings` with a +2 offset (e.g., `514` → effective **512**). Write the effective length, matching sibling rows.

## Architecture Reference Paper — add alongside the model (easy to forget)

Adding a model and adding its **base architecture's foundational paper** are **one task, not two**. Whenever you add a model, check whether its architecture already has a row in `parts/references_model.md`; if the paper is missing, **add it in the same change** without waiting to be asked.

- Example: adding `layoutlmv3-japanese-preview` requires a **LayoutLMv3** row in `references_model.md`. If absent, add the paper too — do not stop at the model row.
- Only the **architecture / method paper** belongs there (e.g., LayoutLMv3, Qwen3, ModernBERT), NOT every individual Japanese model. A new model whose architecture is already listed needs no reference addition.
- For the references row format/ordering, see `references-addition.md`.

## Training Data Column

| Situation | What to write |
|-----------|---------------|
| Training data/method is documented | Specific datasets, methods (e.g., "SFT: dataset-name", "事前学習: corpus-name") |
| Training data/method is unknown | 「不明」(JA) / "Undisclosed" (EN) / "Non divulgué" (FR) |
| **Do NOT write** | Descriptive phrases like "日本語に最適化されたモデル" - this is not training data |

## License Column

Write the official license name (e.g., "Apache 2.0", "Llama 3 Community License", "Sarashina Model NonCommercial License").

**License caveats — add a footnote when the model card restricts use beyond what the license suggests.** Permissive licenses (Apache 2.0, MIT, etc.) imply commercial use is allowed, but model cards often add restrictions in their Limitations / Disclaimers / 利用上の注意 sections (e.g., research-only, no clinical use, contact developer for commercial use). When this gap exists, write the license normally and append a footnote noting the discrepancy.

**How to check:**
- Before adding, scan the model card for sections titled Limitations, Disclaimers, Use Restrictions, 利用上の注意, 制限事項, ご利用にあたって, etc.
- Look for phrases like "研究開発目的のみ", "research and development purposes only", "not for commercial use", "実臨床での利用は推奨しない", "商用利用には連絡が必要"
- For footnote style, mirror an existing `[^n]` footnote in the file.

## Information Verification Checklist

1. **HuggingFace Model tree** (right sidebar): **Authoritative source for `base_model`**. Always check this BEFORE relying on prose in the model card.
2. **HuggingFace config.json**: Parameter count, context length (`max_position_embeddings`)
3. **HuggingFace README**: Training methodology, license, **and Limitations/Disclaimers sections** (cross-check base model against Model tree; check for use restrictions that may warrant a license footnote)
4. **Official announcement/blog**: Release year, developer, training details
5. **LICENSE file**: Full official license name (e.g., "LFM Open License v1.0", not "lfm1.0")

**Base model verification**: Model card prose may list multiple models (e.g., "based on A and B" / "AおよびBをもとに開発") as acknowledgment, even when only one is the technical base. The HuggingFace Model tree's `base_model` field is the structured ground truth — trust it over prose. If the Model tree is gated/inaccessible, ask the user for a screenshot rather than guessing.

**Cross-source verification**: When numeric values (e.g., token counts) appear in multiple sources, always cross-check. HuggingFace READMEs may contain approximations or unit errors (e.g., "~1.8B tokens" vs actual "1.8億トークン" = 0.18B). Prefer official blog posts or papers for precise numbers.

**Press release scope check**: Press releases often describe a model family (e.g., 32B + 8B). Training details quoted from a press release may apply only to the flagship variant. Match each claim to the specific size/variant being added.

**WebFetch summary caveats**: WebFetch returns AI-summarized text that may flatten "based on (acknowledgment)" into "merged/fine-tuned from", conflate future plans with applied techniques, or drop tense. When a summary mentions "merged", "based on multiple", or any training method, re-fetch with a quote-only prompt or read the page directly.
