# 日本語LLMまとめ
[ [**English**](./en/) | [**Français**](./fr/) | 日本語 ]

<!-- github-only:start -->

> [!IMPORTANT]
> **📖 より読みやすいWeb版をご利用ください**
>
> このREADMEの内容は、**[llm-jp.github.io/awesome-japanese-llm](https://llm-jp.github.io/awesome-japanese-llm)** でより見やすい形式でご覧いただけます。表の表示崩れやレイアウトの問題を防ぐため、Web版の閲覧を推奨いたします。

<!-- github-only:end -->

この記事は、一般公開されている日本語LLM（日本語を中心に学習されたLLM）および日本語LLM評価ベンチマークに関する情報をまとめたものです。情報は、有志により収集されており、その一部は論文や公開されているリソースなどから引用しています。

::: warning 以下の点について、あらかじめご理解とご了承をお願いいたします
1. 本記事の内容は、完全性や正確性を保証するものではありません。これらの情報は予告なく変更されることがあり、また最新の情報を常に提供できるとは限りません。
2. 一部の情報は、推測や個々の利用者の解釈にもとづくものである場合があります。そのため、全ての読者にとって必ずしも正確であるとは限りません。
3. 本記事に記載されているモデルの多くは、MIT や Apache-2.0 といったオープンソースライセンスが適用されています。しかしながら、**一部のモデルには、非営利限定のライセンス（例：CC BY-NC-SA 4.0）や開発元特有のライセンスが適応されており、これらは必ずしもオープンソースとは言えない可能性がある**点にご注意ください。
4. 個人が開発したモデルに関する記述では、作成者の敬称は省略させていただいております。
:::

この記事の管理は GitHub で行っています。記事の間違いを発見した場合、あるいはモデルの追加提案を行いたい場合は、[GitHub Issues](https://github.com/llm-jp/awesome-japanese-llm/issues) 経由で報告していただけますと幸いです。

モデル一覧は機械可読な形式（[JSON](https://llm-jp.github.io/awesome-japanese-llm/models.json) / [CSV](https://llm-jp.github.io/awesome-japanese-llm/models.csv)）でも取得できます。この記事の表からサイトのビルド時に自動生成しているもので、モデル名・開発元・パラメータ数・ライセンス・公開年・Hugging Face の URL などを項目ごとに扱えます。

::: details 目次 {open}
[[toc]]
:::

<a id="generative"></a>
## テキスト生成に主に使うモデル

*画像を含むテキスト生成モデルは[こちら](#multimodal-text-generation)*

<a id="full-scratch-models"></a>
### スクラッチ学習モデル

<a id="generative-scratch-general"></a>
#### 汎用

|    | 公開年 |  アーキテクチャ  |  入出力で扱える<br>トークン数  |  学習テキスト  |  開発元  | ライセンス / 利用規約 |
|:---|:---:|:---:|:---:|:---:|:---:|:---:|
| [Sarashina2-8x70B](https://www.sbintuitions.co.jp/news/press/20241108_01/) | 2024 | MoE<br>([8x70b (**465b**)](https://huggingface.co/sbintuitions/sarashina2-8x70b)) | 8,192 | Sarashina2 (70B) に対して Sparse Upcycling で学習 | SB Intuitions | Sarashina Model NonCommercial License |
| [LLM-jp-3 172B](https://www.nii.ac.jp/news/release/2024/1224.html) | 2024 | Llama<br>([**172b**](https://huggingface.co/llm-jp/llm-jp-3-172b), [**172b**-instruct2](https://huggingface.co/llm-jp/llm-jp-3-172b-instruct2), [**172b**-instruct3](https://huggingface.co/llm-jp/llm-jp-3-172b-instruct3)) | 4,096 | 事前学習: [llm-jp-corpus-v3](https://gitlab.llm-jp.nii.ac.jp/datasets/llm-jp-corpus-v3)<br>(計 **2.1T** トークン)<br>Instruction Tuning: [ichikara-instruction](https://liat-aip.sakura.ne.jp/wp/llm%E3%81%AE%E3%81%9F%E3%82%81%E3%81%AE%E6%97%A5%E6%9C%AC%E8%AA%9E%E3%82%A4%E3%83%B3%E3%82%B9%E3%83%88%E3%83%A9%E3%82%AF%E3%82%B7%E3%83%A7%E3%83%B3%E3%83%87%E3%83%BC%E3%82%BF%E4%BD%9C%E6%88%90/), [AnswerCarefully Dataset](https://llmc.nii.ac.jp/answercarefully-dataset/), [magpie-sft-v1.0](https://huggingface.co/datasets/llm-jp/magpie-sft-v1.0), Daring-Anteater, FLAN, ichikara-instruction-format, AutoMultiTurnByCalm3-22B, ramdom-to-fixed-multiturn-Calm3, wizardlm8x22b-logical-math-coding-sft-ja, wizardlm8x22b-logical-math-coding-sft_additional-ja, Synthetic-JP-EN-Coding-Dataset-567k<br>DPO (instruct3 only): [aya-ja-evol-inst](https://huggingface.co/datasets/llm-jp/aya-ja-evol-inst), [ac-self-inst](https://huggingface.co/datasets/llm-jp/ac-self-inst) | 大規模言語モデル研究開発センター | 事前学習済みモデル: LLM-jp-3 172B Terms of Use<br>事後学習済みモデル: llm-jp-3-172b-instruct3利用許諾契約 |
| [LLM-jp-3 172B beta2](https://llmc.nii.ac.jp/topics/llm-jp-3-172b-beta2/) | 2024 | Llama<br>([**172b**-beta2](https://huggingface.co/llm-jp/llm-jp-3-172b-beta2), [**172b**-beta2-instruct2](https://huggingface.co/llm-jp/llm-jp-3-172b-beta2-instruct2)) | 4,096 | 事前学習: [llm-jp-corpus-v3](https://gitlab.llm-jp.nii.ac.jp/datasets/llm-jp-corpus-v3)の一部<br>(計 **1.4T** トークン)<br>Instruction Tuning: [ichikara-instruction](https://liat-aip.sakura.ne.jp/wp/llm%E3%81%AE%E3%81%9F%E3%82%81%E3%81%AE%E6%97%A5%E6%9C%AC%E8%AA%9E%E3%82%A4%E3%83%B3%E3%82%B9%E3%83%88%E3%83%A9%E3%82%AF%E3%82%B7%E3%83%A7%E3%83%B3%E3%83%87%E3%83%BC%E3%82%BF%E4%BD%9C%E6%88%90/), [AnswerCarefully Dataset](https://llmc.nii.ac.jp/answercarefully-dataset/), [magpie-sft-v1.0](https://huggingface.co/datasets/llm-jp/magpie-sft-v1.0), Daring-Anteater, FLAN, ichikara-instruction-format, AutoMultiTurnByCalm3-22B, ramdom-to-fixed-multiturn-Calm3, wizardlm8x22b-logical-math-coding-sft-ja, wizardlm8x22b-logical-math-coding-sft_additional-ja, Synthetic-JP-EN-Coding-Dataset-567k | 大規模言語モデル研究開発センター | LLM-jp-3 172B beta2 Terms of Use |
| [LLM-jp-3 172B beta1](https://www.nii.ac.jp/news/release/2024/0917.html) | 2024 | Llama<br>([**172b**-beta1](https://huggingface.co/llm-jp/llm-jp-3-172b-beta1), [**172b**-beta1-instruct](https://huggingface.co/llm-jp/llm-jp-3-172b-beta1-instruct)) | 4,096 | 事前学習: [llm-jp-corpus-v3](https://gitlab.llm-jp.nii.ac.jp/datasets/llm-jp-corpus-v3)の一部<br>(計 **0.7T** トークン)<br>Instruction Tuning: [ichikara-instruction](https://liat-aip.sakura.ne.jp/wp/llm%E3%81%AE%E3%81%9F%E3%82%81%E3%81%AE%E6%97%A5%E6%9C%AC%E8%AA%9E%E3%82%A4%E3%83%B3%E3%82%B9%E3%83%88%E3%83%A9%E3%82%AF%E3%82%B7%E3%83%A7%E3%83%B3%E3%83%87%E3%83%BC%E3%82%BF%E4%BD%9C%E6%88%90/), [AnswerCarefully Dataset](https://llmc.nii.ac.jp/answercarefully-dataset/), Dolly Dataset, OASST1, OASST2, Aya Dataset, 	ichikara-instruction-format, Daring-Anteater, FLAN | 大規模言語モデル研究開発センター | LLM-jp-3 172B beta1 Terms of Use |
| [LLM-jp-3 172B alpha](https://llmc.nii.ac.jp/topics/llm-jp-3-172b-alpha1-alpha2/) | 2024 | Llama<br>([**172b**-alpha1](https://huggingface.co/llm-jp/llm-jp-3-172b-alpha1), [**172b**-alpha1-instruct](https://huggingface.co/llm-jp/llm-jp-3-172b-alpha1-instruct), [**172b**-alpha2](https://huggingface.co/llm-jp/llm-jp-3-172b-alpha2), [**172b**-alpha2-instruct](https://huggingface.co/llm-jp/llm-jp-3-172b-alpha2-instruct)) | 4,096 | 事前学習: [llm-jp-corpus-v3](https://gitlab.llm-jp.nii.ac.jp/datasets/llm-jp-corpus-v3)の一部<br>(alpha1: 計 **0.7T** トークン, alpha2: 計 **1.4T** トークン)<br>Instruction Tuning: [ichikara-instruction](https://liat-aip.sakura.ne.jp/wp/llm%E3%81%AE%E3%81%9F%E3%82%81%E3%81%AE%E6%97%A5%E6%9C%AC%E8%AA%9E%E3%82%A4%E3%83%B3%E3%82%B9%E3%83%88%E3%83%A9%E3%82%AF%E3%82%B7%E3%83%A7%E3%83%B3%E3%83%87%E3%83%BC%E3%82%BF%E4%BD%9C%E6%88%90/), [AnswerCarefully Dataset](https://llmc.nii.ac.jp/answercarefully-dataset/), Dolly Dataset, OASST1, OASST2, Aya Dataset, 	ichikara-instruction-format, Daring-Anteater, FLAN | 大規模言語モデル研究開発センター | Apache 2.0 |
| [Stockmark-2-100B-Instruct-beta](https://stockmark.co.jp/r-and-d/topics/20250318/) | 2025 | Llama<br>([**100B**-Instruct-beta](https://huggingface.co/stockmark/Stockmark-2-100B-Instruct-beta), [**100B**-Instruct-beta-AWQ](https://huggingface.co/stockmark/Stockmark-2-100B-Instruct-beta-AWQ)) | 4,096 | 事前学習: 計 **1.5T** トークン<br>Instruction Tuning<br>DPO | ストックマーク | MIT |
| [Stockmark-100b](https://stockmark.co.jp/r-and-d/topics/20240516/) | 2024 | Llama<br>([**100b**](https://huggingface.co/stockmark/stockmark-100b), [**100b**-instruct-v0.1](https://huggingface.co/stockmark/stockmark-100b-instruct-v0.1)) | 4,096 | 事前学習: RedPajama, 日本語 Wikipedia, Japanese mC4, Japanese CommonCrawl, 日本語特許, Stockmark Web Corpus<br>(計 **910B** トークン)<br>Instruction Tuning (LoRA): [ichikara-instruction](https://liat-aip.sakura.ne.jp/wp/llm%E3%81%AE%E3%81%9F%E3%82%81%E3%81%AE%E6%97%A5%E6%9C%AC%E8%AA%9E%E3%82%A4%E3%83%B3%E3%82%B9%E3%83%88%E3%83%A9%E3%82%AF%E3%82%B7%E3%83%A7%E3%83%B3%E3%83%87%E3%83%BC%E3%82%BF%E4%BD%9C%E6%88%90/) | ストックマーク | MIT |
| [PLaMo-100B-Pretrained](https://www.preferred.jp/ja/news/pr20241015/) | 2024 | Llama[^22]<br>([**100b**](https://huggingface.co/pfnet/plamo-100b)) | 4,096 | 事前学習: Japanese CommonCrawl, RefinedWeb, 独自のデータセット<br>(計: **2.0T** トークン) | Preferred Elements（現 Preferred Networks） | PLaMo Non-Commercial License |
| [LLM-jp-3.1](https://llmc.nii.ac.jp/llm-jp/blog/blog-887/) | 2025 | Llama/MoE<br>([8x13b (**73b**)](https://huggingface.co/llm-jp/llm-jp-3.1-8x13b), [8x13b (**73b**)-instruct4](https://huggingface.co/llm-jp/llm-jp-3.1-8x13b-instruct4), [**13b**](https://huggingface.co/llm-jp/llm-jp-3.1-13b), [**13b**-instruct4](https://huggingface.co/llm-jp/llm-jp-3.1-13b-instruct4), [**1.8b**](https://huggingface.co/llm-jp/llm-jp-3.1-1.8b), [**1.8b**-instruct4](https://huggingface.co/llm-jp/llm-jp-3.1-1.8b-instruct4)) | 4,096 | 事前学習: [llm-jp-corpus-v3](https://gitlab.llm-jp.nii.ac.jp/datasets/llm-jp-corpus-v3)<br>(計 **2.5T** トークン)<br>継続事前学習: インストラクション・レスポンスペア<br>(計 **90B** トークン)<br>SFT + DPO | 大規模言語モデル研究開発センター | Apache 2.0 |
| [LLM-jp-3 MoE](https://llmc.nii.ac.jp/llm-jp/blog/blog-603/) | 2025 | MoE<br>([8x1.8b (**9.3b**)](https://huggingface.co/llm-jp/llm-jp-3-8x1.8b), [8x1.8b (**9.3b**)-instruct2](https://huggingface.co/llm-jp/llm-jp-3-8x1.8b-instruct2), [8x1.8b (**9.3b**)-instruct3](https://huggingface.co/llm-jp/llm-jp-3-8x1.8b-instruct3), [8x13b (**73b**)](https://huggingface.co/llm-jp/llm-jp-3-8x13b), [8x13b (**73b**)-instruct2](https://huggingface.co/llm-jp/llm-jp-3-8x13b-instruct2), [8x13b (**73b**)-instruct3](https://huggingface.co/llm-jp/llm-jp-3-8x13b-instruct3)) | 4,096 | LLM-jp-3 (1.8b, 13b) に対して Drop-Upcycling で学習 | 大規模言語モデル研究開発センター | Apache 2.0 |
| [Sarashina2](https://www.sbintuitions.co.jp/news/press/20240614_01/) | 2024 | Llama<br>([**7b**](https://huggingface.co/sbintuitions/sarashina2-7b), [**13b**](https://huggingface.co/sbintuitions/sarashina2-13b), [**70b**](https://huggingface.co/sbintuitions/sarashina2-70b)) | 7b, 13b: 4,096<br>70b: 8,192 | 事前学習: Japanese Common Crawl, SlimPajama, StarCoder<br>(計 **2.1T** トークン) | SB Intuitions | MIT |
| [Sarashina1](https://www.sbintuitions.co.jp/news/press/20240614_01/) | 2024 | GPT-NeoX<br>([**7b**](https://huggingface.co/sbintuitions/sarashina1-7b), [**13b**](https://huggingface.co/sbintuitions/sarashina1-13b), [**65b**](https://huggingface.co/sbintuitions/sarashina1-65b)) | 2,048 | 事前学習: Japanese Common Crawl<br>(計 **1T** トークン) | SB Intuitions | MIT |
| [Tanuki-8×8B](https://weblab.t.u-tokyo.ac.jp/2024-08-30/) | 2024 | MoE (**47b**)<br>([v1.0](https://huggingface.co/weblab-GENIAC/Tanuki-8x8B-dpo-v1.0), [v1.0-AWQ](https://huggingface.co/team-hatakeyama-phase2/Tanuki-8x8B-dpo-v1.0-AWQ), [v1.0-GPTQ-4bit](https://huggingface.co/team-hatakeyama-phase2/Tanuki-8x8B-dpo-v1.0-GPTQ-4bit), [v1.0-GPTQ-8bit](https://huggingface.co/team-hatakeyama-phase2/Tanuki-8x8B-dpo-v1.0-GPTQ-8bit), [v1.0-GGUF](https://huggingface.co/team-hatakeyama-phase2/Tanuki-8x8B-dpo-v1.0-GGUF)) | 4,096 | 事前学習: 様々な Web 上のデータ, 合成データ（計 **1.7T** トークン）<br>SFT, DPO: 様々な合成データ [^19] | 松尾研LLM開発プロジェクト | Apache 2.0 |
| [LLM-jp-4 33B](https://llmc.nii.ac.jp/topics/post-2941/) | **2026** | Llama<br>([**33b**-base](https://huggingface.co/llm-jp/llm-jp-4-33b-base), [**33b**-thinking](https://huggingface.co/llm-jp/llm-jp-4-33b-thinking), [**33b**-thinking-gguf](https://huggingface.co/llm-jp/llm-jp-4-33b-thinking-gguf)) | **65,536** | 事前学習 + 中間学習: [llm-jp-corpus-v4.1](https://gitlab.llm-jp.nii.ac.jp/datasets/llm-jp-corpus-v4.1), [llm-jp-corpus-midtraining-v2](https://gitlab.llm-jp.nii.ac.jp/datasets/llm-jp-corpus-midtraining-v2)<br>(計 **11.7T** トークン)<br>SFT: [llm-jp-4-thinking-sft-data](https://huggingface.co/datasets/llm-jp/llm-jp-4-thinking-sft-data)<br>DPO: [llm-jp-4-33b-thinking-dpo-data](https://huggingface.co/datasets/llm-jp/llm-jp-4-33b-thinking-dpo-data) | 大規模言語モデル研究開発センター | Apache 2.0 |
| [LLM-jp-4.1 33B](https://llmc.nii.ac.jp/topics/llm-jp-4-1/) | **2026** | Llama<br>([**33b**-thinking](https://huggingface.co/llm-jp/llm-jp-4.1-33b-thinking), [**33b**-thinking-gguf](https://huggingface.co/llm-jp/llm-jp-4.1-33b-thinking-gguf)) | **65,536** | LLM-jp-4 33B に対し事後学習<br>SFT: [llm-jp-4.1-thinking-sft-data](https://huggingface.co/datasets/llm-jp/llm-jp-4.1-thinking-sft-data)<br>DPO: [llm-jp-4.1-33b-thinking-dpo-data](https://huggingface.co/datasets/llm-jp/llm-jp-4.1-33b-thinking-dpo-data) | 大規模言語モデル研究開発センター | Apache 2.0 |
| [ELYZA-Thinking-1.0-llm-jp-4-33b](https://elyza.ai/news/2026/10/02/rsiresearch) | **2026** | Llama<br>([**33b**](https://huggingface.co/elyza/ELYZA-Thinking-1.0-llm-jp-4-33b)) | **65,536** | llm-jp-4-33b-base に対し中間学習、SFT、RLVR を実施<br>中間学習: 数学・コード・STEM問題の日本語化、エージェントデータの日本語化<br>SFT: 思考過程付き合成データ、複雑な指示データ、日本語 Wikipedia・Wikidata からの知識データ<br>RLVR: 数学・コード・日本語知識・複雑な指示追従・ツール利用の検証可能問題 | ELYZA | Apache 2.0 |
| [LLM-jp-4 32B-A3B](https://www.nii.ac.jp/news/release/2026/0403.html) | **2026** | Qwen3 MoE<br>([**32b-a3b**-base](https://huggingface.co/llm-jp/llm-jp-4-32b-a3b-base), [**32b-a3b**-thinking](https://huggingface.co/llm-jp/llm-jp-4-32b-a3b-thinking), [**32b-a3b**-thinking-gguf](https://huggingface.co/llm-jp/llm-jp-4-32b-a3b-thinking-gguf)) | **65,536** | 事前学習 + 中間学習: [llm-jp-corpus-v4.1](https://gitlab.llm-jp.nii.ac.jp/datasets/llm-jp-corpus-v4.1), [llm-jp-corpus-midtraining-v2](https://gitlab.llm-jp.nii.ac.jp/datasets/llm-jp-corpus-midtraining-v2)<br>(計 **11.7T** トークン)<br>SFT: [llm-jp-4-thinking-sft-data](https://huggingface.co/datasets/llm-jp/llm-jp-4-thinking-sft-data)<br>DPO: [llm-jp-4-32b-a3b-thinking-dpo-data](https://huggingface.co/datasets/llm-jp/llm-jp-4-32b-a3b-thinking-dpo-data) | 大規模言語モデル研究開発センター | Apache 2.0 |
| [LLM-jp-4.1 32B-A3B](https://llmc.nii.ac.jp/topics/llm-jp-4-1/) | **2026** | Qwen3 MoE<br>([**32b-a3b**-thinking](https://huggingface.co/llm-jp/llm-jp-4.1-32b-a3b-thinking), [**32b-a3b**-thinking-gguf](https://huggingface.co/llm-jp/llm-jp-4.1-32b-a3b-thinking-gguf)) | **65,536** | LLM-jp-4 32B-A3B に対し事後学習<br>SFT: [llm-jp-4.1-thinking-sft-data](https://huggingface.co/datasets/llm-jp/llm-jp-4.1-thinking-sft-data)<br>DPO: [llm-jp-4.1-32b-a3b-thinking-dpo-data](https://huggingface.co/datasets/llm-jp/llm-jp-4.1-32b-a3b-thinking-dpo-data) | 大規模言語モデル研究開発センター | Apache 2.0 |
| [ELYZA-Thinking-1.0-llm-jp-4-32b-a3b](https://elyza.ai/news/2026/10/02/rsiresearch) | **2026** | Qwen3 MoE<br>([**32b-a3b**](https://huggingface.co/elyza/ELYZA-Thinking-1.0-llm-jp-4-32b-a3b)) | **65,536** | llm-jp-4-32b-a3b-base に対し中間学習、SFT、RLVR を実施<br>中間学習: 数学・コード・STEM問題の日本語化、エージェントデータの日本語化<br>SFT: 思考過程付き合成データ、複雑な指示データ、日本語 Wikipedia・Wikidata からの知識データ<br>RLVR: 数学・コード・日本語知識・複雑な指示追従・ツール利用の検証可能問題 | ELYZA | Apache 2.0 |
| [llm-jp-4-kappa](https://third-intelligence.com/ja/posts/kappa-v01-reasoning-post-training) | **2026** | Qwen3 MoE<br>([**32b-a3b**-v0.1](https://huggingface.co/third-intelligence/llm-jp-4-kappa-32b-a3b-v0.1)) | **65,536** | LLM-jp-4 32B-A3B (thinking) に対して以下を実施<br>SFT: [Nemotron-Cascade-2-SFT-Data](https://huggingface.co/datasets/nvidia/Nemotron-Cascade-2-SFT-Data), [OpenMathReasoning](https://huggingface.co/datasets/nvidia/OpenMathReasoning), [OpenCodeReasoning](https://huggingface.co/datasets/nvidia/OpenCodeReasoning), [Nemotron-SFT-Competitive-Programming-v2](https://huggingface.co/datasets/nvidia/Nemotron-SFT-Competitive-Programming-v2), [llm-jp-4-thinking-sft-data](https://huggingface.co/datasets/llm-jp/llm-jp-4-thinking-sft-data) など (計 **443,747** 件)<br>GRPO (数学): [AceReason-Math](https://huggingface.co/datasets/nvidia/AceReason-Math) から選別した 10,999 問<br>GRPO (コード): [SYNTHETIC-2](https://huggingface.co/datasets/PrimeIntellect/SYNTHETIC-2) から選別した約 3.1k 件 | Third Intelligence | Apache 2.0[^29] |
| [edama-petit-0.1-31b-a3b](https://third-intelligence.com/ja/posts/edama-petit-0-1-31b-a3b-release) | **2026** | Mamba-2 Hybrid<br>(Nemotron 3 Nano ベース, [**31b**-a3b](https://huggingface.co/third-intelligence/edama-petit-0.1-31b-a3b), [**31b**-a3b-fp8](https://huggingface.co/third-intelligence/edama-petit-0.1-31b-a3b-fp8), [**31b**-a3b-nvfp4](https://huggingface.co/third-intelligence/edama-petit-0.1-31b-a3b-nvfp4), [**31b**-a3b-gguf](https://huggingface.co/third-intelligence/edama-petit-0.1-31b-a3b-gguf), [**31b**-a3b-mlx](https://huggingface.co/third-intelligence/edama-petit-0.1-31b-a3b-mlx)) | **65,536** | 事前学習: 日本語・英語を中心とした公開コーパス、学術論文、ソースコードなど (計 **10.18T** トークン)<br>SFT + RL (計 **1,000万** 回以上の解答生成) | Third Intelligence | Apache 2.0[^38] |
| [PLaMo 3](https://tech.preferred.jp/ja/blog/plamo_3_8b_31b/) | 2025 | Gemma ベースのアーキテクチャ<br>([**2b**-base](https://huggingface.co/pfnet/plamo-3-nict-2b-base), [**8b**-base](https://huggingface.co/pfnet/plamo-3-nict-8b-base), [**31b**-base](https://huggingface.co/pfnet/plamo-3-nict-31b-base)) | 4,096 | 事前学習: 英語、日本語、コード、多言語<br>(2b: **200B** トークン, 8b: **1T** トークン, 31b: **3T** トークン) | Preferred Networks | PLaMo community license |
| [Way-PLaMo-3-8b-chat](https://huggingface.co/WayBob/Way-sft-plamo-3-8b-chat) | 2025 | PLaMo 3ベース ([**8b**-chat](https://huggingface.co/WayBob/Way-sft-plamo-3-8b-chat)) | 4,096 | Instruction Following SFT: [Alpaca](https://huggingface.co/datasets/yahma/alpaca-cleaned) (51.7K), [Dolly-15k-ja](https://huggingface.co/datasets/kunishou/databricks-dolly-15k-ja) (15K) | 個人 (WayBob) | PLaMo community license |
| [CyberAgentLM3 (CALM3)](https://www.cyberagent.co.jp/news/detail/id=30463) | 2024 | Llama<br>([**22b**-chat](https://huggingface.co/cyberagent/calm3-22b-chat), [**22b**-chat-selfimprove-experimental](https://huggingface.co/cyberagent/calm3-22b-chat-selfimprove-experimental)) | **16,384** | 不明<br>(計 **2.0T** トークン) | サイバーエージェント | Apache 2.0 |
| [LLM-jp-3 13B instruct3](https://llmc.nii.ac.jp/topics/post-513/) | 2025 | Llama<br>([150m](https://huggingface.co/llm-jp/llm-jp-3-150m), [150m-instruct2](https://huggingface.co/llm-jp/llm-jp-3-150m-instruct2), [150m-instruct3](https://huggingface.co/llm-jp/llm-jp-3-150m-instruct3), [440m](https://huggingface.co/llm-jp/llm-jp-3-440m), [440m-instruct2](https://huggingface.co/llm-jp/llm-jp-3-440m-instruct2), [440m-instruct3](https://huggingface.co/llm-jp/llm-jp-3-440m-instruct3), [980m](https://huggingface.co/llm-jp/llm-jp-3-980m), [980m-instruct2](https://huggingface.co/llm-jp/llm-jp-3-980m-instruct2), [980m-instruct3](https://huggingface.co/llm-jp/llm-jp-3-980m-instruct3), [**1.8b**-instrcut2](https://huggingface.co/llm-jp/llm-jp-3-1.8b-instruct2), [**1.8b**-instruct3](https://huggingface.co/llm-jp/llm-jp-3-1.8b-instruct3), [**3.7b**-instruct2](https://huggingface.co/llm-jp/llm-jp-3-3.7b-instruct2), [**3.7b**-instruct3](https://huggingface.co/llm-jp/llm-jp-3-3.7b-instruct3), [**7.2b**-instruct2](https://huggingface.co/llm-jp/llm-jp-3-7.2b-instruct2), [**7.2b**-instruct3](https://huggingface.co/llm-jp/llm-jp-3-7.2b-instruct3), [**13b**-instruct2](https://huggingface.co/llm-jp/llm-jp-3-13b-instruct2), [**13b**-instruct3](https://huggingface.co/llm-jp/llm-jp-3-13b-instruct3)) | 4,096 | 事前学習: [llm-jp-corpus-v3](https://gitlab.llm-jp.nii.ac.jp/datasets/llm-jp-corpus-v3)<br>(計 **2.1T** トークン)<br>Instruction Tuning: [ichikara-instruction](https://liat-aip.sakura.ne.jp/wp/llm%E3%81%AE%E3%81%9F%E3%82%81%E3%81%AE%E6%97%A5%E6%9C%AC%E8%AA%9E%E3%82%A4%E3%83%B3%E3%82%B9%E3%83%88%E3%83%A9%E3%82%AF%E3%82%B7%E3%83%A7%E3%83%B3%E3%83%87%E3%83%BC%E3%82%BF%E4%BD%9C%E6%88%90/), [AnswerCarefully Dataset](https://llmc.nii.ac.jp/answercarefully-dataset/), [magpie-sft-v1.0](https://huggingface.co/datasets/llm-jp/magpie-sft-v1.0), Daring-Anteater, FLAN, ichikara-instruction-format, AutoMultiTurnByCalm3-22B, ramdom-to-fixed-multiturn-Calm3, wizardlm8x22b-logical-math-coding-sft-ja, Synthetic-JP-EN-Coding-Dataset-567k<br>DPO (instruct3 only): [aya-ja-evol-inst](https://huggingface.co/datasets/llm-jp/aya-ja-evol-inst), [ac-self-inst](https://huggingface.co/datasets/llm-jp/ac-self-inst) | 大規模言語モデル研究開発センター | Apache 2.0 |
| [LLM-jp-3 13B](https://llmc.nii.ac.jp/topics/post-707/) | 2024 | Llama<br>([**1.8b**](https://huggingface.co/llm-jp/llm-jp-3-1.8b), [**1.8b**-instruct](https://huggingface.co/llm-jp/llm-jp-3-1.8b-instruct), [**3.7b**](https://huggingface.co/llm-jp/llm-jp-3-3.7b), [**3.7b**-instruct](https://huggingface.co/llm-jp/llm-jp-3-3.7b-instruct), [**7.2b**](https://huggingface.co/llm-jp/llm-jp-3-7.2b), [**7.2b**-instruct](https://huggingface.co/llm-jp/llm-jp-3-7.2b-instruct), [**13b**](https://huggingface.co/llm-jp/llm-jp-3-13b), [**13b**-instruct](https://huggingface.co/llm-jp/llm-jp-3-13b-instruct)) | 4,096 | 事前学習: [llm-jp-corpus-v3](https://gitlab.llm-jp.nii.ac.jp/datasets/llm-jp-corpus-v3)<br>(計 **2.1T** トークン)<br>Instruction Tuning: [ichikara-instruction](https://liat-aip.sakura.ne.jp/wp/llm%E3%81%AE%E3%81%9F%E3%82%81%E3%81%AE%E6%97%A5%E6%9C%AC%E8%AA%9E%E3%82%A4%E3%83%B3%E3%82%B9%E3%83%88%E3%83%A9%E3%82%AF%E3%82%B7%E3%83%A7%E3%83%B3%E3%83%87%E3%83%BC%E3%82%BF%E4%BD%9C%E6%88%90/), [AnswerCarefully Dataset](https://llmc.nii.ac.jp/answercarefully-dataset/), FLAN, 	ichikara-instruction-format, AutoMultiTurnByCalm3-22B, ramdom-to-fixed-multiturn-Calm3, wizardlm8x22b-logical-math-coding-sft_additional-ja, Synthetic-JP-EN-Coding-Dataset-567k | 大規模言語モデル研究開発センター | Apache 2.0 |
| [llm-jp-3-3.7b-instruct-EZO](https://huggingface.co/AXCXEPT/llm-jp-3-3.7b-instruct-EZO-Common) | 2024 | Llama<br>([**3.7b**-instruct-EZO-Common](https://huggingface.co/AXCXEPT/llm-jp-3-3.7b-instruct-EZO-Common), [**3.7b**-instruct-EZO-Humanities](https://huggingface.co/AXCXEPT/llm-jp-3-3.7b-instruct-EZO-Humanities)) | 4,096 | LLM-jp-3 (3.7B) に対して追加学習 | Axcxept | Apache 2.0 |
| [LLM-jp-13B v2.0](https://www.nii.ac.jp/news/release/2024/0430.html) | 2024 | Llama<br>([**13b**-v2.0](https://huggingface.co/llm-jp/llm-jp-13b-v2.0), [**13b**-instruct-full-dolly-ichikara_004_001_single-oasst-oasst2-v2.0](https://huggingface.co/llm-jp/llm-jp-13b-instruct-full-dolly-ichikara_004_001_single-oasst-oasst2-v2.0), [**13b**-instruct-full-ac_001-dolly-ichikara_004_001_single-oasst-oasst2-v2.0](https://huggingface.co/llm-jp/llm-jp-13b-instruct-full-ac_001-dolly-ichikara_004_001_single-oasst-oasst2-v2.0), [**13b**-instruct-full-ac_001_16x-dolly-ichikara_004_001_single-oasst-oasst2-v2.0](https://huggingface.co/llm-jp/llm-jp-13b-instruct-full-ac_001_16x-dolly-ichikara_004_001_single-oasst-oasst2-v2.0)) | 4,096 | 事前学習: [llm-jp-corpus-v2](https://gitlab.llm-jp.nii.ac.jp/datasets/llm-jp-corpus-v2)<br>(計 **260B** トークン)<br>Instruction Tuning: [ichikara-instruction](https://liat-aip.sakura.ne.jp/wp/llm%E3%81%AE%E3%81%9F%E3%82%81%E3%81%AE%E6%97%A5%E6%9C%AC%E8%AA%9E%E3%82%A4%E3%83%B3%E3%82%B9%E3%83%88%E3%83%A9%E3%82%AF%E3%82%B7%E3%83%A7%E3%83%B3%E3%83%87%E3%83%BC%E3%82%BF%E4%BD%9C%E6%88%90/), [AnswerCarefully Dataset](https://llmc.nii.ac.jp/answercarefully-dataset/), Dolly Dataset, OASST1, OASST2 | LLM-jp | Apache 2.0 |
| [Fugaku-LLM](https://pr.fujitsu.com/jp/news/2024/05/10.html) | 2024 | GPT<br>([**13B**](https://huggingface.co/Fugaku-LLM/Fugaku-LLM-13B), [**13B**-instruct](https://huggingface.co/Fugaku-LLM/Fugaku-LLM-13B-instruct), [**13B**-instruct-gguf](https://huggingface.co/Fugaku-LLM/Fugaku-LLM-13B-instruct-gguf)) | 2,048 | 事前学習: 独自<br>Instruction Tuning: OASST1, Dolly Dataset, GSM8K | 東工大（現 東京科学大学）, 東北大, 富士通, 理研, 名大, サイバーエージェント, Kotoba Technologies | Fugaku-LLM Terms of Use |
| [LLM-jp-13B v1.1](https://llmc.nii.ac.jp/topics/post-521/) | 2024 | GPT<br>([**13b**-instruct-lora-dolly_en-dolly_ja-ichikara_003_001-oasst_en-oasst_ja-v1.1](https://huggingface.co/llm-jp/llm-jp-13b-instruct-lora-dolly_en-dolly_ja-ichikara_003_001-oasst_en-oasst_ja-v1.1), [**13b**-instruct-full-dolly_en-dolly_ja-ichikara_003_001-oasst_en-oasst_ja-v1.1](https://huggingface.co/llm-jp/llm-jp-13b-instruct-full-dolly_en-dolly_ja-ichikara_003_001-oasst_en-oasst_ja-v1.1), [**13b**-dpo-lora-hh_rlhf_ja-v1.1](https://huggingface.co/llm-jp/llm-jp-13b-dpo-lora-hh_rlhf_ja-v1.1)) | 2,048 | Instruction Tuning (LoRA or Full-parameter FT): Dolly Dataset, OASST1, [ichikara-instruction](https://liat-aip.sakura.ne.jp/wp/llm%E3%81%AE%E3%81%9F%E3%82%81%E3%81%AE%E6%97%A5%E6%9C%AC%E8%AA%9E%E3%82%A4%E3%83%B3%E3%82%B9%E3%83%88%E3%83%A9%E3%82%AF%E3%82%B7%E3%83%A7%E3%83%B3%E3%83%87%E3%83%BC%E3%82%BF%E4%BD%9C%E6%88%90/)<br>DPO (LoRA): HH RLHF | LLM-jp | Apache 2.0 |
| [LLM-jp-13B](https://www.nii.ac.jp/news/release/2023/1020.html) | 2023 | GPT<br>([1.3b-v1.0](https://huggingface.co/llm-jp/llm-jp-1.3b-v1.0), [**13b**-v1.0](https://huggingface.co/llm-jp/llm-jp-13b-v1.0), [**13b**-instruct-full-jaster-v1.0](https://huggingface.co/llm-jp/llm-jp-13b-instruct-full-jaster-v1.0), [**13b**-instruct-full-jaster-dolly-oasst-v1.0](https://huggingface.co/llm-jp/llm-jp-13b-instruct-full-jaster-dolly-oasst-v1.0), [**13b**-instruct-full-dolly-oasst-v1.0](https://huggingface.co/llm-jp/llm-jp-13b-instruct-full-dolly-oasst-v1.0), [**13b**-instruct-lora-jaster-v1.0](https://huggingface.co/llm-jp/llm-jp-13b-instruct-lora-jaster-v1.0), [**13b**-instruct-lora-jaster-dolly-oasst-v1.0](https://huggingface.co/llm-jp/llm-jp-13b-instruct-lora-jaster-dolly-oasst-v1.0), [**13b**-instruct-lora-dolly-oasst-v1.0](https://huggingface.co/llm-jp/llm-jp-13b-instruct-lora-dolly-oasst-v1.0)) | 2,048 | 事前学習: [llm-jp-corpus](https://github.com/llm-jp/llm-jp-corpus) (Wikipedia, Japanese mC4, The Pile, Stack) (計 **300B** トークン)<br>Instruction Tuning (Full-parameter FT or LoRA): jaster, Dolly Dataset, OASST1 | LLM-jp | Apache 2.0 |
| [PLaMo-13B](https://www.preferred.jp/ja/news/pr20230928/) | 2023 | Llama[^1]<br>([**13b**](https://huggingface.co/pfnet/plamo-13b), [**13b**-instruct](https://huggingface.co/pfnet/plamo-13b-instruct), [**13b**-instruct-nc](https://huggingface.co/pfnet/plamo-13b-instruct-nc)) | base: 4,096<br>instruct, instruct-nc: 8,192 | 事前学習: C4, Project Gutenberg, RedPajama, 日本語 Wikipedia, Japanese mC4<br>(計 **1.5T** トークン)<br>Instruction Tuning: Dolly Dataset, HH RLHF, OASST1, llm-japanese-datasetのwikinews subset (NCモデルでは商用利用不可の Alpaca Dataset も含めて学習) | Preferred Networks | Apache 2.0<br>(NC モデルは CC BY-NC 4.0) |
| [Stockmark-13b](https://stockmark.co.jp/r-and-d/topics/20231027/) | 2023 | Llama<br>([**13b**](https://huggingface.co/stockmark/stockmark-13b), [**13b**-instruct](https://huggingface.co/stockmark/stockmark-13b-instruct)) | 2,048 | 事前学習: 日本語 Wikipedia、Japanese CC-100、Japanese mC4、Japanese CommonCrawl、日本語特許、Stockmark Web Corpus<br>(計 **220B** トークン)<br>Instruction Tuning (LoRA): [ichikara-instruction](https://liat-aip.sakura.ne.jp/wp/llm%E3%81%AE%E3%81%9F%E3%82%81%E3%81%AE%E6%97%A5%E6%9C%AC%E8%AA%9E%E3%82%A4%E3%83%B3%E3%82%B9%E3%83%88%E3%83%A9%E3%82%AF%E3%82%B7%E3%83%A7%E3%83%B3%E3%83%87%E3%83%BC%E3%82%BF%E4%BD%9C%E6%88%90/) | ストックマーク | baseモデル: MIT<br>instructモデル: CC BY-NC-SA 4.0 |
| [Weblab-10B](https://www.t.u-tokyo.ac.jp/press/pr2023-08-18-001) | 2023 | GPT-NeoX<br>([**10b**](https://huggingface.co/matsuo-lab/weblab-10b), [**10b**-instruction-sft](https://huggingface.co/matsuo-lab/weblab-10b-instruction-sft)) | 2,048 | Japanese mC4 + The Pile（計 **600B** トークン）<br>\*instruction-sft モデルは Alpaca Dataset, FLAN でファインチューニング | 東大 松尾・岩澤研 | CC BY-NC 4.0 |
| [LLM-jp-4 8B](https://www.nii.ac.jp/news/release/2026/0403.html) | **2026** | Llama<br>([**8b**-base](https://huggingface.co/llm-jp/llm-jp-4-8b-base), [**8b**-instruct](https://huggingface.co/llm-jp/llm-jp-4-8b-instruct), [**8b**-thinking](https://huggingface.co/llm-jp/llm-jp-4-8b-thinking), [**8b**-thinking-gguf](https://huggingface.co/llm-jp/llm-jp-4-8b-thinking-gguf)) | **65,536** | 事前学習 + 中間学習: [llm-jp-corpus-v4.1](https://gitlab.llm-jp.nii.ac.jp/datasets/llm-jp-corpus-v4.1), [llm-jp-corpus-midtraining-v2](https://gitlab.llm-jp.nii.ac.jp/datasets/llm-jp-corpus-midtraining-v2)<br>(計 **11.7T** トークン)<br>SFT: [llm-jp-4-thinking-sft-data](https://huggingface.co/datasets/llm-jp/llm-jp-4-thinking-sft-data)<br>DPO (thinking のみ): [llm-jp-4-8b-thinking-dpo-data](https://huggingface.co/datasets/llm-jp/llm-jp-4-8b-thinking-dpo-data) | 大規模言語モデル研究開発センター | Apache 2.0 |
| [LLM-jp-4.1 8B](https://llmc.nii.ac.jp/topics/llm-jp-4-1/) | **2026** | Llama<br>([**8b**-thinking](https://huggingface.co/llm-jp/llm-jp-4.1-8b-thinking), [**8b**-thinking-gguf](https://huggingface.co/llm-jp/llm-jp-4.1-8b-thinking-gguf)) | **65,536** | LLM-jp-4 8B に対し事後学習<br>SFT: [llm-jp-4.1-thinking-sft-data](https://huggingface.co/datasets/llm-jp/llm-jp-4.1-thinking-sft-data)<br>DPO: [llm-jp-4.1-8b-thinking-dpo-data](https://huggingface.co/datasets/llm-jp/llm-jp-4.1-8b-thinking-dpo-data) | 大規模言語モデル研究開発センター | Apache 2.0 |
| [LLM-jp-4.2 8B](https://llmc.nii.ac.jp/topics/llm-jp-4-2-8b/) | **2026** | Llama<br>([**8b**-thinking](https://huggingface.co/llm-jp/llm-jp-4.2-8b-thinking), [**8b**-thinking-fp8](https://huggingface.co/llm-jp/llm-jp-4.2-8b-thinking-FP8), [**8b**-thinking-gguf](https://huggingface.co/llm-jp/llm-jp-4.2-8b-thinking-GGUF)) | **65,536** | LLM-jp-4 8B に対し事後学習<br>SFT: [llm-jp-4.2-thinking-sft-data](https://huggingface.co/datasets/llm-jp/llm-jp-4.2-thinking-sft-data)<br>DPO: [llm-jp-4.2-8b-thinking-dpo-data](https://huggingface.co/datasets/llm-jp/llm-jp-4.2-8b-thinking-dpo-data)<br>RL: [llm-jp-4.2-8b-thinking-rl-data](https://huggingface.co/datasets/llm-jp/llm-jp-4.2-8b-thinking-rl-data)<br>モデルマージ (Task Arithmetic) + MOPD | 大規模言語モデル研究開発センター | Apache 2.0 |
| [llm-jp-exp260903_8b_math-code-rl](https://huggingface.co/llm-jp/llm-jp-exp260903_8b_math-code-rl)[^34] | **2026** | Llama<br>([**8b**](https://huggingface.co/llm-jp/llm-jp-exp260903_8b_math-code-rl)) | **65,536** | llm-jp-4-8b-base に対し事後学習<br>SFT: 内部データ（一部を [llm-jp-4-thinking-sft-data](https://huggingface.co/datasets/llm-jp/llm-jp-4-thinking-sft-data) として公開）, [Dolci-Think-SFT-7B](https://huggingface.co/datasets/allenai/Dolci-Think-SFT-7B)（GPT-OSS でフィルタリング・加工）<br>RL (CISPO): [Dolci-Think-RL-7B](https://huggingface.co/datasets/allenai/Dolci-Think-RL-7B) の Math / Code サブセット<br>MOPD: RL で学習した数学・コードの2つの教師モデルから SFT チェックポイントへ on-policy 蒸留 | 大規模言語モデル研究開発センター | ？ |
| [sci-llm-jp-4-8b-thinking](https://llmc.nii.ac.jp/en/llm-jp/blog/sci-llm-jp-4-8b-thinking/) | **2026** | Llama<br>([**8b**-thinking](https://huggingface.co/llm-jp/sci-llm-jp-4-8b-thinking)) | **65,536** | llm-jp-4-8b-base に対し継続事前学習 + SFT + RL<br>継続事前学習: 学術論文・抄録（英語原文, 日本語機械翻訳, 日英対訳。約 194B トークンのプールから約 120B を使用）80%, llm-jp-4 の事前学習・中間学習コーパスのリプレイ 20% (計 **150B** トークン)<br>SFT: [llm-jp-4-thinking-sft-data](https://huggingface.co/datasets/llm-jp/llm-jp-4-thinking-sft-data), [OpenScienceReasoning-2](https://huggingface.co/datasets/nvidia/OpenScienceReasoning-2), [Nemotron-SFT-Science-v2](https://huggingface.co/datasets/nvidia/Nemotron-SFT-Science-v2) など (SFT 1: **43.6B** トークン, SFT 2: ツール利用・端末操作データ **10B** トークン)<br>RL (RLVR): 科学・数学・コード・論理の問題 10 万件 | 大規模言語モデル研究開発センター | Apache 2.0[^41] |
| [PLaMo 2.1 8B](https://tech.preferred.jp/ja/blog/plamo-2-1-8b/) | 2025 | Samba ベースのアーキテクチャ<br>([**8b**-cpt](https://huggingface.co/pfnet/plamo-2.1-8b-cpt)) | **32,768** | 訓練詳細不明 | Preferred Networks | PLaMo community license |
| [PLaMo 2 8B](https://tech.preferred.jp/ja/blog/plamo-2-8b/) | 2025 | Samba ベースのアーキテクチャ<br>([**8b**](https://huggingface.co/pfnet/plamo-2-8b)) | | 日本語、英語等のデータ<br>（計 **6T** トークン） | Preferred Networks | PLaMo community license |
| [Tanuki-8B](https://weblab.t.u-tokyo.ac.jp/2024-08-30/) | 2024 | Tanuki (**8b**)<br>([v1.0](https://huggingface.co/weblab-GENIAC/Tanuki-8B-dpo-v1.0), [v1.0-AWQ](https://huggingface.co/team-hatakeyama-phase2/Tanuki-8B-dpo-v1.0-AWQ), [v1.0-GPTQ-4bit](https://huggingface.co/team-hatakeyama-phase2/Tanuki-8B-dpo-v1.0-GPTQ-4bit), [v1.0-GPTQ-8bit](https://huggingface.co/team-hatakeyama-phase2/Tanuki-8B-dpo-v1.0-GPTQ-8bit), [v1.0-GGUF](https://huggingface.co/team-hatakeyama-phase2/Tanuki-8B-dpo-v1.0-GGUF)) | 4,096 | 事前学習: 様々な Web 上のデータ, 合成データ（計 **1.3T** トークン）<br>SFT, DPO: 様々な合成データ [^19] | 松尾研LLM開発プロジェクト | Apache 2.0 |
| [Japanese StableLM Alpha](https://huggingface.co/stabilityai/japanese-stablelm-base-alpha-7b) | 2023 | GPT-NeoX<br>([base-alpha-**7b**](https://huggingface.co/stabilityai/japanese-stablelm-base-alpha-7b), [instruct-alpha-**7b**](https://huggingface.co/stabilityai/japanese-stablelm-instruct-alpha-7b), [instruct-alpha-**7b**-v2](https://huggingface.co/stabilityai/japanese-stablelm-instruct-alpha-7b-v2)) | 2,048 | Wikipedia, Japanese CC-100, Japanese mC4, Japanese OSCAR, RedPajama<br>(+ 独自のデータセット)[^2]<br>(計 **750B** トークン)<br>\*instruct モデルでは Alpaca Dataset, Dolly Dataset, HH RLHF, llm-japanese-datasetのwikinews subsetでファインチューニング<br>(v2では商用利用不可の Alpaca Dataset を除外) | Stability AI | baseモデル: Apache 2.0<br>instruct モデル (v1): [独自のライセンス](https://huggingface.co/stabilityai/japanese-stablelm-instruct-alpha-7b/tree/main)<br>instruct モデル (v2): Apache 2.0 |
| [CyberAgentLM2 (CALM2)](https://www.cyberagent.co.jp/news/detail/id=29479) | 2023 | Llama<br>([**7b**](https://huggingface.co/cyberagent/calm2-7b), [**7b**-chat](https://huggingface.co/cyberagent/calm2-7b-chat), [**7b**-chat-dpo-experimental](https://huggingface.co/cyberagent/calm2-7b-chat-dpo-experimental)) | base: 4,096<br>chat: **32,768** |一般公開されている日本語・英語のデータセット（詳細不明） (計 **1.3T** トークン)<br>*dpo モデルは Chatbot Arena Conversations JA (calm2) Dataset を用いて DPO で学習 | サイバーエージェント | Apache 2.0<br>(dpo モデルのみ CC BY 4.0) |
| [OpenCALM](https://www.cyberagent.co.jp/news/detail/id=28817) | 2023 | GPT-NeoX<br>([small](https://huggingface.co/cyberagent/open-calm-small), [medium](https://huggingface.co/cyberagent/open-calm-medium), [large](https://huggingface.co/cyberagent/open-calm-large), [**1b(1.4b)**](https://huggingface.co/cyberagent/open-calm-1b), [**3b(2.7b)**](https://huggingface.co/cyberagent/open-calm-3b), [**7b(6.8b)**](https://huggingface.co/cyberagent/open-calm-7b)) | 2,048 | 日本語 Wikipedia <br>+ Jpanese mC4<br>+ Japanese CC-100 | サイバーエージェント | CC BY-SA 4.0 |
| [Stormy](https://jxiv.jst.go.jp/index.php/jxiv/preprint/view/422/1350) | 2023 | GPT-NeoX<br>([**7b(6.8b)**](https://huggingface.co/izumi-lab/stormy-7b-10ep)) | 2,048 | OpenCALM (6.8b) に対して<br>llm-japanese-dataset v0 のうち翻訳タスクを除いたデータで LoRAチューニング | 東大 和泉研 | CC BY-SA 4.0 |
| [ByGPT-JP](https://huggingface.co/tohoku-nlp/bygpt-jp-multi-lm-head-6.5B-alpha) | 2025 | Llama ベース<br>([multi-lm-head-**6.5b**-alpha](https://huggingface.co/tohoku-nlp/bygpt-jp-multi-lm-head-6.5B-alpha)) | 5,760 | [llm-jp-corpus-v3](https://gitlab.llm-jp.nii.ac.jp/datasets/llm-jp-corpus-v3) のサブセット (ja_cc, ja_warp_html, ja_warp_pdf, ja_wiki, kaken) | 東北大<br>自然言語処理研究グループ | Apache 2.0 |
| [rinna GPT <br> (英語やコードも含めて学習されたモデル)](https://huggingface.co/rinna/bilingual-gpt-neox-4b) | 2023 | GPT-NeoX<br>([**4b(3.8b)**](https://huggingface.co/rinna/bilingual-gpt-neox-4b), [**4b(3.8b)**-8k](https://huggingface.co/rinna/bilingual-gpt-neox-4b-8k), [**4b(3.8b)**-instruction-sft](https://huggingface.co/rinna/bilingual-gpt-neox-4b-instruction-sft), [**4b(3.8b)**-instruction-ppo](https://huggingface.co/rinna/bilingual-gpt-neox-4b-instruction-ppo)) | 8kモデル: 8,192<br>他: 2,048 | Wikipedia, Japanese CC-100, Japanese C4, RedPajama, The Pile<br>(計 **524B** トークン)<br>\*8k モデルでは 4,000トークンを超える長いトークン列でファインチューニング<br>\*instruction-sft モデルでは HH RLHF、FLAN でファインチューニング<br>\*instruction-ppo モデルでは HH RLHF で PPO ベースの強化学習 | rinna | MIT |
| [japanese-large-lm](https://engineering.linecorp.com/ja/blog/3.6b-japanese-language-model-with-improved-dialog-performance-by-instruction-tuning) | 2023 | GPT-NeoX<br>([**1.7b**](https://huggingface.co/line-corporation/japanese-large-lm-1.7b), [**3.6b**](https://huggingface.co/line-corporation/japanese-large-lm-3.6b), [**1.7b**-instruction-sft](https://huggingface.co/line-corporation/japanese-large-lm-1.7b-instruction-sft), [**3.6b**-instruction-sft](https://huggingface.co/line-corporation/japanese-large-lm-3.6b-instruction-sft)) | 2,048 | 日本語 Wikipedia, Japanese CC-100, Japanese C4, Japanese OSCAR や独自データなど<br>(計 **650GB**)<br>\*instruction-sft モデルでは OASST1 でファインチューニング | LINE（現 LINEヤフー） | Apache 2.0 |
| [rinna GPT <br> (日本語のみで学習されたモデル)](https://huggingface.co/rinna/japanese-gpt2-xsmall) | 2023 | GPT または GPT-NeoX<br>([xsmall](https://huggingface.co/rinna/japanese-gpt2-xsmall), [small](https://huggingface.co/rinna/japanese-gpt2-small), [medium](https://huggingface.co/rinna/japanese-gpt2-medium), [**1b**](https://huggingface.co/rinna/japanese-gpt-1b), [neox-small](https://huggingface.co/rinna/japanese-gpt-neox-small), [neox-**3.6b**-instruction-sft-v2](https://huggingface.co/rinna/japanese-gpt-neox-3.6b-instruction-sft-v2), [neox-**3.6b**-instruction-ppo](https://huggingface.co/rinna/japanese-gpt-neox-3.6b-instruction-ppo)) | ≤ 2,048 | 日本語 Wikipedia <br> + Japanese CC-100 <br> (1b 以降のモデルでは<br>さらに Japanese mC4 を追加)<br>\*instruction-sft, sft-v2 モデルでは HH RLHF、FLAN、SHP データセットでさらにファインチューニング<br>\*instruction-ppo モデルでは HH RLHF でさらに PPO ベースの強化学習 | rinna | MIT |
| [Sarashina2.2](https://www.sbintuitions.co.jp/blog/entry/2025/03/07/093143) | 2025 | Llama<br>([0.5b](https://huggingface.co/sbintuitions/sarashina2.2-0.5b), [0.5b-instruct-v0.1](https://huggingface.co/sbintuitions/sarashina2.2-0.5b-instruct-v0.1), [**1b**](https://huggingface.co/sbintuitions/sarashina2.2-1b), [**1b**-instruct-v0.1](https://huggingface.co/sbintuitions/sarashina2.2-1b-instruct-v0.1), [**3b**](https://huggingface.co/sbintuitions/sarashina2.2-3b), [**3b**-instruct-v0.1](https://huggingface.co/sbintuitions/sarashina2.2-3b-instruct-v0.1)) | 8,192 || SB Intuitions | MIT |
| [レトリバT5](https://note.com/retrieva/n/n7b4186dc5ada) | 2023 | T5<br>([small (short)](https://huggingface.co/retrieva-jp/t5-small-short), [small (medium)](https://huggingface.co/retrieva-jp/t5-small-medium), [small (long)](https://huggingface.co/retrieva-jp/t5-small-long), [base (short)](https://huggingface.co/retrieva-jp/t5-base-short), [base (medium)](https://huggingface.co/retrieva-jp/t5-base-medium), [base (long)](https://huggingface.co/retrieva-jp/t5-base-long), [large (short)](https://huggingface.co/retrieva-jp/t5-large-short), [large (medium)](https://huggingface.co/retrieva-jp/t5-large-medium), [large (long)](https://huggingface.co/retrieva-jp/t5-large-long), [**xl(3b)**](https://huggingface.co/retrieva-jp/t5-xl)) | | 日本語 Wikipedia + Japanese mC4 | レトリバ | CC BY-SA 4.0 |
| [Spiral-RetNet-3b-base](https://prtimes.jp/main/html/rd/p/000000014.000120221.html) | 2024 | RetNet<br>([**3b**](https://huggingface.co/Spiral-AI/Spiral-RetNet-3b-base)) | 2,048 |  Wikipedia, Japanese CC-100, CulturaX | Spiral.AI | MIT |
| [kotomamba-2.8B](https://huggingface.co/kotoba-tech/kotomamba-2.8B-v1.0) | 2024 | Mamba<br>([**2.8B**-v1.0](https://huggingface.co/kotoba-tech/kotomamba-2.8B-v1.0)) | 2,048 | 日本語 Wikipedia, Swallow Corpus, SlimPajama | Kotoba Technologies | Apache 2.0 |
| [ABEJA GPT](https://tech-blog.abeja.asia/entry/abeja-gpt-project-202207) | 2022 | GPT または GPT-NeoX<br>([large](https://huggingface.co/abeja/gpt2-large-japanese), [neox-**2.7b**](https://huggingface.co/abeja/gpt-neox-japanese-2.7b)) | | 日本語 Wikipedia <br> + Japanese CC-100 <br> + Japanese OSCAR | ABEJA | MIT |
| [PLaMo 2.1 2B](https://tech.preferred.jp/ja/blog/plamo-2-1-8b/) | 2025 | Causal decoder-only transformer<br>([**2b**-cpt](https://huggingface.co/pfnet/plamo-2.1-2b-cpt)) | **32,768** | 訓練詳細不明 | Preferred Networks | PLaMo community license |
| [Rakuten AI 2.0 mini](https://corp.rakuten.co.jp/news/press/2025/0212_02.html) | 2025 | Mistral<br>([mini(**1.5b**)](https://huggingface.co/Rakuten/RakutenAI-2.0-mini), [mini(**1.5b**)-instruct](https://huggingface.co/Rakuten/RakutenAI-2.0-mini-instruct)) | **131,072** ||楽天|Apache 2.0|
| [早大GPT](https://huggingface.co/nlp-waseda/gpt2-xl-japanese) | 2022 | GPT<br>([small](https://huggingface.co/nlp-waseda/gpt2-small-japanese), [**xl(1.5b)**](https://huggingface.co/nlp-waseda/gpt2-xl-japanese)) | |  日本語 Wikipedia<br> + Japanese CC-100 | 早大 河原研 | CC BY-SA 4.0 |
| [ストックマークGPT](https://stockmark.co.jp/r-and-d/topics/20230808/) | 2023 | GPT-NeoX<br>([**1.4b**](https://huggingface.co/stockmark/gpt-neox-japanese-1.4b)) |  | 日本語 Wikipedia (0.88B トークン)<br>+ Japanese CC-100 (10.5B トークン)<br>+ 独自のWebデータ (8.6B トークン) | ストックマーク | MIT |
| [イエローバックGPT](https://tech.yellowback.net/posts/gpt-neo-japanese) | 2021 | GPT-NeoX<br>([**1.3b**](https://huggingface.co/yellowback/gpt-neo-japanese-1.3B)) |  | 日本語 Wikipedia <br> + Japanese CC-100 <br> + Japanese OSCAR | イエローバック | Apache 2.0 |
| [nanochat-jp](https://github.com/tohoku-nlp/nanochat-jp) | **2026** | nanochat (**1b**)<br>([v4-sft-hf](https://huggingface.co/tohoku-nlp/nanochat-jp-v4-sft-hf), [v3-sft-hf](https://huggingface.co/tohoku-nlp/nanochat-jp-v3-sft-hf)) | 2,048 | 事前学習: [nanochat-jp-pretrain](https://huggingface.co/datasets/tohoku-nlp/nanochat-jp-pretrain) v4 / v3<br>SFT: [nanochat-jp-sft](https://huggingface.co/datasets/tohoku-nlp/nanochat-jp-sft) | 東北大<br>自然言語処理研究グループ | Apache 2.0 |
| [PLaMo 2 1B](https://tech.preferred.jp/ja/blog/plamo-2/) | 2025 | Samba ベースのアーキテクチャ<br>([**1b**](https://huggingface.co/pfnet/plamo-2-1b)) | | 日本語、英語等のデータ<br>（計 **4T** トークン） | Preferred Elements（現 Preferred Networks） | Apache 2.0 |
| [Sarashina2.1-1B](https://huggingface.co/sbintuitions/sarashina2.1-1b) | 2024 | Llama<br>([**1b**](https://huggingface.co/sbintuitions/sarashina2.1-1b)) | 8,192 | Web 上などの日本語・英語データ（計 **10T** トークン） | SB Intuitions | Sarashina Model NonCommercial License |
| [colorfulscoop GPT](https://huggingface.co/colorfulscoop/gpt2-small-ja) | 2021 | GPT<br>([small](https://huggingface.co/colorfulscoop/gpt2-small-ja)) | |  日本語 Wikipedia | Colorful Scoop | CC BY-SA 3.0 |
| [東工大GPT](https://www.anlp.jp/proceedings/annual_meeting/2023/pdf_dir/H9-1.pdf) | 2023 | GPT<br>([medium](https://huggingface.co/okazaki-lab/japanese-gpt2-medium-unidic), [medium (逆方向)](https://huggingface.co/okazaki-lab/japanese-reversed-gpt2-medium-unidic)) [^3] | |  日本語 Wikipedia + Japanese CC-100 | 東工大（現 東京科学大学） 岡崎研 | CC BY-SA 4.0 |
| [京大GPT](https://huggingface.co/ku-nlp/gpt2-medium-japanese-char) | 2022 | GPT<br>([small (文字レベル)](https://huggingface.co/ku-nlp/gpt2-small-japanese-char), [medium (文字レベル)](https://huggingface.co/ku-nlp/gpt2-medium-japanese-char), [large (文字レベル)](https://huggingface.co/ku-nlp/gpt2-large-japanese-char)) | | 日本語 Wikipedia (約2,700万文 (3.2GB)) <br>+ Japanese CC-100 (約6億1,900万文 (85GB)) <br>+ Japanese OSCAR (約3億2,600万文 (54GB)) | 京大 言語メディア研究室 | CC BY-SA 4.0 |
| [日本語BART](https://huggingface.co/ku-nlp/bart-base-japanese) | 2023 | BART<br>([base](https://huggingface.co/ku-nlp/bart-base-japanese), [large](https://huggingface.co/ku-nlp/bart-large-japanese)) | |  日本語 Wikipedia (約1,800万文) | 京大 言語メディア研究室 | CC BY-SA 4.0 |
| [Megagon Labs T5](https://github.com/megagonlabs/t5-japanese) | 2021 | T5<br>([base](https://huggingface.co/megagonlabs/t5-base-japanese-web)) | |  Japanese mC4 (87,425,304 ページ (782 GB))<br>+ Japanese wiki40b (828,236 記事 (2 GB)) | Megagon Labs <br> (リクルート) | Apache 2.0 |

<a id="generative-scratch-domain-specific"></a>
#### ドメイン特化型

|    | 公開年 | ドメイン | アーキテクチャ  |  学習テキスト  |  開発元  | ライセンス |
|:---|:---:|:---:|:---:|:---:|:---:|:---:|
| [SIP-med-LLM/SIP-jmed-llm-3-8x13b-OP-32k-R0.1](https://huggingface.co/SIP-med-LLM/SIP-jmed-llm-3-8x13b-OP-32k-R0.1) | **2026** | 医療 | MoE | 医療系コーパス (**78.3B** トークン) で LLM-jp-3 MoE (8x13b) に追加事前学習、コンテキスト長を 32k に拡張、その後 Instruction Tuning | 戦略的イノベーション創造プログラム（SIP）第3期課題「統合型ヘルスケアシステムの構築における生成 AI 活用」テーマ1「安全性・信頼性を持つオープンな医療 LLM の開発・社会実装」 研究グループ | Apache 2.0[^25] |
| [SIP-med-LLM/SIP-jmed-llm-3-8x13b-AC-32k-instruct](https://huggingface.co/SIP-med-LLM/SIP-jmed-llm-3-8x13b-AC-32k-instruct) | 2025 | 医療 | MoE | 医療系コーパス (**78.3B** トークン) で LLM-jp-3 MoE (8x13b) に追加事前学習、コンテキスト長を 32k に拡張、その後 PMC-Patients 等を用いた Instruction Tuning | 戦略的イノベーション創造プログラム（SIP）第3期課題「統合型ヘルスケアシステムの構築における生成 AI 活用」テーマ1「安全性・信頼性を持つオープンな医療 LLM の開発・社会実装」 研究グループ | SIP-jmed-llm-3-8x13b-AC-32k-instruct Terms of Use[^25] |
| [SIP-med-LLM/SIP-jmed-llm-3-8x13b-OP-4k-base](https://huggingface.co/SIP-med-LLM/SIP-jmed-llm-3-8x13b-OP-4k-base) | 2025 | 医療 | MoE | 医療系コーパス (**78.3B** トークン) で LLM-jp-3 MoE (8x13b) に追加事前学習 | 戦略的イノベーション創造プログラム（SIP）第3期課題「統合型ヘルスケアシステムの構築における生成 AI 活用」テーマ1「安全性・信頼性を持つオープンな医療 LLM の開発・社会実装」 研究グループ | Apache 2.0[^25] |
| [SIP-med-LLM/SIP-jmed-llm-2-8x13b-OP-instruct](https://huggingface.co/SIP-med-LLM/SIP-jmed-llm-2-8x13b-OP-instruct) | 2025 | 医療 | MoE | 医療系コーパス (**44.2B** トークン) で LLM-jp-3 MoE (8x13b) に追加事前学習、その後 Instruction Tuning | 戦略的イノベーション創造プログラム（SIP）第3期課題「統合型ヘルスケアシステムの構築における生成 AI 活用」テーマ1「安全性・信頼性を持つオープンな医療 LLM の開発・社会実装」 研究グループ | Apache 2.0[^25] |
| [SIP-med-LLM/SIP-jmed-llm-3-13b-OP-32k-R0.1](https://huggingface.co/SIP-med-LLM/SIP-jmed-llm-3-13b-OP-32k-R0.1) | **2026** | 医療 | Llama | 医療系コーパス (**78.3B** トークン) で LLM-jp-3.1 (13b) に追加事前学習、コンテキスト長を 32k に拡張、その後 Instruction Tuning | 戦略的イノベーション創造プログラム（SIP）第3期課題「統合型ヘルスケアシステムの構築における生成 AI 活用」テーマ1「安全性・信頼性を持つオープンな医療 LLM の開発・社会実装」 研究グループ | Apache 2.0[^25] |
| [SIP-med-LLM/SIP-jmed-llm-3-13b-OP-4k-base](https://huggingface.co/SIP-med-LLM/SIP-jmed-llm-3-13b-OP-4k-base) | 2025 | 医療 | Llama | 医療系コーパス (**78.3B** トークン) で LLM-jp-3.1 (13b) に追加事前学習 | 戦略的イノベーション創造プログラム（SIP）第3期課題「統合型ヘルスケアシステムの構築における生成 AI 活用」テーマ1「安全性・信頼性を持つオープンな医療 LLM の開発・社会実装」 研究グループ | Apache 2.0[^25] |
| [AscleLM-1-10B](https://huggingface.co/weblab-LLM-M/AscleLM-1-10B) | **2026** | 医療 | Mamba-2 Hybrid<br>(Nemotron-H ベース) | 事前学習: Nemotron-CC v1 (約 **6.3T** トークン)、オープンソースの日本語・英語・中国語コーパス、コード・数学・推論データ (計 約 **8.5T** トークン)、および医学論文・医学書籍・診療ガイドライン・試験問題を由来とする合成データ | 東大 松尾・岩澤研 | AscleLM-1-10B Terms of Use[^27] |
| [PLaMo 3.0 Fin](https://www.preferred.jp/ja/news/pr20261109)<br>([plamo-3-8b-fin-instruct](https://huggingface.co/pfnet/plamo-3-8b-fin-instruct)) | **2026** | 金融 | PLaMo 3ベース<br>([**8b**-instruct](https://huggingface.co/pfnet/plamo-3-8b-fin-instruct)) | 継続事前学習: 日本の金融分野のコーパス（ベースモデル最大 262,144 トークン、継続事前学習では最大 32,768 トークン）<br>SFT: 金融分野の質問応答・ツール利用データ、日本語の指示追従データ、安全性データ<br>DPO: 選好データ | Preferred Networks | PLaMo community license |
| [日本語対話Transformer](https://group.ntt/jp/topics/2021/09/30/transformer.html) | 2021 | 対話 |Transformer | Twitter 上の日本語リプライのペア | NTT | [独自のライセンス](https://github.com/nttcslab/japanese-dialog-transformers/blob/main/LICENSE.md) |
| [日本語ニュースBART](https://tech.stockmark.co.jp/blog/bart-japanese-base-news/) | 2023 | ビジネス | BART ([base](https://huggingface.co/stockmark/bart-base-japanese-news)) | 日本語ビジネスニュース記事（約2,100万記事 (2.9億文)） | ストックマーク | MIT |
| [AcademicBART](https://github.com/EhimeNLP/AcademicBART) | 2023 | 学術 | BART ([base](https://huggingface.co/EhimeNLP/AcademicBART)) | CiNii の日本語論文 | 愛媛大 人工知能研究室 | Apache 2.0 |

<a id="english-based-models"></a>
### 海外モデルに日本語で継続事前学習を行ったモデル

※継続事前学習後に事後学習（SFT, DPO, RLなど）を行ったモデルも含みます

<a id="generative-continual-general"></a>
#### 汎用

|    | 公開年 | ベースのLLM  | 学習テキスト | 開発元  | ライセンス / 利用規約 |
|:---|:---:|:---:|:---:|:---:|:---:|
| [GPT-OSS Swallow 120B](https://swallow-llm.github.io/gptoss-swallow.ja.html)<br>([120B-SFT-v0.1](https://huggingface.co/tokyotech-llm/GPT-OSS-Swallow-120B-SFT-v0.1), [120B-RL-v0.1](https://huggingface.co/tokyotech-llm/GPT-OSS-Swallow-120B-RL-v0.1), [120B-RL-v0.1-MXFP4](https://huggingface.co/tokyotech-llm/GPT-OSS-Swallow-120B-RL-v0.1-MXFP4)) | **2026** | GPT-OSS (**120b**) | 事前学習: Wikipedia, Swallow Corpus v3.2, Nemotron-CC, Cosmopedia, Laboro ParaCorpus, Swallow Math v2, Swallow Code v2<br>(計 **419.4B** トークン)<br>SFT: GPT-OSS-LMSYS-Chat-1M-Synth, Swallow-Nemotron-Post-Training-Dataset-v1<br>RL: allenai/Dolci-Think-RL-7B (Math subset) | Swallowプロジェクト | Apache 2.0 |
| [Llama 3.3 Swallow 70B](https://swallow-llm.github.io/llama3.3-swallow.ja.html)<br>([70B-v0.4](https://huggingface.co/tokyotech-llm/Llama-3.3-Swallow-70B-v0.4), [70B-Instruct-v0.4](https://huggingface.co/tokyotech-llm/Llama-3.3-Swallow-70B-Instruct-v0.4)) | 2025 | Llama 3.3 (**70b**) | 事前学習: Wikipedia, DCLM-baseline-1.0, Swallow Corpus Version 2, Cosmopedia, Laboro ParaCorpus, FineMath-4+, Swallow Code Version 0.3<br>Instruction Tuning: Gemma-2-LMSYS-Chat-1M-Synth, Swallow-Magpie-Ultra-v0.1, Swallow-Gemma-Magpie-v0.1, Swallow-Code-v0.3-Instruct-style | Swallowプロジェクト | Llama 3.3 Community License & Gemma Terms of Use |
| [Llama 3.1 Swallow 70B](https://swallow-llm.github.io/llama3.1-swallow.ja.html)<br>([70B-v0.1](https://huggingface.co/tokyotech-llm/Llama-3.1-Swallow-70B-v0.1), [70B-Instruct-v0.1](https://huggingface.co/tokyotech-llm/Llama-3.1-Swallow-70B-Instruct-v0.1), [70B-Instruct-v0.3](https://huggingface.co/tokyotech-llm/Llama-3.1-Swallow-70B-Instruct-v0.3)) | 2024 | Llama 3.1 (**70b**) | 事前学習: The Stack v2, Wikipedia, DCLM-baseline-1.0, Swallow Corpus Version 2, Cosmopedia, Laboro ParaCorpus<br>Instruction Tuning: lmsys-chat-1m-synth-ja-wo-pii-and-template-instructions, lmsys-chat-1m-synth-en-wo-pii-and-template-instructions, filtered-magpie-ultra-ja, filtered-magpie-ultra-en, gemma-magpie | Swallowプロジェクト | Llama 3.1 Community License<br>(Instructモデルは Gemma Terms of Use も適用) |
| [cyberagent/Llama-3.1-70B-Japanese-Instruct-2407](https://huggingface.co/cyberagent/Llama-3.1-70B-Japanese-Instruct-2407) | 2024 | Llama 3.1 (**70b**) | 不明 | サイバーエージェント | Llama 3.1 Community License |
| [Llama 3 Swallow 70B](https://swallow-llm.github.io/llama3-swallow.ja.html)<br>([70B-v0.1](https://huggingface.co/tokyotech-llm/Llama-3-Swallow-70B-v0.1), [70B-Instruct-v0.1](https://huggingface.co/tokyotech-llm/Llama-3-Swallow-70B-Instruct-v0.1)) | 2024 | Llama 3 (**70b**) | 事前学習: Algebraic Stack, Wikipedia, RefinedWeb, Swallow Corpus, Cosmopedia, Laboro ParaCorpus, OpenWebMath<br>Instruction Tuning: OASST1 [^17] | Swallowプロジェクト | Llama 3 Community License |
| [turing-motors/Llama-3-heron-brain-70B-v0.3](https://huggingface.co/turing-motors/Llama-3-heron-brain-70B-v0.3) | 2024 | Llama 3 (**70b**) | Llama 3 Swallow 70B に対して追加学習（詳細不明） | Turing | Llama 3 Community License |
| [Llama 3 Youko 70B](https://huggingface.co/rinna/llama-3-youko-70b)<br>([70b](https://huggingface.co/rinna/llama-3-youko-70b), [70b-instruct](https://huggingface.co/rinna/llama-3-youko-70b-instruct), [70b-gptq](https://huggingface.co/rinna/llama-3-youko-70b-gptq), [70b-instruct-gptq](https://huggingface.co/rinna/llama-3-youko-70b-instruct-gptq)) | 2024 | Llama 3 (**70b**) | 事前学習: Wikipedia, Japanese C4, Japanese CC-100, Japanese OSCAR, The Pile, 独自のデータセット<br>(計 **5B** トークン)<br>Instruction Tuning: 独自のデータセット[^11] | rinna | Llama 3 Community License |
| [Swallow 70B](https://swallow-llm.github.io/swallow-llama.ja.html)<br>([70b-hf](https://huggingface.co/tokyotech-llm/Swallow-70b-hf), [70b-instruct-hf](https://huggingface.co/tokyotech-llm/Swallow-70b-instruct-hf), [70b-instruct-v0.1](https://huggingface.co/tokyotech-llm/Swallow-70b-instruct-v0.1), [70b-NVE-hf](https://huggingface.co/tokyotech-llm/Swallow-70b-NVE-hf), [70b-NVE-instruct-hf](https://huggingface.co/tokyotech-llm/Swallow-70b-NVE-instruct-hf)) | 2023 | Llama 2 (**70b**) | 事前学習: 日本語 Wikipedia, RefinedWeb, Swallow Corpus, The Pile<br>Instruction Tuning: Dolly Dataset, HH RLHF, OASST1<br>*v0.1モデルでは OASST1, OASST2 を使用 | Swallowプロジェクト | Llama 2 Community License |
| [KARAKURI LM](https://karakuri.ai/seminar/news/karakuri-lm/)<br>([70b-v0.1](https://huggingface.co/karakuri-ai/karakuri-lm-70b-v0.1), [70b-chat-v0.1](https://huggingface.co/karakuri-ai/karakuri-lm-70b-chat-v0.1)) | 2024 | Llama 2 (**70b**) | 事前学習: mC4, CC100, OSCAR, RedPajama, 独自のデータセット<br>(計 **16B** トークン)<br>SteerLM: OASST2, 独自のデータセット | カラクリ | Llama 2 Community License[^13] |
| [Japanese Stable LM Beta 70B](https://huggingface.co/stabilityai/japanese-stablelm-base-beta-70b)<br>([base-beta-70b](https://huggingface.co/stabilityai/japanese-stablelm-base-beta-70b), [instruct-beta-70b](https://huggingface.co/stabilityai/japanese-stablelm-instruct-beta-70b)) | 2023 | Llama 2 (**70b**) | 事前学習: Wikipedia, Japanese mC4, Japanese CC-100, Japanese OSCAR, SlimPajama(Books3を除外)<br>(計 **100B** トークン)<br>Instruction Tuning: Dolly Dataset, HH RLHF, OASST1 | Stability AI | Llama 2 Community License |
| [Fujitsu-LLM-KG](https://blog.fltech.dev/entry/2024/10/15/Fujitsu-LLM-KG-ja)<br>([8x7B_cpt](https://huggingface.co/Fujitsu-LLM-KG/Fujitsu-LLM-KG-8x7B_cpt), [8x7B_inst-infer_v1](https://huggingface.co/Fujitsu-LLM-KG/Fujitsu-LLM-KG-8x7B_inst-infer_v1), [8x7B_inst-infer_v2](https://huggingface.co/Fujitsu-LLM-KG/Fujitsu-LLM-KG-8x7B_inst-infer_v2), [8x7B_inst-gen_ja](https://huggingface.co/Fujitsu-LLM-KG/Fujitsu-LLM-KG-8x7B_inst-gen_ja), [8x7B_inst-gen_en](https://huggingface.co/Fujitsu-LLM-KG/Fujitsu-LLM-KG-8x7B_inst-gen_en)) | 2025 | Mixtral-8x7B-Instruct-v0.1 (**46.7b**) | 事前学習: 知識グラフ並列コーパス(森羅プロジェクト、Wikipedia等から合成) **2.1B**トークンを含む計約**300B**トークン<br>Instruction Tuning: 知識グラフ推論・生成タスク用データセット | 富士通 | Apache 2.0 |
| [Swallow-MX 8x7B](https://swallow-llm.github.io/swallow-mistral.ja.html)<br>([8x7b-NVE-v0.1](https://huggingface.co/tokyotech-llm/Swallow-MX-8x7b-NVE-v0.1)) | 2024 | Mixtral-8x7B-Instruct-v0.1 (**46.7b**) | 事前学習: Algebraic Stack, Japanese Wikipedia, RefinedWeb, Swallow Corpus, The Pile, The Vault | Swallowプロジェクト | Apache 2.0 |
| [KARAKURI LM 8x7B Instruct v0.1](https://karakuri.ai/seminar/news/karakuri-lm-8x7b-instruct-v0-1/)<br>([8x7b-instruct-v0.1](https://huggingface.co/karakuri-ai/karakuri-lm-8x7b-instruct-v0.1)) | 2024 | Mixtral-8x7B-Instruct-v0.1 (**46.7b**) | Swallow-MX 8x7B に対して以下のデータセットで学習: Dolly Dataset, OASST2, HelpSteer, glaive-code-assistant-v3, glaive-function-calling-v2, synthetic_text_to_sql, MetaMathQA, orca-math-word-problems-200k, rag-dataset-12000, rag-hallucination-dataset-1000, 独自のデータセット | カラクリ | Apache 2.0 (?)[^12] |
| [KARAKURI LM 8x7B Chat v0.1](https://karakuri.ai/seminar/news/aws_trainium_moe/)<br>([8x7b-chat-v0.1](https://huggingface.co/karakuri-ai/karakuri-lm-8x7b-chat-v0.1)) | 2024 | Mixtral-8x7B-Instruct-v0.1 (**46.7b**) | Swallow-MX 8x7B に対して<br>SteerLM: OASST2, HelpSteer, 独自のデータセット | カラクリ | Apache 2.0 |
| [ABEJA-Mixtral-8x7B-japanese](https://tech-blog.abeja.asia/entry/abeja-nedo-project-part1-202404)<br>([8x7B-v0.1-japanese](https://huggingface.co/abeja/Mixtral-8x7B-v0.1-japanese), [8x7B-Instruct-v0.1-japanese](https://huggingface.co/abeja/Mixtral-8x7B-Instruct-v0.1-japanese), [8x7B-Instruct-v0.1-japanese-alpha](https://huggingface.co/abeja/Mixtral-8x7B-Instruct-v0.1-japanese-alpha), [8x7B-Instruct-v0.1-japanese-alpha-merged](https://huggingface.co/abeja/Mixtral-8x7B-Instruct-v0.1-japanese-alpha-merged)) | 2024 | Mixtral-8x7B-Instruct-v0.1 (**46.7b**)<br>\*Instructが名前に付いていないモデルのみ Mixtral-8x7B-v0.1 がベース |  事前学習: Japanese CC,	Redpajama, 独自<br>（計 **450B** トークン） | ABEJA | Apache 2.0 |
| [Qwen3 Swallow 32B](https://swallow-llm.github.io/qwen3-swallow.ja.html)<br>([32B-CPT-v0.2](https://huggingface.co/tokyotech-llm/Qwen3-Swallow-32B-CPT-v0.2), [32B-SFT-v0.2](https://huggingface.co/tokyotech-llm/Qwen3-Swallow-32B-SFT-v0.2), [32B-RL-v0.2](https://huggingface.co/tokyotech-llm/Qwen3-Swallow-32B-RL-v0.2), [32B-RL-v0.2-AWQ-INT4](https://huggingface.co/tokyotech-llm/Qwen3-Swallow-32B-RL-v0.2-AWQ-INT4)) | **2026** | Qwen3 (**32b**) | 事前学習: Wikipedia, Swallow Corpus v3.2, Nemotron-CC, Cosmopedia, Laboro ParaCorpus, Swallow Math v2, Swallow Code v2<br>(計 **209.7B** トークン)<br>SFT: GPT-OSS-LMSYS-Chat-1M-Synth, Swallow-Nemotron-Post-Training-Dataset-v1<br>RL: allenai/Dolci-Think-RL-7B (Math subset) | Swallowプロジェクト | Apache 2.0 |
| [ELYZA-Thinking-1.0-Qwen-32B](https://zenn.dev/elyza/articles/bc68f53fc0a83b)<br>([32B](https://huggingface.co/elyza/ELYZA-Thinking-1.0-Qwen-32B)) | 2025 | Qwen 2.5 (**32b**) | 事前学習 + SFT (Reasoning) | ELYZA | Apache 2.0 |
| [ELYZA-Shortcut-1.0-Qwen-32B](https://zenn.dev/elyza/articles/bc68f53fc0a83b)<br>([32B](https://huggingface.co/elyza/ELYZA-Shortcut-1.0-Qwen-32B)) | 2025 | Qwen 2.5 (**32b**) | 事前学習 + SFT | ELYZA | Apache 2.0 |
| [ABEJA-Qwen2.5-32b-Japanese-v1.0](https://tech-blog.abeja.asia/entry/geniac2-qwen25-32b-v1.0)<br>([v1.0](https://huggingface.co/abeja/ABEJA-Qwen2.5-32b-Japanese-v1.0)) | 2025 | Qwen2.5-32B-Instruct (**32b**) | 継続事前学習 + SFT + DPO: 約2万件の合成データ・人手アノテーションデータセット（抽出・推論能力に特化） | ABEJA | Apache 2.0 |
| [Qwen2.5 Bakeneko 32B](https://huggingface.co/rinna/qwen2.5-bakeneko-32b)<br>([qwen2.5-bakeneko-32b](https://huggingface.co/rinna/qwen2.5-bakeneko-32b), [qwen2.5-bakeneko-32b-instruct](https://huggingface.co/rinna/qwen2.5-bakeneko-32b-instruct), [deepseek-r1-distill-qwen2.5-bakeneko-32b](https://huggingface.co/rinna/deepseek-r1-distill-qwen2.5-bakeneko-32b), [qwq-bakeneko-32b](https://huggingface.co/rinna/qwq-bakeneko-32b)) | 2025 | Qwen 2.5 (**32b**) || rinna | Apache 2.0 |
| [ABEJA-QwQ32b-Reasoning-Japanese-v1.0](https://tech-blog.abeja.asia/entry/geniac2-qwen25-32b-reasoning-v1.0)<br>([v1.0](https://huggingface.co/abeja/ABEJA-QwQ32b-Reasoning-Japanese-v1.0)) | 2025 | Qwen 2.5 (**32b**) | ABEJA-Qwen2.5-32b-Japanese-v0.1 に QwQ 32b の Chat Vector をマージした上で追加学習 | ABEJA | Apache 2.0 |
| [ABEJA-Qwen2.5-32b-Japanese-v0.1](https://tech-blog.abeja.asia/entry/geniac2-qwen25-32b-v0.1)<br>([32b-Japanese-v0.1](https://huggingface.co/abeja/ABEJA-Qwen2.5-32b-Japanese-v0.1)) | 2025 | Qwen 2.5 (**32b**) | 事前学習: Common Crawl, Cosmopedia, 独自<br>（計 **100B** トークン）<br>+ Chat Vector | ABEJA | Apache 2.0 |
| [neoAI-JP-QwQ-32B](https://zenn.dev/neoai/articles/1670bd029093b0)<br>([32B](https://huggingface.co/neoai-inc/neoAI-JP-QwQ-32B)) | 2025 | Qwen 2.5 (**32b**) | 継続事前学習: [llm-jp-corpus v3](https://gitlab.llm-jp.nii.ac.jp/datasets/llm-jp-corpus-v3)から約**4B**トークン<br>+ QwQ-32BのChat Vector | neoAI | Apache 2.0 |
| [neoAI-JP-DeepSeek-Qwen-32B](https://zenn.dev/neoai/articles/1670bd029093b0)<br>([32B](https://huggingface.co/neoai-inc/neoAI-JP-DeepSeek-Qwen-32B)) | 2025 | Qwen 2.5 (**32b**) | 継続事前学習: [llm-jp-corpus v3](https://gitlab.llm-jp.nii.ac.jp/datasets/llm-jp-corpus-v3)から約**4B**トークン<br>+ DeepSeek-R1-Distill-Qwen-32BのChat Vector | neoAI | Apache 2.0 |
| [Qwen3 Swallow 30B-A3B](https://swallow-llm.github.io/qwen3-swallow.ja.html)<br>([30B-A3B-CPT-v0.2](https://huggingface.co/tokyotech-llm/Qwen3-Swallow-30B-A3B-CPT-v0.2), [30B-A3B-SFT-v0.2](https://huggingface.co/tokyotech-llm/Qwen3-Swallow-30B-A3B-SFT-v0.2), [30B-A3B-RL-v0.2](https://huggingface.co/tokyotech-llm/Qwen3-Swallow-30B-A3B-RL-v0.2), [30B-A3B-RL-v0.2-AWQ-INT4](https://huggingface.co/tokyotech-llm/Qwen3-Swallow-30B-A3B-RL-v0.2-AWQ-INT4)) | **2026** | Qwen3 (**30b-A3B**) | 事前学習: Wikipedia, Swallow Corpus v3.2, Nemotron-CC, Cosmopedia, Laboro ParaCorpus, Swallow Math v2, Swallow Code v2<br>(計 **209.7B** トークン)<br>SFT: GPT-OSS-LMSYS-Chat-1M-Synth, Swallow-Nemotron-Post-Training-Dataset-v1<br>RL: allenai/Dolci-Think-RL-7B (Math subset) | Swallowプロジェクト | Apache 2.0 |
| [Gemma-2-Llama Swallow 27B](https://swallow-llm.github.io/gemma2-llama-swallow.ja.html)<br>([27b-pt-v0.1](https://huggingface.co/tokyotech-llm/Gemma-2-Llama-Swallow-27b-pt-v0.1), [27b-it-v0.1](https://huggingface.co/tokyotech-llm/Gemma-2-Llama-Swallow-27b-it-v0.1)) | 2025 | Gemma 2 (**27b**) | 事前学習: Wikipedia, DCLM-baseline-1.0, Swallow Corpus Version 2, Cosmopedia, Laboro ParaCorpus, FineMath-4+, Swallow Code Version 0.3<br>Instruction Tuning: Gemma-2-LMSYS-Chat-1M-Synth, Swallow-Magpie-Ultra-v0.1, Swallow-Gemma-Magpie-v0.1 | Swallowプロジェクト | Llama 3.3 Community License & Gemma Terms of Use |
| [GPT-OSS Swallow 20B](https://swallow-llm.github.io/gptoss-swallow.ja.html)<br>([20B-SFT-v0.1](https://huggingface.co/tokyotech-llm/GPT-OSS-Swallow-20B-SFT-v0.1), [20B-RL-v0.1](https://huggingface.co/tokyotech-llm/GPT-OSS-Swallow-20B-RL-v0.1), [20B-RL-v0.1-MXFP4](https://huggingface.co/tokyotech-llm/GPT-OSS-Swallow-20B-RL-v0.1-MXFP4), [20B-CPT-v0.2](https://huggingface.co/tokyotech-llm/GPT-OSS-Swallow-20B-CPT-v0.2), [20B-SFT-v0.2.1](https://huggingface.co/tokyotech-llm/GPT-OSS-Swallow-20B-SFT-v0.2.1), [20B-RL-v0.2](https://huggingface.co/tokyotech-llm/GPT-OSS-Swallow-20B-RL-v0.2)) | **2026** | GPT-OSS (**20b**) | 事前学習: Wikipedia, Swallow Corpus v3.2, Nemotron-CC, Cosmopedia, Laboro ParaCorpus, Swallow Math v2, Swallow Code v2<br>(計 **419.4B** トークン)<br>SFT: GPT-OSS-LMSYS-Chat-1M-Synth, Swallow-Nemotron-Post-Training-Dataset-v1<br>RL: allenai/Dolci-Think-RL-7B (Math subset)<br>v0.2: エージェント用データ (Nemotron Agentic v1, SWE-Hero 等) を加えて継続事前学習 (**335.5B** トークン)、文脈長拡張 (CLE, **16.0B** トークン) により最大 **131,072** トークンに対応<br>SFT: 上記に Nemotron-SFT-Agentic-v2, SWE-Hero, Open-SWE-Traces v1.1, OpenResearcher-Dataset を追加<br>RLVR: guru-RL-92k-synth, IF_multi_constraints_upto5_curated | Swallowプロジェクト | Apache 2.0 |
| [ABEJA-Qwen3-14B-Agentic-256k-v0.1](https://tech-blog.abeja.asia/entry/geniac3-qwen3-agentic-model)<br>([v0.1](https://huggingface.co/abeja/ABEJA-Qwen3-14B-Agentic-256k-v0.1)) | **2026** | Qwen3 (**14b**) | 継続事前学習: 長文合成データ（YaRN によりコンテキスト長を128k→256kに拡張）<br>+ Agentic 能力強化のための強化学習 | ABEJA | Apache 2.0 |
| [Nekomata 14B](https://huggingface.co/rinna/nekomata-14b)<br>([14b](https://huggingface.co/rinna/nekomata-14b), [14b-instruction](https://huggingface.co/rinna/nekomata-14b-instruction), [14b-gguf](https://huggingface.co/rinna/nekomata-14b-gguf), [14b-instruction-gguf](https://huggingface.co/rinna/nekomata-14b-instruction-gguf)) | 2023 | Qwen (**14b**) | 事前学習: Wikipedia, Japanese C4, Japanese CC-100, Japanese OSCAR, The Pile, 独自のデータセット<br>(計 **66B** トークン)<br>Instruction Tuning: Dolly Dataset, FLAN, llm-japanese-datasetの一部 | rinna | Tongyi Qianwen LICENSE |
| [Swallow 13B](https://swallow-llm.github.io/swallow-llama.ja.html)<br>([13b-hf](https://huggingface.co/tokyotech-llm/Swallow-13b-hf), [13b-instruct-hf](https://huggingface.co/tokyotech-llm/Swallow-13b-instruct-hf), [13b-instruct-v0.1](https://huggingface.co/tokyotech-llm/Swallow-13b-instruct-v0.1), [13b-NVE-hf](https://huggingface.co/tokyotech-llm/Swallow-13b-NVE-hf)) | 2023 | Llama 2 (**13b**) | 事前学習: 日本語 Wikipedia, RefinedWeb, Swallow Corpus, The Pile<br>Instruction Tuning: Dolly Dataset, HH RLHF, OASST1<br>*v0.1モデルでは OASST1, OASST2 を使用 | Swallowプロジェクト | Llama 2 Community License |
| [LEIA-Swallow-13B](https://www.ousia.jp/news/leia)<br>([13b](https://huggingface.co/leia-llm/Leia-Swallow-13b)) | 2024 | Llama 2 (**13b**) | Swallow 13B に対して LEIA で追加学習 | 個人 ([山田育矢](https://scholar.google.com/citations?user=M7YivToAAAAJ), [李凌寒](https://scholar.google.co.jp/citations?user=z9is5FAAAAAJ)) | Llama 2 Community License |
| [ELYZA-japanese-Llama-2-13b](https://note.com/elyza/n/n5d42686b60b7)<br>([13b](https://huggingface.co/elyza/ELYZA-japanese-Llama-2-13b), [13b-instruct](https://huggingface.co/elyza/ELYZA-japanese-Llama-2-13b-instruct), [13b-fast](https://huggingface.co/elyza/ELYZA-japanese-Llama-2-13b-fast), [13b-fast-instruct](https://huggingface.co/elyza/ELYZA-japanese-Llama-2-13b-fast-instruct)) | 2023 | Llama 2 (**13b**) | 事前学翕: 日本語 Wikipedia, Japanese OSCAR, その他クロールデータなど<br>(計 **18B** トークン)<br>Instruction Tuning: 独自のデータセット | ELYZA | Llama 2 Community License |
| [cyberagent/Mistral-Nemo-Japanese-Instruct-2408](https://huggingface.co/cyberagent/Mistral-Nemo-Japanese-Instruct-2408) | 2024 | Mistral NeMo (**12b**) | 不明 | サイバーエージェント | Apache 2.0 |
| [NVIDIA-Nemotron-Nano-9B-v2-Japanese](https://huggingface.co/blog/nvidia/nemotron-nano-9b-v2-japanese-ja)<br>([9B](https://huggingface.co/nvidia/NVIDIA-Nemotron-Nano-9B-v2-Japanese)) | **2026** | Nemotron-Nano (**9b**) | 継続事前学習: Wikipedia, fineweb-2 Japanese, aozorabunko, sip3-ja-general-web-corpus, Nemotron-CC-v2.1, Nemotron-Pretraining-Specialized-v1<br>SFT: Nemotron-Personas-Japan をシードセットとした Tool Calling データセット, Nemotron-Post-Training-v3 | NVIDIA | NVIDIA Nemotron Open Model License Agreement |
| [Gemma-2-Llama Swallow 9B](https://swallow-llm.github.io/gemma2-llama-swallow.ja.html)<br>([9b-pt-v0.1](https://huggingface.co/tokyotech-llm/Gemma-2-Llama-Swallow-9b-pt-v0.1), [9b-it-v0.1](https://huggingface.co/tokyotech-llm/Gemma-2-Llama-Swallow-9b-it-v0.1)) | 2025 | Gemma 2 (**9b**) | 事前学習: Wikipedia, DCLM-baseline-1.0, Swallow Corpus Version 2, Cosmopedia, Laboro ParaCorpus, FineMath-4+, Swallow Code Version 0.3<br>Instruction Tuning: Gemma-2-LMSYS-Chat-1M-Synth, Swallow-Magpie-Ultra-v0.1, Swallow-Gemma-Magpie-v0.1 | Swallowプロジェクト | Llama 3.3 Community License & Gemma Terms of Use |
| [Qwen3 Swallow 8B](https://swallow-llm.github.io/qwen3-swallow.ja.html)<br>([8B-CPT-v0.2](https://huggingface.co/tokyotech-llm/Qwen3-Swallow-8B-CPT-v0.2), [8B-SFT-v0.2](https://huggingface.co/tokyotech-llm/Qwen3-Swallow-8B-SFT-v0.2), [8B-RL-v0.2](https://huggingface.co/tokyotech-llm/Qwen3-Swallow-8B-RL-v0.2), [8B-RL-v0.2-AWQ-INT4](https://huggingface.co/tokyotech-llm/Qwen3-Swallow-8B-RL-v0.2-AWQ-INT4)) | **2026** | Qwen3 (**8b**) | 事前学習: Wikipedia, Swallow Corpus v3.2, Nemotron-CC, Cosmopedia, Laboro ParaCorpus, Swallow Math v2, Swallow Code v2<br>(計 **209.7B** トークン)<br>SFT: GPT-OSS-LMSYS-Chat-1M-Synth, Swallow-Nemotron-Post-Training-Dataset-v1<br>RL: allenai/Dolci-Think-RL-7B (Math subset) | Swallowプロジェクト | Apache 2.0 |
| [Llama 3.1 Swallow 8B](https://swallow-llm.github.io/llama3.1-swallow.ja.html)<br>([8B-v0.1](https://huggingface.co/tokyotech-llm/Llama-3.1-Swallow-8B-v0.1), [8B-Instruct-v0.1](https://huggingface.co/tokyotech-llm/Llama-3.1-Swallow-8B-Instruct-v0.1), [8B-v0.2](https://huggingface.co/tokyotech-llm/Llama-3.1-Swallow-8B-v0.2), [8B-Instruct-v0.2](https://huggingface.co/tokyotech-llm/Llama-3.1-Swallow-8B-Instruct-v0.2), [8B-Instruct-v0.3](https://huggingface.co/tokyotech-llm/Llama-3.1-Swallow-8B-Instruct-v0.3), [8B-Instruct-v0.5](https://huggingface.co/tokyotech-llm/Llama-3.1-Swallow-8B-Instruct-v0.5)) | 2025 | Llama 3.1 (**8b**) | 事前学習: The Stack v2, Wikipedia, DCLM-baseline-1.0, Swallow Corpus Version 2, Cosmopedia, Laboro ParaCorpus<br>Instruction Tuning: lmsys-chat-1m-synth-ja-wo-pii-and-template-instructions, lmsys-chat-1m-synth-en-wo-pii-and-template-instructions, filtered-magpie-ultra-ja, filtered-magpie-ultra-en, gemma-magpie, Gemma-3-LMSYS-Chat-1M-Synth | Swallowプロジェクト | Llama 3.1 Community License<br>(Instructモデルは Gemma Terms of Use も適用) |
| [Llama 3 Swallow 8B](https://swallow-llm.github.io/llama3-swallow.ja.html)<br>([8B-v0.1](https://huggingface.co/tokyotech-llm/Llama-3-Swallow-8B-v0.1), [8B-Instruct-v0.1](https://huggingface.co/tokyotech-llm/Llama-3-Swallow-8B-Instruct-v0.1)) | 2023 | Llama 3 (**8b**) | 事前学習: Algebraic Stack, Wikipedia, RefinedWeb, Swallow Corpus, Cosmopedia, Laboro ParaCorpus, OpenWebMath<br>Instruction Tuning: OASST1 [^17] | Swallowプロジェクト | Llama 3 Community License |
| [turing-motors/Llama-3-heron-brain-8B-v0.3](https://huggingface.co/turing-motors/Llama-3-heron-brain-8B-v0.3) | 2024 | Llama 3 (**8b**) | Llama 3 Swallow 8B に対して追加学習（詳細不明） | Turing | Llama 3 Community License |
| [Llama 3 Youko 8B](https://huggingface.co/rinna/llama-3-youko-8b)<br>([8b](https://huggingface.co/rinna/llama-3-youko-8b), [8b-instruct](https://huggingface.co/rinna/llama-3-youko-8b-instruct), [8b-gptq](https://huggingface.co/rinna/llama-3-youko-8b-gptq), [8b-instruct-gptq](https://huggingface.co/rinna/llama-3-youko-8b-instruct-gptq)) | 2024 | Llama 3 (**8b**) | 事前学習: Wikipedia, Japanese C4, Japanese CC-100, Japanese OSCAR, The Pile, 独自のデータセット<br>(計 **22B** トークン)<br>Instruction Tuning[^11]: Aya Dataset (Japanese subset), FLAN, Dolly Dataset, HH RLHF, OASST1, OASST2, MetaMathQA, CodeAlpaca Dataset, 独自のデータセット<br>DPO: HelpSteer, HelpSteer2, 独自のデータセット | rinna | Llama 3 Community License |
| [Llama 3 ELYZA JP 8B](https://note.com/elyza/n/n360b6084fdbd)<br>([8B](https://huggingface.co/elyza/Llama-3-ELYZA-JP-8B), [8B-GGUF](https://huggingface.co/elyza/Llama-3-ELYZA-JP-8B-GGUF), [8B-AWQ](https://huggingface.co/elyza/Llama-3-ELYZA-JP-8B-AWQ)) | 2024 | Llama 3 (**8b**) | 不明 | ELYZA | Llama 3 Community License |
| [Llama 3 neoAI 8B Chat v0.1](https://prtimes.jp/main/html/rd/p/000000017.000109048.html)<br>([8B-Chat-v0.1](https://huggingface.co/neoai-inc/Llama-3-neoAI-8B-Chat-v0.1)) | 2024 | Llama 3 (**8b**) | 不明 | neoAI | Llama 3 Community License |
| [Llama 3 tedllm](https://www.teldevice.co.jp/pro_info/2024/press_241023.php)<br>([v0](https://huggingface.co/tokyo-electron-device-ai/llama3-tedllm-8b-v0)) | 2024 | Llama 3 (**8b**) | 事前学習: 日本語の一般コーパス | 東京エレクトロン デバイス | Llama 3 Community License |
| [ELYZA-Shortcut-1.0-Qwen-7B](https://zenn.dev/elyza/articles/bc68f53fc0a83b)<br>([7B](https://huggingface.co/elyza/ELYZA-Shortcut-1.0-Qwen-7B)) | 2025 | Qwen 2.5 (**7b**) | 事前学習 + SFT | ELYZA | Apache 2.0 |
| [ELYZA-Diffusion-1.0-Dream-7B](https://zenn.dev/elyza/articles/f9dd010e895a34)<br>([Base-7B](https://huggingface.co/elyza/ELYZA-Diffusion-Base-1.0-Dream-7B), [Instruct-7B](https://huggingface.co/elyza/ELYZA-Diffusion-Instruct-1.0-Dream-7B)) | **2026** | Dream (**7b**) | 事前学習: 日本語テキスト (約 **62B** トークン)<br>Instruction Tuning: 日本語の指示データ (約 **0.18B** トークン) | ELYZA | Apache 2.0 |
| [Swallow 7B](https://swallow-llm.github.io/swallow-llama.ja.html)<br>([7b-hf](https://huggingface.co/tokyotech-llm/Swallow-7b-hf), [7b-instruct-hf](https://huggingface.co/tokyotech-llm/Swallow-7b-instruct-hf), [7b-instruct-v0.1](https://huggingface.co/tokyotech-llm/Swallow-7b-instruct-v0.1), [7b-NVE-hf](https://huggingface.co/tokyotech-llm/Swallow-7b-NVE-hf), [7b-NVE-instruct-hf](https://huggingface.co/tokyotech-llm/Swallow-7b-NVE-instruct-hf), [7b-plus-hf](https://huggingface.co/tokyotech-llm/Swallow-7b-plus-hf)) | 2023 | Llama 2 (**7b**) | 事前学習: 日本語 Wikipedia, RefinedWeb, Swallow Corpus, The Pile<br>Instruction Tuning: Dolly Dataset, HH RLHF, OASST1<br>*v0.1モデルでは OASST1, OASST2 を使用 | Swallowプロジェクト | Llama 2 Community License |
| [LEIA-Swallow-7B](https://www.ousia.jp/news/leia)<br>([7b](https://huggingface.co/leia-llm/Leia-Swallow-7b)) | 2024 | Llama 2 (**7b**) | Swallow 7B に対して LEIA で追加学習 | 個人 ([山田育矢](https://scholar.google.com/citations?user=M7YivToAAAAJ), [李凌寒](https://scholar.google.co.jp/citations?user=z9is5FAAAAAJ)) | Llama 2 Community License |
| [ELYZA-japanese-Llama-2-7b](https://note.com/elyza/n/na405acaca130)<br> ([7b](https://huggingface.co/elyza/ELYZA-japanese-Llama-2-7b), [7b-instruct](https://huggingface.co/elyza/ELYZA-japanese-Llama-2-7b-instruct), [7b-fast](https://huggingface.co/elyza/ELYZA-japanese-Llama-2-7b-fast), [7b-fast-instruct](https://huggingface.co/elyza/ELYZA-japanese-Llama-2-7b-fast-instruct)) | 2023 | Llama 2 (**7b**) | 事前学習: 日本語 Wikipedia, Japanese OSCAR, その他クロールデータなど<br>(計 **18B** トークン)<br>Instruction Tuning: 独自のデータセット | ELYZA | Llama 2 Community License |
| [Youri 7B](https://huggingface.co/rinna/youri-7b)<br>([7b](https://huggingface.co/rinna/youri-7b), [7b-instruction](https://huggingface.co/rinna/youri-7b-instruction), [7b-chat](https://huggingface.co/rinna/youri-7b-chat), [7b-gptq](https://huggingface.co/rinna/youri-7b-gptq), [7b-instruction-gptq](https://huggingface.co/rinna/youri-7b-instruction-gptq), [7b-chat-gptq](https://huggingface.co/rinna/youri-7b-chat-gptq)) | 2023 | Llama 2 (**7b**) | 事前学習: Wikipedia, Japanese C4, Japanese CC-100, Japanese OSCAR, The Pile, 独自のデータセット<br>(計 **40B** トークン)<br>Instruction Tuning: Dolly Dataset, FLAN, llm-japanese-datasetの一部 | rinna | Llama 2 Community License |
| [houou-7b](https://corp.moneyforward.com/news/release/corp/20231206-mf-press-1/)<br>([instruction-7b-v1](https://huggingface.co/moneyforward/houou-instruction-7b-v1), [instruction-7b-v2](https://huggingface.co/moneyforward/houou-instruction-7b-v2), [instruction-7b-v3](https://huggingface.co/moneyforward/houou-instruction-7b-v3)) | 2023 | Llama 2 (**7b**) | Youri 7B (base) に対して Instruction Tuning: [ichikara-instruction](https://liat-aip.sakura.ne.jp/wp/llm%E3%81%AE%E3%81%9F%E3%82%81%E3%81%AE%E6%97%A5%E6%9C%AC%E8%AA%9E%E3%82%A4%E3%83%B3%E3%82%B9%E3%83%88%E3%83%A9%E3%82%AF%E3%82%B7%E3%83%A7%E3%83%B3%E3%83%87%E3%83%BC%E3%82%BF%E4%BD%9C%E6%88%90/) | マネーフォワード | Llama 2 Community License |
| [Japanese Stable LM Beta 7B](https://huggingface.co/stabilityai/japanese-stablelm-base-beta-70b)<br>([base-beta-7b](https://huggingface.co/stabilityai/japanese-stablelm-base-beta-7b), [base-ja_vocab-beta-7b](https://huggingface.co/stabilityai/japanese-stablelm-base-ja_vocab-beta-7b), [instruct-beta-7b](https://huggingface.co/stabilityai/japanese-stablelm-instruct-beta-7b), [instruct-ja_vocab-beta-7b](https://huggingface.co/stabilityai/japanese-stablelm-instruct-ja_vocab-beta-7b)) | 2023 | Llama 2 (**7b**) | 事前学習: Wikipedia, Japanese mC4, Japanese CC-100, Japanese OSCAR, SlimPajama(Books3を除外)<br>(計 **100B** トークン)<br>Instruction Tuning: Dolly Dataset, HH RLHF, OASST1 | Stability AI | Llama 2 Community License |
| [SambaLingo-Japanese](https://sambanova.ai/blog/sambalingo-open-source-language-experts)<br>([Base](https://huggingface.co/sambanovasystems/SambaLingo-Japanese-Base), [Chat](https://huggingface.co/sambanovasystems/SambaLingo-Japanese-Chat)) | 2024 | Llama 2 (**7b**) | 事前学習: CulturaX<br>Instruction Tuning: ultrachat_200k<br>DPO: ultrafeedback, cai-conversation-harmless | SambaNova Systems | Llama 2 Community License (?)[^12] |
| [blue-lizard](https://prtimes.jp/main/html/rd/p/000000010.000125694.html)<br>([blue-lizard](https://huggingface.co/Deepreneur/blue-lizard)) | 2024 | Llama 2 (**7b**) | 不明 | Deepreneur | Llama 2 Community License |
| [Swallow-MS 7B](https://swallow-llm.github.io/swallow-mistral.ja.html)<br>([7b-v0.1](https://huggingface.co/tokyotech-llm/Swallow-MS-7b-v0.1), [7b-instruct-v0.1](https://huggingface.co/tokyotech-llm/Swallow-MS-7b-instruct-v0.1)) | 2024 | Mistral-7B-v0.1 (**7b**) | 事前学習: Algebraic Stack, Japanese Wikipedia, RefinedWeb, Swallow Corpus, The Pile<br>Instruction Tuning: Dolly Dataset, OASST1 | Swallowプロジェクト | Apache 2.0 |
| [Rakuten AI 2.0](https://corp.rakuten.co.jp/news/press/2025/0212_02.html)<br>([8x7B](https://huggingface.co/Rakuten/RakutenAI-2.0-8x7B), [8x7B-instruct](https://huggingface.co/Rakuten/RakutenAI-2.0-8x7B-instruct)) | 2025 | Mistral-7B-v0.1 (**7b**) | | 楽天 | Apache 2.0 |
| [RakutenAI-7B](https://corp.rakuten.co.jp/news/press/2024/0321_01.html?year=2024&month=3&category=corp)<br>([7B](https://huggingface.co/Rakuten/RakutenAI-7B), [7B-instruct](https://huggingface.co/Rakuten/RakutenAI-7B-instruct), [7B-chat](https://huggingface.co/Rakuten/RakutenAI-7B-chat)) | 2024 | Mistral-7B-v0.1 (**7b**) | 事前学習: 不明<br>Instruction Tuning: Dolly Dataset, OASST1, （jasterと同様に）言語理解データセットの訓練データを Instruction Tuning 用に変換したもの, 独自のデータセット | 楽天 | Apache 2.0 |
| [Japanese Stable LM Gamma 7B](https://huggingface.co/stabilityai/japanese-stablelm-base-gamma-7b)<br>([base-gamma-7b](https://huggingface.co/stabilityai/japanese-stablelm-base-gamma-7b), [instruct-gamma-7b](https://huggingface.co/stabilityai/japanese-stablelm-instruct-gamma-7b)) | 2023 | Mistral-7B-v0.1 (**7b**) | 事前学習: Wikipedia, Japanese mC4, Japanese CC-100, Japanese OSCAR, SlimPajama(Books3を除外)<br>(計 **100B** トークン)<br>Instruction Tuning: Dolly Dataset, HH RLHF, llm-japanese-dataSetのwikinews subset | Stability AI |  Apache 2.0  |
| [ChatNTQ JA 7B](https://huggingface.co/NTQAI/chatntq-ja-7b-v1.0)<br>([7b-v1.0](https://huggingface.co/NTQAI/chatntq-ja-7b-v1.0)) | 2024 | Mistral-7B-v0.1 (**7b**) | Japanese Stable LM Gamma 7B (base) に対して独自のデータセットで Instruction Tuning | NTQ Solution（現 NTQ） | Apache 2.0  |
| [Shisa Gamma 7B](https://huggingface.co/augmxnt/shisa-gamma-7b-v1)<br>([7b-v1](https://huggingface.co/augmxnt/shisa-gamma-7b-v1)) | 2023 | Mistral-7B-v0.1 (**7b**) | Japanese Stable LM Gamma 7B (base) に対して ultra-orca-boros-en-ja で Instruction Tuning | AUGMXNT | Apache 2.0 (?)[^12]  |
| [Shisa 7B](https://github.com/AUGMXNT/shisa/wiki)<br>([base-7b-v1](https://huggingface.co/augmxnt/shisa-base-7b-v1), [7b-v1](https://huggingface.co/augmxnt/shisa-7b-v1)) | 2023 | Mistral-7B-v0.1 (**7b**) | 事前学習: shisa-pretrain-en-ja-v1 (**8B** トークン)<br>Instruction Tuning & DPO: ultra-orca-boros-en-ja, shisa-en-ja-dpo-v1  | AUGMXNT |  Apache 2.0 (?)[^12]  |
| [Karasu](https://www.lightblue-tech.com/2024/01/15/20240115_news/)<br>([7B](https://huggingface.co/lightblue/karasu-7B), [7B-chat](https://huggingface.co/lightblue/karasu-7B-chat), [7B-chat-plus](https://huggingface.co/lightblue/karasu-7B-chat-plus), [7B-chat-plus-unleashed](https://huggingface.co/lightblue/karasu-7B-chat-plus-unleashed)) | 2024 | Mistral-7B-v0.1 (**7b**) | Shisa 7B (base) に対して以下のデータセットで追加事前学習: 青空文庫, 日本の法律・判例, 日本語 Wikipedia, CulturaX の日本ドメインのデータ, UltraChat 200k (計 **7B** トークン)<br>Instruction Tuning: ultra-orca-boros-en-ja-v1, OASST1, ShareGPT, 独自のデータセット | Lightblue | Apache 2.0 (?)[^12]  |
| [Nekomata 7B](https://huggingface.co/rinna/nekomata-7b)<br>([7b](https://huggingface.co/rinna/nekomata-7b), [7b-instruction](https://huggingface.co/rinna/nekomata-7b-instruction), [7b-gguf](https://huggingface.co/rinna/nekomata-7b-gguf), [7b-instruction-gguf](https://huggingface.co/rinna/nekomata-7b-instruction-gguf)) | 2023 | Qwen (**7b**) | 事前学習: Wikipedia, Japanese C4, Japanese CC-100, Japanese OSCAR, The Pile, 独自のデータセット<br>(計 **66B** トークン)<br>Instruction Tuning: Dolly Dataset, FLAN, llm-japanese-datasetの一部 | rinna | Tongyi Qianwen LICENSE |
| [lightblue/japanese-mpt-7b](https://huggingface.co/lightblue/japanese-mpt-7b) | 2023 | MPT (**7b**) | Japanese mC4 | Lightblue | Apache 2.0 |
| [Japanese Stable LM 3B-4E1T](https://huggingface.co/stabilityai/japanese-stablelm-base-gamma-7b)<br>([3b-4e1t-base](https://huggingface.co/stabilityai/japanese-stablelm-3b-4e1t-base), [3b-4e1t-instruct](https://huggingface.co/stabilityai/japanese-stablelm-3b-4e1t-instruct)) | 2024 | StableLM-3B-4E1T (**3b**) | 事前学習: Wikipedia, Japanese mC4, Japanese CC-100, Japanese OSCAR, SlimPajama(Books3を除外)<br>(計 **100B** トークン)<br>Instruction Tuning: Dolly Dataset, HH RLHF, llm-japanese-datasetのwikinews subset | Stability AI |  Apache 2.0  |
| [kotomamba-2.8B-CL](https://huggingface.co/kotoba-tech/kotomamba-2.8B-CL-v1.0) | 2024 | mamba-2.8b-slimpj<br>(**2.8b**) | 日本語 Wikipedia, Swallow Corpus, SlimPajama | Kotoba Technologies | Apache 2.0 |
| [Gemma-2-Llama Swallow 2B](https://swallow-llm.github.io/gemma2-llama-swallow.ja.html)<br>([2b-pt-v0.1](https://huggingface.co/tokyotech-llm/Gemma-2-Llama-Swallow-2b-pt-v0.1), [2b-it-v0.1](https://huggingface.co/tokyotech-llm/Gemma-2-Llama-Swallow-2b-it-v0.1)) | 2025 | Gemma 2 (**2b**) | 事前学習: Wikipedia, DCLM-baseline-1.0, Swallow Corpus Version 2, Cosmopedia, Laboro ParaCorpus, FineMath-4+, Swallow Code Version 0.3<br>Instruction Tuning: Gemma-2-LMSYS-Chat-1M-Synth, Swallow-Magpie-Ultra-v0.1, Swallow-Gemma-Magpie-v0.1 | Swallowプロジェクト | Llama 3.3 Community License & Gemma Terms of Use |
| [Gemma 2 Baku 2B](https://huggingface.co/rinna/gemma-2-baku-2b)<br>([2b](https://huggingface.co/rinna/gemma-2-baku-2b), [2b-it](https://huggingface.co/rinna/gemma-2-baku-2b-it)) | 2024 | Gemma 2 (**2b**) | 事前学習: Wikipedia, Japanese C4, Japanese CC-100, Japanese OSCAR, The Pile, 独自のデータセット<br>(計 **80B** トークン)<br>OPRO: 独自のデータセット [^20] | rinna | Gemma Terms of Use |
| [Japanese Stable LM 2 1.6B](https://huggingface.co/stabilityai/japanese-stablelm-2-base-1_6b)<br>([base](https://huggingface.co/stabilityai/japanese-stablelm-2-base-1_6b), [instruct](https://huggingface.co/stabilityai/japanese-stablelm-2-instruct-1_6b)) | 2024 | Stable LM 2 1.6B (**1.6b**) | 事前学習: Wikipedia, CulturaX<br>Instruction Tuning: jaster, [ichikara-instruction](https://liat-aip.sakura.ne.jp/wp/llm%E3%81%AE%E3%81%9F%E3%82%81%E3%81%AE%E6%97%A5%E6%9C%AC%E8%AA%9E%E3%82%A4%E3%83%B3%E3%82%B9%E3%83%88%E3%83%A9%E3%82%AF%E3%82%B7%E3%83%A7%E3%83%B3%E3%83%87%E3%83%BC%E3%82%BF%E4%BD%9C%E6%88%90/), alpaca-gpt4-japanese, ultra-orca-boros-en-ja-v1 | Stability AI | STABILITY AI NON-COMMERCIAL RESEARCH COMMUNITY LICENSE |
| [TinySwallow-1.5B](https://sakana.ai/taid-jp/)<br>([1.5B](https://huggingface.co/SakanaAI/TinySwallow-1.5B), [1.5B-Instruct](https://huggingface.co/SakanaAI/TinySwallow-1.5B-Instruct), [1.5B-Instruct-q4f32_1-MLC](https://huggingface.co/SakanaAI/TinySwallow-1.5B-Instruct-q4f32_1-MLC), [1.5B-Insturct-GGUF](https://huggingface.co/SakanaAI/TinySwallow-1.5B-Instruct-GGUF)) | 2025 | Qwen2.5 (**1.5b**) | 事前学習: Qwen2.5 (32b) を教師として TAID で学習<br>Instruction Tuning: Gemma-2-LMSYS-Chat-1M-Synth, swallow-magpie-ultra-v0.1, swallow-gemma-magpie-v0.1 | Sakana AI, Swallowプロジェクト | Apache 2.0 |
| [EQUES/OpenRS3-GRPO-ja](https://huggingface.co/EQUES/OpenRS3-GRPO-ja) | 2025 | Qwen2.5 (**1.5b**) | TinySwallow-1.5B-Instruct に対して kunishou/OpenMathInstruct-1-1.8m-ja でGRPO学習 | EQUES Inc. | ？ |
| [EQUES/TinyDeepSeek-JP-1.5B](https://huggingface.co/EQUES/TinyDeepSeek-JP-1.5B) | 2025 | Qwen2.5 (**1.5b**) | TinySwallow-1.5B-Instruct に対して EQUES/japanese_ultrachat_6.6k でTAID蒸留 | EQUES Inc. | Apache 2.0 |
| [EQUES/TinySwallow-Stratos-1.5B](https://huggingface.co/EQUES/TinySwallow-Stratos-1.5B) | 2025 | Qwen2.5 (**1.5b**) | TinySwallow-1.5B-Instruct に対して Bespoke-Stratos-35k で推論能力強化 | EQUES Inc. | Apache 2.0 |
| [karasu-1.1B](https://huggingface.co/lightblue/karasu-1.1B) | 2023 | TinyLlama (**1.1b**) | 事前学習: Japanese OSCAR, Japanese mC4<br>(計 **3B** トークン) | Lightblue | Apache 2.0 |

<a id="generative-continual-domain-specific"></a>
#### ドメイン特化型

|    | 公開年 | ドメイン | ベースのLLM  | 学習テキスト |  開発元  | ライセンス |
|:---|:---:|:---:|:---:|:---:|:---:|:---:|
| [Weblab-MedLLM-GLM-4.7](https://huggingface.co/weblab-LLM-M/Weblab-MedLLM-GLM-4.7) | **2026** | 医療 | GLM-4.7 (**355b-A32B**) | 医学論文・医学書籍・診療ガイドライン・試験問題などを由来とする独自の合成データで継続事前学習、その後事後学習 | 東大 松尾・岩澤研 | MIT[^28] |
| [Weblab-MedLLM-Qwen3-235B](https://www.t.u-tokyo.ac.jp/press/pr2026-07-08-001)<br>([Instruct](https://huggingface.co/weblab-LLM-M/Weblab-MedLLM-Qwen3-235B-Instruct), [Thinking](https://huggingface.co/weblab-LLM-M/Weblab-MedLLM-Qwen3-235B-Thinking)) | **2026** | 医療 | Qwen3 (**235b-A22B**) | 医学論文・医学書籍・診療ガイドライン・試験問題などを由来とする独自の合成データで継続事前学習、その後事後学習 | 東大 松尾・岩澤研 | Apache 2.0[^28] |
| [Weblab-MedLLM-gpt-oss-120b](https://huggingface.co/weblab-LLM-M/Weblab-MedLLM-gpt-oss-120b) | **2026** | 医療 | GPT-OSS (**120b**) | 医学論文・医学書籍・診療ガイドライン・試験問題などを由来とする独自の合成データで継続事前学習、その後事後学習 | 東大 松尾・岩澤研 | Apache 2.0[^28] |
| [Medical-GPT-OSS-Swallow-120B](https://huggingface.co/tokyotech-llm/Medical-GPT-OSS-Swallow-120B) | **2026** | 医療 | GPT-OSS (**120b**) | 生物医学文献・医療合成データ・医療QA・診療ガイドライン等の医療ドメインテキストを中心とした混合データで GPT-OSS Swallow 120B (RL) に継続事前学習 | Swallowプロジェクト | Apache 2.0[^25] |
| [pfnet/Preferred-MedLLM-Qwen-72B](https://huggingface.co/pfnet/Preferred-MedLLM-Qwen-72B) | 2025 | 医療 | Qwen2.5 (**72b**) | 独自の医療関連テキストコーパスで継続事前学習 | Preferred Networks | Qwen LICENSE |
| [Llama3-Preferred-MedSwallow-70B](https://tech.preferred.jp/ja/blog/llama3-preferred-medswallow-70b/)<br>([70B](https://huggingface.co/pfnet/Llama3-Preferred-MedSwallow-70B)) | 2024 | 医療 | Llama 3 (**70b**) | 医師国家試験（2017年以前）の解説等からなる PFN 独自の医療データセットで学習 | Preferred Networks | Llama 3 Community License |
| [AIgroup-CVM-utokyohospital/MedSwallow-70b](https://huggingface.co/AIgroup-CVM-utokyohospital/MedSwallow-70b) | 2024 | 医療 | Llama 2 (**70b**) | 日本語に翻訳した USMLE データセットで Instruction Tuning | 東京大学医学部附属病院 循環器内科 AIグループ | CC BY-NC-SA 4.0 |
| [Medical-Qwen3-Swallow-32B](https://huggingface.co/tokyotech-llm/Medical-Qwen3-Swallow-32B) | **2026** | 医療 | Qwen3 (**32b**) | 生物医学文献・医療合成データ・医療QA・診療ガイドライン等の医療ドメインテキストを中心とした混合データで Qwen3 Swallow 32B (RL) に継続事前学習 | Swallowプロジェクト | Apache 2.0[^25] |
| [Medical-Qwen3-Swallow-30B-A3B](https://huggingface.co/tokyotech-llm/Medical-Qwen3-Swallow-30B-A3B) | **2026** | 医療 | Qwen3 (**30b-A3B**) | 生物医学文献・医療合成データ・医療QA・診療ガイドライン等の医療ドメインテキストを中心とした混合データで Qwen3 Swallow 30B-A3B (RL) に継続事前学習 | Swallowプロジェクト | Apache 2.0[^25] |
| [gpt-oss-20b-Ja-Fin](https://arxiv.org/abs/2603.01353)<br>([CPT](https://huggingface.co/nri-ai/gpt-oss-20b-Ja-Fin-CPT), [Thinking](https://huggingface.co/nri-ai/gpt-oss-20b-Ja-Fin-Thinking)) | **2026** | 金融 | GPT-OSS (**20b**) | Common Crawl 等の公開ソースから構築した日本語金融コーパス（ドメイン分類・品質フィルタリングを実施）で継続事前学習 | 野村総合研究所 | Apache 2.0 |
| [nekomata-14b-pfn-qfin](https://tech.preferred.jp/ja/blog/qfin-llm-continual-pretraining/)<br>([qfin](https://huggingface.co/pfnet/nekomata-14b-pfn-qfin), [qfin-inst-merge](https://huggingface.co/pfnet/nekomata-14b-pfn-qfin-inst-merge)) | 2024 | 金融 | Qwen (**14b**) | 中央銀行の会見・政策決定会合要旨、金融機関のレポート・用語集・企業情報、Wikipedia の金融記事等からなる金融特化コーパス（約810万文書・約3.7億トークン）で継続事前学習（qfin-inst-merge は instruct モデルとのマージ） | Preferred Networks | Tongyi Qianwen LICENSE |
| [Qwen3-14B-Ja-Fin](https://arxiv.org/abs/2603.01353)<br>([CPT](https://huggingface.co/nri-ai/Qwen3-14B-Ja-Fin-CPT), [Thinking](https://huggingface.co/nri-ai/Qwen3-14B-Ja-Fin-Thinking)) | **2026** | 金融 | Qwen3 (**14b**) | Common Crawl 等の公開ソースから構築した日本語金融コーパス（ドメイン分類・品質フィルタリングを実施）で継続事前学習 | 野村総合研究所 | Apache 2.0 |
| [Watashiha-Llama-2-13B-Ogiri-sft](https://huggingface.co/watashiha/Watashiha-Llama-2-13B-Ogiri-sft)<br>([sft](https://huggingface.co/watashiha/Watashiha-Llama-2-13B-Ogiri-sft), [sft-neuron](https://huggingface.co/watashiha/Watashiha-Llama-2-13B-Ogiri-sft-neuron)) | 2024 | 大喜利 | Llama 2 (**13b**) | 事前学習: C4・CC-100・OSCAR の日本語データ、日英 Wikipedia、独自データ（計 650億トークン）<br>SFT: 大喜利データ | わたしは | Llama 2 Community License |
| [Medical-Qwen3-Swallow-8B](https://huggingface.co/tokyotech-llm/Medical-Qwen3-Swallow-8B) | **2026** | 医療 | Qwen3 (**8b**) | 生物医学文献・医療合成データ・医療QA・診療ガイドライン等の医療ドメインテキストを中心とした混合データで Qwen3 Swallow 8B (RL) に継続事前学習 | Swallowプロジェクト | Apache 2.0[^25] |
| [MedExamDoc-Llama-3.1-Swallow-8B-Instruct-v0.5](https://huggingface.co/IngentaAITeam/MedExamDoc-Llama-3.1-Swallow-8B-Instruct-v0.5) | 2025 | 医療 | Llama 3.1 (**8b**) | JMedBench, KokushiMD-10 を用いて QLoRA でファインチューニング | Ingenta | Llama 3.1 Community License |
| [からまる](https://sakana.ai/karamaru/)<br>([Karamaru-v1](https://huggingface.co/SakanaAI/Llama-3-Karamaru-v1)) | 2025 | 江戸時代の古文 | Llama 3 (**8b**) | 江戸時代のテキスト約2,500万文字（人間による翻刻 約1,300万字: みんなで翻刻・国文学研究資料館、AI翻刻 約1,200万字: くずし字OCR「RURI」）で継続事前学習 | Sakana AI | Llama 3 Community License |
| [Llama 3.1 Future Code Ja 8B](https://huggingface.co/future-architect/Llama-3.1-Future-Code-Ja-8B) | 2025 | コーディング | Llama 3.1<br>(**8b**) | The Stack v2（コード）, LLM-jp Corpus v3（日本語の一部）で継続事前学習（コード 204.9B・自然言語 85.7B トークン） | フューチャー | Llama 3.1 Community License |
| [JPharmatron](https://huggingface.co/collections/EQUES/jpharmatron)<br>([7B-base](https://huggingface.co/EQUES/JPharmatron-7B-base), [7B](https://huggingface.co/EQUES/JPharmatron-7B)) | 2025 | 薬学 | Qwen2.5 (**7b**) | 日本語の薬学テキスト（20億トークン）と英語の生物医学テキスト（80億トークン）で継続事前学習 | EQUES Inc. | CC BY-SA 4.0 |
| [ELYZA-japanese-CodeLlama-7b](https://note.com/elyza/n/n5bce23d7c9c8)<br>([7b](https://huggingface.co/elyza/ELYZA-japanese-CodeLlama-7b), [7b-instruct](https://huggingface.co/elyza/ELYZA-japanese-CodeLlama-7b-instruct)) | 2023 | コーディング |  Code Llama<br>(**7b**) | 事前学習: OSCAR・Wikipedia・独自クロールデータ等の日本語テキスト（180億トークン）<br>instruct: ELYZA 独自の事後学習（詳細非公開） | ELYZA | Llama 2 Community License |
| [AIBunCho/japanese-novel-gpt-j-6b](https://huggingface.co/AIBunCho/japanese-novel-gpt-j-6b) | 2023 | 物語生成 | GPT-J (**6b**) | 日本語の小説データで追加学習（ベースの日本語 GPT-J は cc100 日本語・Wikipedia・Web データで学習） | 個人 ([大曽根宏幸](https://scholar.google.co.jp/citations?user=6ID5K3oAAAAJ)) | CreativeML OpenRAIL-M License |
| [NovelAI/genji-jp](https://huggingface.co/NovelAI/genji-jp) | 2022 | 物語生成 | GPT-J (**6b**) | 独自の日本語ストーリーテリングデータセットでファインチューニング | NovelAI |  ？  |

<a id="instruction-only-models"></a>
### 海外モデルに日本語で事後学習を行ったモデル（継続事前学習なし、または詳細不明）

<a id="generative-instruction-only-general"></a>
#### 汎用

|    | 公開年 | ベースのLLM  | 学習テキスト | 開発元  | ライセンス / 利用規約 |
|:---|:---:|:---:|:---:|:---:|:---:|
| [Rakuten AI 3.0](https://corp.rakuten.co.jp/news/press/2026/0317_01.html)<br>([RakutenAI-3.0](https://huggingface.co/Rakuten/RakutenAI-3.0)) | **2026** | DeepSeek-V3 (**671b**) [^24] | 不明 | 楽天 | Apache 2.0 |
| [Llama 3.1 Shisa V2 405B](https://shisa.ai/posts/shisa-v2-405b-ja-pr/)<br>([**405b**](https://huggingface.co/shisa-ai/shisa-v2-llama3.1-405b)) | 2025 | Llama 3.1 (**405b**) | 高品質な日本語データセットでSFT/DPO | Shisa.AI | Llama 3.1 Community License |
| [AXCXEPT/EZO-Qwen2.5-72B-Instruct](https://huggingface.co/AXCXEPT/EZO-Qwen2.5-72B-Instruct)<br>[AXCXEPT/EZO-AutoCoTRAG-Qwen2.5-72B-Instruct_q4](https://huggingface.co/AXCXEPT/EZO-AutoCoTRAG-Qwen2.5-72B-Instruct_q4) | 2024 | Qwen2.5 (**72b**) || Axcxept | Qwen License |
| [ao-Karasu](https://note.com/lightblue_tech/n/nfda12435b262)<br>([72B](https://huggingface.co/lightblue/ao-karasu-72B)) | 2024 | Qwen1.5 (**72b**) | ultra-orca-boros-en-ja-v1, OASST1, ShareGPT, 日本語の公開技術ブログ, ニュース記事, QAサイトの回答, 独自のデータセット | Lightblue |  Tongyi Qianwen LICENSE (?)[^12] |
| [Shisa V2.1 70B](https://shisa.ai/posts/shisa-v2.1-ja-pr/)<br>([**70b**](https://huggingface.co/shisa-ai/shisa-v2.1-llama3.3-70b)) | 2025 | Llama 3.3 (**70b**) | SFT/DPO/強化学習/モデルマージを組み合わせた学習 | Shisa.AI | Llama 3.3 Community License |
| [shisa-ai/shisa-v2-llama3.3-70b](https://huggingface.co/shisa-ai/shisa-v2-llama3.3-70b) | 2025 | Llama 3.3 (**70b**) || Shisa.AI | Llama 3.3 Community License |
| [AXCXEPT/Llama-3.1-70B-EZO-1.1-it](https://huggingface.co/AXCXEPT/Llama-3.1-70B-EZO-1.1-it) | 2024 | Llama 3.1 (**70b**) || Axcxept | Llama 3.1 Community License |
| [Llama 3 shisa-v1-llama3-70b](https://huggingface.co/shisa-ai/shisa-v1-llama3-70b)<br>([70b](https://huggingface.co/shisa-ai/shisa-v1-llama3-70b)) | 2024 | Llama 3 (**70b**) | ultra-orca-boros-en-ja-v1 | Shisa.AI | Llama 3 Community License (?)[^12] |
| [AIgroup-CVM-utokyohospital/Llama-2-70b-chat-4bit-japanese](https://huggingface.co/AIgroup-CVM-utokyohospital/Llama-2-70b-chat-4bit-japanese) | 2023 | Llama 2 (**70b**) || 東京大学医学部附属病院 循環器内科 AIグループ | Llama 2 Community License |
| [doshisha-mil/llama-2-70b-chat-4bit-japanese-v1](https://huggingface.co/doshisha-mil/llama-2-70b-chat-4bit-japanese-v1) | 2023 | Llama 2 (**70b**) || 同志社大学 メディア情報学研究室 | ？ |
| [cyberagent/DeepSeek-R1-Distill-Qwen-32B-Japanese](https://huggingface.co/cyberagent/DeepSeek-R1-Distill-Qwen-32B-Japanese) | 2025 | DeepSeek-R1-Distill-Qwen (**32b**) || サイバーエージェント | MIT |
| [Flux-Japanese-Qwen2.5-32B-Instruct-V1.0](https://flux.jp/news/1093/)<br>([V1.0](https://huggingface.co/flux-inc/Flux-Japanese-Qwen2.5-32B-Instruct-V1.0)) | 2025 | Qwen2.5-32B-Instruct (**32b**) | Precise-tuning: 日本語の知識・推論・言語回路をピンポイント特定し、パラメータの5%のみに対して調整を実施。3つの専門モデルを作成後、ピンポイントマージで統合 | FLUX | Apache 2.0 |
| [karakuri-ai/karakuri-lm-32b-thinking-2501-exp](https://huggingface.co/karakuri-ai/karakuri-lm-32b-thinking-2501-exp) | 2025 | QwQ (**32b**) || カラクリ | Apache 2.0 |
| [shisa-ai/shisa-v2-qwen2.5-32b](https://huggingface.co/shisa-ai/shisa-v2-qwen2.5-32b) | 2025 | Qwen2.5 (**32b**) || Shisa.AI | Apache 2.0 |
| [AXCXEPT/EZO-Qwen2.5-32B-Instruct](https://huggingface.co/AXCXEPT/EZO-Qwen2.5-32B-Instruct)<br>[AXCXEPT/EZO-AutoCoTRAG-Qwen2.5-32B-Instruct](https://huggingface.co/AXCXEPT/EZO-AutoCoTRAG-Qwen2.5-32B-Instruct) | 2024 | Qwen2.5 (**32b**) || Axcxept | Apache 2.0 |
| [cyberagent/DeepSeek-R1-Distill-Qwen-14B-Japanese](https://huggingface.co/cyberagent/DeepSeek-R1-Distill-Qwen-14B-Japanese) | 2025 | DeepSeek-R1-Distill-Qwen (**14b**) || サイバーエージェント | MIT |
| [Shisa V2.1 14B](https://shisa.ai/posts/shisa-v2.1-ja-pr/)<br>([**14b**](https://huggingface.co/shisa-ai/shisa-v2.1-unphi4-14b)) | 2025 | Phi-4 (**14b**) | SFT/DPO/強化学習/モデルマージを組み合わせた学習 | Shisa.AI | MIT |
| [shisa-ai/shisa-v2-unphi4-14b](https://huggingface.co/shisa-ai/shisa-v2-unphi4-14b) | 2025 | Phi-4 (**14b**) || Shisa.AI | MIT |
| [EZO-Phi-4](https://huggingface.co/collections/AXCXEPT/ezo-phi-4)<br>([phi-4-open-R1-Distill-EZOv1](https://huggingface.co/AXCXEPT/phi-4-open-R1-Distill-EZOv1), [phi-4-deepseek-R1K-RL-EZO](https://huggingface.co/AXCXEPT/phi-4-deepseek-R1K-RL-EZO)) | 2025 | Phi-4 (**14b**) || Axcxept | MIT |
| [Qarasu](https://www.lightblue-tech.com/2024/01/15/20240115_news/)<br>([14B-chat-plus-unleashed](https://huggingface.co/lightblue/qarasu-14B-chat-plus-unleashed)) | 2024 | Qwen (**14b**) | ultra-orca-boros-en-ja-v1, OASST1, ShareGPT, 独自のデータセット | Lightblue | Tongyi Qianwen LICENSE (?)[^12] |
| [Sparticle/llama-2-13b-chat-japanese-lora](https://huggingface.co/Sparticle/llama-2-13b-chat-japanese-lora) | 2023 | Llama 2 (**13b**) || Sparticle | ？ |
| [izumi-lab/llama-13b-japanese-lora-v0-1ep](https://huggingface.co/izumi-lab/llama-13b-japanese-lora-v0-1ep) | 2023 | Llama (**13b**) || 東大 和泉研 |  ？ |
| [shisa-ai/shisa-v2-mistral-nemo-12b](https://huggingface.co/shisa-ai/shisa-v2-mistral-nemo-12b) | 2025 | Mistral NeMo (**12b**) || Shisa.AI | Apache 2.0 |
| [AXCXEPT/EZO-Common-9B-gemma-2-it](https://huggingface.co/AXCXEPT/EZO-Common-9B-gemma-2-it) | 2024 | Gemma 2 (**9b**) || Axcxept | Gemma Terms of Use |
| [AXCXEPT/EZO-Humanities-9B-gemma-2-it](https://huggingface.co/AXCXEPT/EZO-Humanities-9B-gemma-2-it) | 2024 |Gemma 2 (**9b**) || Axcxept | Gemma Terms of Use |
| [CAT-Thinking](https://huggingface.co/cyberagent/CAT-Thinking-8B)<br>([8B](https://huggingface.co/cyberagent/CAT-Thinking-8B)) | **2026** | Qwen3 (**8b**) | SFT (gpt-oss-120bで生成しCAT-Translate-7bで日本語化した数学・コーディングデータ) / GRPO | サイバーエージェント | Apache 2.0 |
| [Shisa V2.1 8B](https://shisa.ai/posts/shisa-v2.1-ja-pr/)<br>([**8b**](https://huggingface.co/shisa-ai/shisa-v2.1-qwen3-8b)) | 2025 | Qwen3 (**8b**) | SFT/DPO/強化学習/モデルマージを組み合わせた学習 | Shisa.AI | Apache 2.0 |
| [AXCXEPT/Qwen3-EZO-8B-beta](https://huggingface.co/AXCXEPT/Qwen3-EZO-8B-beta) | 2025 | Qwen3 (**8b**) | Deep-Think技術による高性能推論 | Axcxept | Apache 2.0 |
| [shisa-ai/shisa-v2-llama3.1-8b](https://huggingface.co/shisa-ai/shisa-v2-llama3.1-8b) | 2025 | Llama 3.1 (**8b**) || Shisa.AI | Llama 3.1 Community License |
| [AXCXEPT/Llama-3.1-8B-EZO-1.1-it](https://huggingface.co/AXCXEPT/Llama-3.1-8B-EZO-1.1-it) | 2024 |Llama 3.1 (**8b**) || Axcxept | Llama 3.1 Community License |
| [Llama 3 Suzume 8B](https://huggingface.co/lightblue/suzume-llama-3-8B-japanese)<br>([8B-japanese](https://huggingface.co/lightblue/suzume-llama-3-8B-japanese), [8B-japanese-gguf](https://huggingface.co/lightblue/suzume-llama-3-8B-japanese-gguf)) | 2024 | Llama 3 (**8b**) | megagonlabs/instruction_ja, ShareGPT,  独自のデータセット | Lightblue | Llama 3 Community License (?)[^12] |
| [Llama 3 shisa-v1-llama3-8b](https://huggingface.co/shisa-ai/shisa-v1-llama3-8b)<br>([8b](https://huggingface.co/shisa-ai/shisa-v1-llama3-8b)) | 2024 | Llama 3 (**8b**) | ultra-orca-boros-en-ja-v1 | Shisa.AI | Llama 3 Community License (?)[^12] |
| [AXCXEPT/Llama-3-EZO-8b-Common-it](https://huggingface.co/AXCXEPT/Llama-3-EZO-8b-Common-it) | 2024 |Llama 3 (**8b**) || Axcxept | Llama 3 Community License |
| [lightblue/DeepSeek-R1-Distill-Qwen-7B-Japanese](https://huggingface.co/lightblue/DeepSeek-R1-Distill-Qwen-7B-Japanese) | 2025 | DeepSeek-R1-Distill-Qwen (**7b**) || Lightblue | Apache 2.0 |
| [ABEJA-Qwen2.5-7b-Japanese-v0.1](https://tech-blog.abeja.asia/entry/geniac2-qwen25-7b-v0.1)<br>([v0.1](https://huggingface.co/abeja/ABEJA-Qwen2.5-7b-Japanese-v0.1)) | 2025 | Qwen 2.5 (**7b**) || ABEJA | Apache 2.0 |
| [shisa-ai/shisa-v2-qwen2.5-7b](https://huggingface.co/shisa-ai/shisa-v2-qwen2.5-7b) | 2025 | Qwen 2.5 (**7b**) || Shisa.AI | Apache 2.0 |
| [Karasu DPO](https://note.com/lightblue_tech/n/n6967ff462f4a)<br>([7B](https://huggingface.co/lightblue/Karasu-DPO-7B)) | 2025 | Qwen 2.5 (**7b**) || Lightblue | Apache 2.0 |
| [ganchengguang/Yoko-7B-Japanese-v1](https://huggingface.co/ganchengguang/Yoko-7B-Japanese-v1) | 2023 | Llama 2 (**7b**) || 横浜国大 森研 |  ？  |
| [Sparticle/llama-2-7b-chat-japanese-lora](https://huggingface.co/Sparticle/llama-2-7b-chat-japanese-lora) | 2023 | Llama 2 (**7b**) || Sparticle |  ？  |
| [izumi-lab/llama-7b-japanese-lora-v0-5ep](https://huggingface.co/izumi-lab/llama-7b-japanese-lora-v0-5ep) | 2023 | Llama (**7b**) || 東大 和泉研 |  ？  |
| [lightblue/jod](https://huggingface.co/lightblue/jod) | 2023 | Mistral-7B-SlimOrca (**7b**) || Lightblue | Apache 2.0 |
| [NTQAI/chatntq-7b-jpntuned](https://huggingface.co/NTQAI/chatntq-7b-jpntuned) | 2023 | RWKV-4 World (**7b**) || NTQ Solution（現 NTQ） |  ？  |
| [Qwen3.5-FT-Japanese-CoT-4B](https://huggingface.co/Aname-Tommy/Qwen3.5-FT-Japanese-CoT-4B) | **2026** | Qwen3.5 (**4b**) | 不明 | 個人 (Aname-Tommy) | MIT |
| [Borea](https://prtimes.jp/main/html/rd/p/000000008.000129878.html)<br>([Jp](https://huggingface.co/AXCXEPT/Borea-Phi-3.5-mini-Instruct-Jp), [Common](https://huggingface.co/AXCXEPT/Borea-Phi-3.5-mini-Instruct-Common), [Coding](https://huggingface.co/AXCXEPT/Borea-Phi-3.5-mini-Instruct-Coding)) | 2024 | Phi-3.5 (**3.8b**) | | Axcxept | MIT |
| [Shisa V2.1 3B](https://shisa.ai/posts/shisa-v2.1-ja-pr/)<br>([**3b**](https://huggingface.co/shisa-ai/shisa-v2.1-llama3.2-3b)) | 2025 | Llama 3.2 (**3b**) | SFT/DPO/強化学習/モデルマージを組み合わせた学習 | Shisa.AI | Llama 3.2 Community License |
| [AXCXEPT/EZO-Llama-3.2-3B-Instruct-dpoE](https://huggingface.co/AXCXEPT/EZO-Llama-3.2-3B-Instruct-dpoE) | 2024 | Llama 3.2 (**3b**) || Axcxept | Llama 3.2 Community License |
| [日本語版 Gemma 2 2B](https://developers-jp.googleblog.com/2024/10/gemma-2-for-japan.html)<br>([2b-jpn-it](https://huggingface.co/google/gemma-2-2b-jpn-it)) | 2024 | Gemma 2 (**2b**) || Google | Gemma Terms of Use |
| [AXCXEPT/EZO-gemma-2-2b-jpn-it](https://huggingface.co/AXCXEPT/EZO-gemma-2-2b-jpn-it) | 2024 | Gemma 2 (**2b**) || Axcxept | Gemma Terms of Use |
| [AXCXEPT/EZO-Common-T2-2B-gemma-2-it](https://huggingface.co/AXCXEPT/EZO-Common-T2-2B-gemma-2-it) | 2024 | Gemma 2 (**2b**) || Axcxept | Gemma Terms of Use |
| [Shisa V2.1 1.2B](https://shisa.ai/posts/shisa-v2.1-ja-pr/)<br>([**1.2b**](https://huggingface.co/shisa-ai/shisa-v2.1-lfm2-1.2b)) | 2025 | LFM2 (**1.2b**) | SFT/DPO/強化学習/モデルマージを組み合わせた学習 | Shisa.AI | LFM Open License v1.0 |
| [LFM2.5-1.2B-JP](https://www.liquid.ai/blog/introducing-lfm2-5-the-next-generation-of-on-device-ai)<br>([1.2B-JP](https://huggingface.co/LiquidAI/LFM2.5-1.2B-JP), [1.2B-JP-202606](https://huggingface.co/LiquidAI/LFM2.5-1.2B-JP-202606)) | **2026** | LFM2.5 (**1.2b**) | 不明 | Liquid AI | LFM Open License v1.0 |
| [Qwen3.5-FT-Japanese-CoT-0.8B](https://huggingface.co/Aname-Tommy/Qwen3.5-FT-Japanese-CoT-0.8B) | **2026** | Qwen3.5 (**0.8b**) | 不明 | 個人 (Aname-Tommy) | MIT |

<a id="generative-instruction-only-domain-specific"></a>
#### ドメイン特化型

|    | 公開年 | ドメイン | ベースのLLM  |  開発元  | ライセンス |
|:---|:---:|:---:|:---:|:---:|:---:|
| [JMedLoRA](https://arxiv.org/pdf/2310.10083.pdf)<br>([llama2-jmedlora-30000](https://huggingface.co/AIgroup-CVM-utokyohospital/llama2-jmedlora-30000)) | 2023 | 医療 | Llama 2 (**70b**) | 東京大学医学部附属病院 循環器内科 AIグループ | CC BY-NC 4.0 |
| [pfnet/Qwen3-1.7B-pfn-qfin](https://huggingface.co/pfnet/Qwen3-1.7B-pfn-qfin) | 2025 | 金融 | Qwen3 (**1.72b**) | Preferred Networks | PLaMo Community License |
| [pfnet/Qwen2.5-1.5B-pfn-qfin](https://huggingface.co/pfnet/Qwen2.5-1.5B-pfn-qfin) | 2025 | 金融 | Qwen2.5 (**1.54b**) | Preferred Networks | PLaMo Community License |

<a id="merged-models"></a>
### 複数のLLMをマージして作成されたモデル

|    | 公開年 |  マージ元のLLM（太字は日本語LLM）  | 開発元  | ライセンス |
|:---|:---:|:---:|:---:|:---:|
| [EQUES/MedLLama3-JP-v2](https://huggingface.co/EQUES/MedLLama3-JP-v2) | 2024 | **Llama 3 Swallow 8B (Instruct)**, OpenBioLLM-8B, MMed-Llama 3 8B, **Llama 3 ELYZA JP 8B** | EQUES | Llama 3 Community License |
| [EvoLLM-JP-A](https://sakana.ai/evolutionary-model-merge-jp/)<br>([v1-7B](https://huggingface.co/SakanaAI/EvoLLM-JP-A-v1-7B)) | 2024 | **Shisa Gamma 7B (v1)**, Arithmo2 Mistral 7B, Abel 7B 002 | Sakana AI | Apache 2.0 |
| [EvoLLM-JP](https://sakana.ai/evolutionary-model-merge-jp/)<br>([v1-7B](https://huggingface.co/SakanaAI/EvoLLM-JP-v1-7B), [v1-10B](https://huggingface.co/SakanaAI/EvoLLM-JP-v1-10B)) | 2024 | **Shisa Gamma 7B (v1)**, WizardMath-7B-V1.1, Abel 7B 002 | Sakana AI | MICROSOFT RESEARCH LICENSE |
| [EQUES/TinyQwens-Merge-1.5B](https://huggingface.co/EQUES/TinyQwens-Merge-1.5B) | 2025 | **SakanaAI/TinySwallow-1.5B-Instruct**, **EQUES/TinySwallow-Stratos-1.5B**, deepseek-ai/DeepSeek-R1-Distill-Qwen-1.5B, Qwen/Qwen2.5-1.5B-Instruct | EQUES Inc. | Apache 2.0 |

<a id="translation-models"></a>
### 翻訳に特化したモデル

翻訳タスクに特化して学習されたモデルです。特定のタスクに特化したモデルは原則として掲載していませんが、翻訳モデルは例外としてここにまとめています。

|    | 公開年 | ベースのLLM | 対応言語 | 学習内容 | 開発元 | ライセンス |
|:---|:---:|:---:|:---:|:---:|:---:|:---:|
| [PLaMo 3 Translate 31B](https://www.preferred.jp/ja/blog/tech/plamo-3-translate-weight-release)<br>([**31b**](https://huggingface.co/pfnet/plamo-3-translate-31b)) | **2026** | PLaMo 3 NICT (**31b**) | 53言語 | SFT: 対訳データで2段階に学習（Phase1 約33.9B トークン、Phase2 約3.4B トークン）<br>DPO | Preferred Networks | PLaMo community license |
| [Honyaku-13b](https://huggingface.co/aixsatoshi/Honyaku-13b) | 2024 | Swallow (**13b**) | 英日中心（他言語は一部対応） | Swallow-13b を 4K コンテキストで翻訳向けにファインチューニング | 個人 (aixsatoshi) | Llama 2 Community License |
| [C3TR-Adapter](https://huggingface.co/webbigdata/C3TR-Adapter) | 2024 | Gemma 2 (**9b**) | 日英 | QLoRA による翻訳向けの学習（アダプタとして公開） | webbigdata | Apache 2.0[^35] |
| [PLaMo翻訳](https://www.preferred.jp/ja/blog/tech/plamo-translate-blog)<br>([plamo-2-translate](https://huggingface.co/pfnet/plamo-2-translate), [plamo-2-translate-base](https://huggingface.co/pfnet/plamo-2-translate-base), [plamo-2-translate-eval](https://huggingface.co/pfnet/plamo-2-translate-eval)) | 2025 | PLaMo 2 (**8b**) | 日英 | 英語・日本語を高い比率で含む独自データセットで翻訳向けに追加学習<br>（-base は翻訳向けのベースモデル、-eval は訳文をペアワイズで評価するモデル） | Preferred Networks | PLaMo community license |
| [PLaMo 3 Translate 8B](https://www.preferred.jp/ja/blog/tech/plamo-3-translate-weight-release)<br>([**8b**](https://huggingface.co/pfnet/plamo-3-translate-8b)) | **2026** | PLaMo 3 NICT (**8b**) | 53言語 | SFT: 対訳データで2段階に学習（Phase1 約33.9B トークン、Phase2 約3.4B トークン）<br>蒸留: 31B モデルを教師として実施<br>DPO | Preferred Networks | PLaMo community license |
| [CAT-Translate-7b](https://huggingface.co/cyberagent/CAT-Translate-7b) | **2026** | サイバーエージェントの社内モデル (**7b**) | 日英 | SFT: LLM（gpt-oss など）で合成したデータで多段階に学習<br>強化学習: Multi-Objective GRPO | サイバーエージェント | MIT |
| [Honyaku-Multi-Translator-Swallow-ms7b](https://huggingface.co/aixsatoshi/Honyaku-Multi-Translator-Swallow-ms7b)<br>([Honyaku-7b-v2](https://huggingface.co/aixsatoshi/Honyaku-7b-v2)) | 2024 | Swallow-MS (**7b**) | 英日・日英中心（他言語は一部対応） | Swallow-MS-7b を 8K コンテキストで翻訳向けにファインチューニング | 個人 (aixsatoshi) | Apache 2.0 |
| [ALMA-7B-Ja](https://huggingface.co/webbigdata/ALMA-7B-Ja)<br>([ALMA-7B-Ja-V2](https://huggingface.co/webbigdata/ALMA-7B-Ja-V2)) | 2023 | Llama 2 (**7b**) | 日英（独英・中英・アイスランド英・チェコ英にも対応） | ALMA の学習手法を日英翻訳に適用 | webbigdata | Llama 2 Community License |
| [CAT-Translate-3.3b](https://huggingface.co/cyberagent/CAT-Translate-3.3b)<br>([3.3b-beta](https://huggingface.co/cyberagent/CAT-Translate-3.3b-beta)) | **2026** | Sarashina2.2 (**3.3b**) | 日英 | SFT: 単言語データから LLM で合成した対訳コーパスで2段階に学習<br>強化学習: Multi-Objective GRPO<br>（LoRA を使用） | サイバーエージェント | MIT |
| [Rikai-Japanese-English-Translation-3.3B-alpha](https://huggingface.co/rikai-translate/Rikai-Japanese-English-Translation-3.3B-alpha) | **2026** | CAT-Translate (**3.3b**) | 日英 | SFT: より大きなモデルの訳文を使用<br>選好学習: CPO | 個人 ([Ryan Farrar](https://rikaillm.com)) | MIT |
| [PLaMo 3 Translate 2B](https://www.preferred.jp/ja/blog/tech/plamo-3-translate-weight-release)<br>([**2b**](https://huggingface.co/pfnet/plamo-3-translate-2b)) | **2026** | PLaMo 3 NICT (**2b**) | 53言語 | SFT: 対訳データで2段階に学習（Phase1 約33.9B トークン、Phase2 約3.4B トークン）<br>蒸留: 31B モデルを教師として実施<br>DPO | Preferred Networks | PLaMo community license |
| [gemma-2-2b-jpn-it-translate](https://huggingface.co/webbigdata/gemma-2-2b-jpn-it-translate) | 2024 | 日本語版 Gemma 2 (**2b**) | 日英 | 文単位の日英・英日翻訳でファインチューニング | webbigdata | Gemma Terms of Use |
| [CAT-Translate-1.4b](https://huggingface.co/cyberagent/CAT-Translate-1.4b) | **2026** | Sarashina2.2 (**1.4b**) | 日英 | SFT: 単言語データから LLM で合成した対訳コーパスで2段階に学習<br>強化学習: Multi-Objective GRPO<br>（LoRA を使用） | サイバーエージェント | MIT |
| [Rikai-Japanese-English-Translation-1.4B](https://huggingface.co/rikai-translate/Rikai-Japanese-English-Translation-1.4B) | **2026** | CAT-Translate (**1.4b**) | 日英 | SFT: より大きなモデルの訳文を使用<br>選好学習: CPO | 個人 ([Ryan Farrar](https://rikaillm.com)) | MIT |
| [PLaMo 3 Translate 0.8B](https://www.preferred.jp/ja/blog/tech/plamo-3-translate-weight-release)<br>([**0.8b**](https://huggingface.co/pfnet/plamo-3-translate-0.8b)) | **2026** | PLaMo 3 NICT (**0.8b**) | 53言語 | SFT: 対訳データで2段階に学習（Phase1 約33.9B トークン、Phase2 約3.4B トークン）<br>蒸留: 31B モデルを教師として実施<br>DPO | Preferred Networks | PLaMo community license |
| [CAT-Translate-0.8b](https://huggingface.co/cyberagent/CAT-Translate-0.8b) | 2025 | Sarashina2.2 (**0.8b**) | 日英 | SFT: 単言語データから LLM で合成した対訳コーパスで2段階に学習<br>強化学習: Multi-Objective GRPO<br>（LoRA を使用） | サイバーエージェント | MIT |
| [Rikai-Japanese-English-Translation-0.8B](https://huggingface.co/rikai-translate/Rikai-Japanese-English-Translation-0.8B) | **2026** | CAT-Translate (**0.8b**) | 日英 | SFT: より大きなモデルの訳文を使用<br>選好学習: CPO | 個人 ([Ryan Farrar](https://rikaillm.com)) | MIT |
| [LFM2-350M-ENJP-MT](https://huggingface.co/LiquidAI/LFM2-350M-ENJP-MT) | 2025 | LFM2 (**350m**) | 日英 | 日英双方向の翻訳向けにファインチューニング（学習データは不明） | Liquid AI | LFM Open License v1.0 |

<a id="autoencoding"></a>
## 入力テキストの処理に主に使うモデル

<a id="autoencoding-general"></a>
### 汎用

|    | 公開年 |  アーキテクチャ  |  入力で扱えるトークン数  |  学習テキスト  |  開発元  | ライセンス | HuggingFace ですぐ使える？ [^4]  |
|:---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| [ModernBERT-Ja](https://huggingface.co/sbintuitions/modernbert-ja-310m) | 2025 | ModernBERT | **8,192** | 日本語・英語データ | SB Intuitions | MIT | ◯ ([30m](https://huggingface.co/sbintuitions/modernbert-ja-30m), [70m](https://huggingface.co/sbintuitions/modernbert-ja-70m), [130m](https://huggingface.co/sbintuitions/modernbert-ja-130m), [310m](https://huggingface.co/sbintuitions/modernbert-ja-310m)) |
| [llm-jp-modernbert](https://llmc.nii.ac.jp/topics/post-765/) | 2025 | ModernBERT | **8,192** | llm-jp-corpus-v4 の日本語サブセット（約**0.69T**トークン）| 大規模言語モデル研究開発センター | Apache 2.0 | [◯](https://huggingface.co/llm-jp/llm-jp-modernbert-base) |
|  [京大BERT](https://nlp.ist.i.kyoto-u.ac.jp/?ku_bert_japanese)  | 2020 |  BERT (base, large)  | 512 |  日本語 Wikipedia (約1,800万文)  |  京大 言語メディア研究室  | Apache 2.0 | △ |
|  [東北大BERT](https://github.com/cl-tohoku/bert-japanese)  | 2023 |  BERT (base, large)  | 512 |  base (v1):<br>日本語 Wikipedia 約1,700万文 (2.6GB)<br>base (v2) & large:<br>日本語 Wikipedia 約3,000万文 (4.0GB)<br>base (v3) & large (v2):<br>日本語 Wikipedia 約3,400万文 (4.9GB)<br>+ 日本語 CC-100 約3億9,200万文 (74.3GB)   |  東北大<br>自然言語処理研究グループ | base (v1, v2) & large: CC BY-SA 3.0<br>base (v3) & large (v2): Apache 2.0 |◯ ([base (v1)](https://huggingface.co/tohoku-nlp/bert-base-japanese-whole-word-masking), [base (v1, 文字レベル)](https://huggingface.co/tohoku-nlp/bert-base-japanese-char-whole-word-masking), [base (v2)](https://huggingface.co/tohoku-nlp/bert-base-japanese-v2), [base (v2, 文字レベル)](https://huggingface.co/tohoku-nlp/bert-base-japanese-char-v2), [large](https://huggingface.co/tohoku-nlp/bert-large-japanese), [large (文字レベル)](https://huggingface.co/tohoku-nlp/bert-large-japanese-char), [base (v3)](https://huggingface.co/tohoku-nlp/bert-base-japanese-v3), [base (v3, 文字レベル)](https://huggingface.co/tohoku-nlp/bert-base-japanese-char-v3), [large (v2)](https://huggingface.co/tohoku-nlp/bert-large-japanese-v2), [large (v2, 文字レベル)](https://huggingface.co/tohoku-nlp/bert-large-japanese-char-v2)) |
| [TohokuNLP BERT-alpha 500M](https://huggingface.co/tohoku-nlp/tohokunlp-bert-500m-sq8192-alpha)  | 2024 | Llama ベースのエンコーダ[^23] | **4,096**<br>または<br>**8,192** | [llm-jp-corpus-v3](https://gitlab.llm-jp.nii.ac.jp/datasets/llm-jp-corpus-v3) の日本語サブセット | 東北大<br>自然言語処理研究グループ | Apache 2.0 | ◯ ([sq4096-alpha](https://huggingface.co/tohoku-nlp/tohokunlp-bert-500m-sq4096-alpha), [sq8192-alpha](https://huggingface.co/tohoku-nlp/tohokunlp-bert-500m-sq8192-alpha)) |
| [ByBERT-JP](https://huggingface.co/collections/tohoku-nlp/bybert-jp) | 2025 | Llama ベースのエンコーダ[^23] | 100m, 200m, 400m: 3,072<br>v2-100m: **4,096** | [llm-jp-corpus-v3](https://gitlab.llm-jp.nii.ac.jp/datasets/llm-jp-corpus-v3) のサブセット<br>100m: 623B トークン<br>200m: 637B トークン<br>400m: 1.23T トークン<br>v2-100m: 2.76T トークン | 東北大<br>自然言語処理研究グループ | Apache 2.0 | ◯ ([100m](https://huggingface.co/tohoku-nlp/bybert-jp-100m), [200m](https://huggingface.co/tohoku-nlp/bybert-jp-200m), [400m](https://huggingface.co/tohoku-nlp/bybert-jp-400m), [v2-100m](https://huggingface.co/tohoku-nlp/bybert-jp-v2-100m)) |
| [NICT BERT](https://alaginrc.nict.go.jp/nict-bert/index.html)   | 2020 |  BERT (base)  | 512 |  日本語 Wikipedia  |  NICT  | CC BY 4.0 | △ |
| [Laboro BERT](https://github.com/laboroai/Laboro-BERT-Japanese) | 2020 | BERT (base, large) | 512 | 日本語 Web コーパス <br> (ニュースサイトやブログなど<br>計4,307のWebサイト、2,605,280ページ (12GB)) | Laboro.AI | CC BY-NC 4.0 | ✕ |
| [colorfulscoop BERT](https://huggingface.co/colorfulscoop/bert-base-ja) | 2021 | BERT (base) | 512 | 日本語 Wikipedia | Colorful Scoop | CC BY-SA 3.0 | [◯](https://huggingface.co/colorfulscoop/bert-base-ja) |
| [東大BERT](https://sites.google.com/socsim.org/izumi-lab/tools/language-model) | 2021 | BERT (small) | 512 | 日本語 Wikipedia (約2,000万文 (2.9GB)) | 東大 和泉研 | CC BY-SA 4.0 | [◯](https://huggingface.co/izumi-lab/bert-small-japanese) |
| [chiTra (Sudachi Transformers)](https://www.worksap.co.jp/news/2022/0225/) | 2022 | BERT (base) | 512 | 国語研日本語ウェブコーパス (NWJC) (148GB) | NINJAL, ワークス徳島人工知能NLP研 | Apache 2.0 | △ |
| [ACCMS BERT](https://huggingface.co/ku-accms/bert-base-japanese-ssuw) | 2023 | BERT (base) | 512 | 日本語 Wikipedia (3.3GB) | 京大 ACCMS | CC BY-SA 4.0 | [◯](https://huggingface.co/ku-accms/bert-base-japanese-ssuw) |
| [日立BERT](https://aclanthology.org/2023.acl-srw.5.pdf) | 2023 | BERT (base) | 512 | 日本語 Wikipedia <br>+ Japanese CC-100 | 日立製作所 | CC BY-NC-SA 4.0 | [◯](https://huggingface.co/hitachi-nlp/bert-base-japanese_jumanpp-bpe) [^6] |
| [RetrievaBERT](https://note.com/retrieva/n/n715bea2c2cd1) | 2024 | BERT [^5] | **2,048** | Japanese CommonCrawl, RefinedWeb, Chinese Wikipedia, Korean Wikipedia, The Stack | レトリバ | Apache 2.0 | [◯](https://huggingface.co/retrieva-jp/bert-1.3b) |
| [Bandai Namco DistilBERT](https://github.com/BandaiNamcoResearchInc/DistilBERT-base-jp/blob/main/docs/GUIDE.md) | 2020 | DistilBERT | 512 | - （東北大BERT(base) を親モデルとして知識蒸留） | Bandai Namco Research | MIT | [◯](https://huggingface.co/BNKEN/distilbert-base-japanese) |
| [Laboro DistilBERT](https://github.com/laboroai/Laboro-DistilBERT-Japanese) | 2020 | DistilBERT | 512 | - （Laboro BERT(base) を親モデルとして知識蒸留）| Laboro.AI | CC BY-NC 4.0 | [◯](https://huggingface.co/laboro-ai/distilbert-base-japanese) |
| [LINE DistilBERT](https://engineering.linecorp.com/ja/blog/line-distilbert-high-performance-fast-lightweight-japanese-language-model) | 2023 | DistilBERT | 512 | - （LINE社内のBERTを親モデルとして知識蒸留）| LINE（現 LINEヤフー） | Apache 2.0 | [◯](https://huggingface.co/line-corporation/line-distilbert-base-japanese) |
| [rinna RoBERTa](https://huggingface.co/rinna/japanese-roberta-base) | 2021 | RoBERTa (base) | 512 |  日本語 Wikipedia <br>+ Japanese CC-100 | rinna | MIT | [◯](https://huggingface.co/rinna/japanese-roberta-base) |
| [早大RoBERTa](https://huggingface.co/nlp-waseda/roberta-base-japanese-with-auto-jumanpp) | 2022 | RoBERTa (base, large) | 512 | 日本語 Wikipedia <br>+ Japanese CC-100 | 早大 河原研 | CC BY-SA 4.0 | ◯ ([base](https://huggingface.co/nlp-waseda/roberta-base-japanese-with-auto-jumanpp), [large](https://huggingface.co/nlp-waseda/roberta-large-japanese-with-auto-jumanpp), [large (seq512)](https://huggingface.co/nlp-waseda/roberta-large-japanese-seq512-with-auto-jumanpp)) [^7] |
| [インフォマティクスRoBERTa](https://www.informatix.co.jp/pr-roberta/) | 2022 | RoBERTa (base) | 512 | 日本語 Wikipedia<br> + Web 上の記事 (計25GB) | インフォマティクス | Apache 2.0 | △ |
| [京大RoBERTa](https://huggingface.co/ku-nlp/roberta-base-japanese-char-wwm) | 2022 | RoBERTa (base, large) | 512 | 日本語 Wikipedia <br>+ Japanese CC-100 | 京大 言語メディア研究室 | CC BY-SA 4.0 | ◯ ([base (文字レベル)](https://huggingface.co/ku-nlp/roberta-base-japanese-char-wwm), [large (文字レベル)](https://huggingface.co/ku-nlp/roberta-large-japanese-char-wwm)) |
| [横浜国大RoBERTa](https://huggingface.co/ganchengguang/RoBERTa-base-janpanese) | 2022 | RoBERTa (base) | 512 | 日本語 Wikipedia (3.45GB) | 横浜国大 森研 | Apache 2.0 | [◯](https://huggingface.co/ganchengguang/RoBERTa-base-janpanese) |
| [Megagon Labs RoBERTa](https://huggingface.co/megagonlabs/roberta-long-japanese) | 2022 | RoBERTa (base) [^8] | **1,282** | Japanese mC4 (約2億文) | Megagon Labs <br> (リクルート) | MIT | [◯](https://huggingface.co/megagonlabs/roberta-long-japanese)  |
| [ACCMS RoBERTa](https://huggingface.co/ku-accms/roberta-base-japanese-ssuw) | 2023 | RoBERTa (base) | 512 | 日本語 Wikipedia (3.3GB) + Japanese CC-100 (70GB) | 京大 ACCMS | CC BY-SA 4.0 | [◯](https://huggingface.co/ku-accms/roberta-base-japanese-ssuw) |
| [シナモンELECTRA](https://cinnamon.ai/ideas/20200619_research_001/) | 2020 | ELECTRA (small) | 512 | 日本語 Wikipedia | シナモン | Apache 2.0 | [◯](https://huggingface.co/cinmodel/electra-small-japanese-discriminator)  |
| [Megagon Labs ELECTRA](https://www.recruit.co.jp/newsroom/pressrelease/2021/0826_9293.html) | 2021 | ELECTRA (base) | 512 | Japanese mC4 (約2億文) | Megagon Labs <br> (リクルート) | MIT | [◯](https://huggingface.co/megagonlabs/electra-base-japanese-discriminator)  |
| [東大ELECTRA](https://sites.google.com/socsim.org/izumi-lab/tools/language-model) | 2021 | ELECTRA (small, base) | 512 | 日本語 Wikipedia (約2,000万文 (2.9GB)) | 東大 和泉研 | CC BY-SA 4.0 | ◯ ([small](https://huggingface.co/izumi-lab/electra-small-japanese-discriminator), [base](https://huggingface.co/izumi-lab/electra-base-japanese-discriminator))  |
| [日本語RoFormer](https://huggingface.co/ganchengguang/Roformer-base-japanese) | 2022 | RoFormer (base) | 512 | 日本語 Wikipedia (3.45GB) | 横浜国大 森研 | Apache 2.0 | [◯](https://huggingface.co/ganchengguang/Roformer-base-japanese) |
| [日本語LUKE](https://www.ousia.jp/news/luke-japanese) | 2022 | LUKE (base, large) | 512 | 日本語 Wikipedia | Studio Ousia | Apache 2.0 | ◯ ([base](https://huggingface.co/studio-ousia/luke-japanese-base-lite), [large](https://huggingface.co/studio-ousia/luke-japanese-large-lite)) |
| [京大DeBERTaV2](https://huggingface.co/ku-nlp/deberta-v2-base-japanese) | 2023 | DeBERTaV2 (tiny, base, large) | 512 | 日本語 Wikipedia <br> + Japanese CC-100 <br> + Japanese OSCAR<br>（計171GB） | 京大 言語メディア研究室 | CC BY-SA 4.0 | ◯ ([tiny](https://huggingface.co/ku-nlp/deberta-v2-tiny-japanese), [tiny (文字レベル)](https://huggingface.co/ku-nlp/deberta-v2-tiny-japanese-char-wwm), [base](https://huggingface.co/ku-nlp/deberta-v2-base-japanese), [large](https://huggingface.co/ku-nlp/deberta-v2-large-japanese)) |
| [京大DeBERTaV3](https://huggingface.co/ku-nlp/deberta-v3-base-japanese) | 2024 | DeBERTaV3 (base) | 512 | [llm-jp-corpus](https://github.com/llm-jp/llm-jp-corpus) | 京大 言語メディア研究室 | Apache 2.0 | [◯](https://huggingface.co/ku-nlp/deberta-v3-base-japanese) |
| [東大DeBERTaV2](https://sites.google.com/socsim.org/izumi-lab/tools/language-model) | 2023 | DeBERTaV2 (small, base) | 512 | 日本語 Wikipedia, 日本語 Wikinews, Japanese CC-100, Japanese mC4, Japanese OSCAR | 東大 和泉研 | CC BY-SA 4.0 | ◯ ([small](https://huggingface.co/izumi-lab/deberta-v2-small-japanese), [base](https://huggingface.co/izumi-lab/deberta-v2-base-japanese)) |
| [GLOBIS DeBERTaV3](https://qiita.com/akeyhero/items/d7c215ceac37b7d3290a) | 2023 | DeBERTaV3 (xsmall, base, large) | 512 | Wikipedia, WikiBooks, 青空文庫, Japanese CC-100, Japanese mC4, Japanese OSCAR | グロービス | CC BY-SA 4.0 | ◯ ([xsmall](https://huggingface.co/globis-university/deberta-v3-japanese-xsmall), [base](https://huggingface.co/globis-university/deberta-v3-japanese-base), [large](https://huggingface.co/globis-university/deberta-v3-japanese-large)) |
| [日本語BigBird](https://huggingface.co/nlp-waseda/bigbird-base-japanese) | 2023 | BigBird (base) | **4,096** | 日本語 Wikipedia <br> + Japanese CC-100 <br> + Japanese OSCAR | 早大 河原研 | CC BY-SA 4.0 | [◯](https://huggingface.co/nlp-waseda/bigbird-base-japanese) |
| [日本語LayoutLM](https://www.anlp.jp/proceedings/annual_meeting/2023/pdf_dir/Q2-7.pdf) | 2024 | LayoutLM (base) | 512 | 東北大BERT (base, v2) で重みを初期化した上で、日本語 Wikipedia の文章とレイアウトで事前学習 | 日本総合研究所 | CC BY-SA 3.0 | [◯](https://huggingface.co/jri-advtechlab/layoutlm-wikipedia-ja) |
| [layoutlmv3-japanese-preview](https://huggingface.co/llm-jp/layoutlmv3-japanese-preview) | **2026** | LayoutLMv3 (base) | 512 | 早大RoBERTa (base) で重みを初期化した上で、NDL WARP の日本語Webページ（約2,000万件）と文書画像（PubLayNet, DocLayNet）で事前学習 | 大規模言語モデル研究開発センター | Apache 2.0 | [◯](https://huggingface.co/llm-jp/layoutlmv3-japanese-preview) |
| [layoutlmv3-japanese](https://huggingface.co/llm-jp/layoutlmv3-japanese) | **2026** | LayoutLMv3 (base) | 512 | XLM-RoBERTa (base) で重みを初期化した上で、NDL WARP の日本語PDF（約2,000万ページ）と英語PDF（約90万ページ、pdfa-eng-wds）で事前学習 | 大規模言語モデル研究開発センター | Apache 2.0 | [◯](https://huggingface.co/llm-jp/layoutlmv3-japanese) |

<a id="autoencoding-domain-specific"></a>
### ドメイン特化型

|    | 公開年 |  ドメイン  |  アーキテクチャ  |  学習テキスト  |  開発元  | ライセンス | HuggingFace ですぐ使える？  |
|:---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| [日本語ブログELECTRA](https://www.anlp.jp/proceedings/annual_meeting/2022/pdf_dir/E2-5.pdf) | 2022 | 口語 | ELECTRA (small) | 日本語ブログコーパス（3億5,400万文） | 北見工大 桝井・プタシンスキ研 | CC BY-SA 4.0 | [◯](https://huggingface.co/ptaszynski/yacis-electra-small-japanese)  |
| [日本語話し言葉BERT](https://retrieva-tech.hatenablog.com/entry/2021/04/01/114943) | 2021 | 話し言葉 | BERT (base) | 東北大BERTに対して日本語話し言葉コーパス（CSJ）を用いて追加学習<br>（DAPTモデルでは国会議事録データも使用） | レトリバ | Apache 2.0 | [◯](https://huggingface.co/retrieva-jp/japanese-spoken-language-bert) |
| [AcademicRoBERTa](https://github.com/EhimeNLP/AcademicRoBERTa) | 2023 | 学術 | RoBERTa (base) | CiNii の日本語論文 (約628万文) | 愛媛大 人工知能研究室 | Apache 2.0 | [◯](https://huggingface.co/EhimeNLP/AcademicRoBERTa) |
| [local-politics-BERT](http://local-politics.jp/%e5%85%ac%e9%96%8b%e7%89%a9/local-politics-bert/) | 2024 | 政治 | BERT (base) | Wikipedia, 国会会議録, 地方議会会議録 | 地方議会会議録コーパスプロジェクト | CC BY-SA 4.0 | ◯ ([SC-min](https://huggingface.co/local-politics-jp/bert-base-japanese-minutes-scratch), [SC-minwiki](https://huggingface.co/local-politics-jp/bert-base-japanese-minutes-wikipedia-scratch), [SC-2M-wiki](https://huggingface.co/local-politics-jp/bert-base-japanese-wikipedia-scratch-2m), [SC-2M-min](https://huggingface.co/local-politics-jp/bert-base-japanese-minutes-scratch-2m), [SC-2M-minwiki](https://huggingface.co/local-politics-jp/bert-base-japanese-minutes-wikipedia-scratch-2m), [FP-min](https://huggingface.co/local-politics-jp/bert-base-japanese-minutes-further), [FP-minwiki](https://huggingface.co/local-politics-jp/bert-base-japanese-minutes-wikipedia-further)) [^18] |
| [UBKE-LUKE](https://tech.uzabase.com/entry/2024/12/24/173942) | 2024 | 経済 | LUKE (base) | 日本語 Wikipedia, 有価証券報告書, 経済ニュース記事 | ユーザベース | CC BY-NC | [◯](https://huggingface.co/uzabase/UBKE-LUKE) |
| [日本語金融BERT](https://sites.google.com/socsim.org/izumi-lab/tools/language-model) | 2022 | 金融 | BERT (small, base) [^9] | 日本語 Wikipedia<br> + 日本語金融コーパス (約2,700万文 (5.2GB)) | 東大 和泉研 | CC BY-SA 4.0 |◯ ([small](https://huggingface.co/izumi-lab/bert-small-japanese-fin), [base](https://huggingface.co/izumi-lab/bert-base-japanese-fin-additional)) |
| [日本語金融ELECTRA](https://sites.google.com/socsim.org/izumi-lab/tools/language-model) | 2021 | 金融 | ELECTRA (small) | 日本語 Wikipedia (約2,000万文 (2.9GB)) <br> + 日本語金融コーパス (約2,700万文 (5.2GB)) | 東大 和泉研 | CC BY-SA 4.0 |  [◯](https://huggingface.co/izumi-lab/electra-small-japanese-fin-discriminator)  |
| [日本語ニュースBERT](https://qiita.com/mkt3/items/3c1278339ff1bcc0187f) | 2019 | ビジネス | BERT (base) | 日本語ビジネスニュース記事(300万記事) | ストックマーク | CC BY 4.0 | △ |
| [日本語ニュースXLNet](https://qiita.com/mkt3/items/4d0ae36f3f212aee8002) | 2019 |  ビジネス  | XLNet (base) | 日本語ビジネスニュース記事(300万記事) | ストックマーク | ？ | ※ 非公式の HuggingFace 向けに変換されたモデルが[公開されている](https://huggingface.co/hajime9652/xlnet-japanese) |
| [日本語ニュースALBERT](https://qiita.com/mkt3/items/b41dcf0185e5873f5f75) | 2020 | ビジネス  | ALBERT (base) | 日本語ビジネスニュース記事(300万記事) | ストックマーク | ？ | △ |
| [みんぱくBERT](https://proceedings-of-deim.github.io/DEIM2022/papers/F43-4.pdf) | 2023 | 文化財 | BERT (base) | 東北大BERTに対して国立民族学博物館の文化財データで追加学習 | 兵庫県立大学 大島研 | MIT | ◯ ([minpaku-v1](https://huggingface.co/ohshimalab/bert-base-minpaku-v1), [minpaku-v3](https://huggingface.co/ohshimalab/bert-base-minpaku-v3), [minpaku-v3-no-additional-token](https://huggingface.co/ohshimalab/bert-base-minpaku-v3-no-additional-token)) |
| [JPharmaBERT](https://huggingface.co/EQUES/jpharma-bert-base) | 2025 | 薬学 | BERT (base, large) | 日本語薬学文書 (2Bトークン)<br>+ PubMed英語要旨 (8Bトークン)<br>+ 薬学関連多言語データ (1.2Bトークン) | EQUES | 不明 | ◯ ([base](https://huggingface.co/EQUES/jpharma-bert-base), [large](https://huggingface.co/EQUES/jpharma-bert-large)) |
| [medBERTjp](https://github.com/ou-medinfo/medbertjp) | 2020 | 医療 | BERT (base) | 日本語 Wikipedia <br> + 日本語医療コーパス（『今日の診療プレミアム』Web版） | 阪大病院 <br> 医療情報学研究室 | CC BY-NC-SA 4.0 | △ |
| [JMedRoBERTa](https://www.anlp.jp/proceedings/annual_meeting/2023/pdf_dir/P3-1.pdf) | 2022 | 医療 | RoBERTa (base) | 日本語医学論文 (約1,100万文 (1.8GB)) | NII 相澤研 | CC BY-NC-SA 4.0 | ◯ ([万病WordPiece](https://huggingface.co/alabnii/jmedroberta-base-manbyo-wordpiece), [SentencePiece](https://huggingface.co/alabnii/jmedroberta-base-sentencepiece)) [^10] |

<a id="embeddings"></a>
## 埋め込み (Embeddings) 作成に特化したモデル [^21]

### Bi-Encoders

#### Single-representation bi-encoders

|    | 公開年 | 入力で扱えるトークン数 | 開発元  |  ライセンス |
|:---|:---:|:---:|:---:|:---:|
| [comsat-embed-ja](https://blog.sionic.jp/comsat-embed)<br>([8b](https://huggingface.co/sionic-ai/comsat-embed-ja-8b-preview), [0.3b](https://huggingface.co/sionic-ai/comsat-embed-ja-0.3b-preview)) | **2026** | 8,192 | Sionic AI | CC BY-NC 4.0 |
| [Ruri-v3](https://huggingface.co/collections/cl-nagoya/ruri-v3)<br>([v3-30m](https://huggingface.co/cl-nagoya/ruri-v3-30m), [v3-70m](https://huggingface.co/cl-nagoya/ruri-v3-70m), [v3-130m](https://huggingface.co/cl-nagoya/ruri-v3-130m), [v3-310m](https://huggingface.co/cl-nagoya/ruri-v3-310m)) | 2025 | 8,192 | 名大 笹野研 | Apache 2.0 |
| [PLaMo-Embedding-1B](https://tech.preferred.jp/ja/blog/plamo-embedding-1b/)<br>([1b](https://huggingface.co/pfnet/plamo-embedding-1b)) | 2025 | 4,096 | Preferred Networks | Apache 2.0 |
| [Sarashina-Embedding-v2](https://www.sbintuitions.co.jp/blog/entry/2025/08/20/160139)<br>([v2-1b](https://huggingface.co/sbintuitions/sarashina-embedding-v2-1b)) | 2025 | 8,192 | SB Intuitions | Sarashina Model NonCommercial License |
| [sbintuitions/sarashina-embedding-v1-1b](https://huggingface.co/sbintuitions/sarashina-embedding-v1-1b) | 2024 | 8,192 | SB Intuitions | Sarashina Model NonCommercial License |
| [AMBER](https://retrieva.jp/news/ENCTPk6I)<br>([base](https://huggingface.co/retrieva-jp/amber-base), [large](https://huggingface.co/retrieva-jp/amber-large)) | 2025 | 512 | レトリバ | Apache 2.0 |
| [RoSEtta](https://prtimes.jp/main/html/rd/p/000000169.000022705.html)<br>([base-ja](https://huggingface.co/pkshatech/RoSEtta-base-ja)) | 2024 | 1,024 | PKSHA Technology | Apache 2.0 |
| [GLuCoSE v2](https://prtimes.jp/main/html/rd/p/000000169.000022705.html)<br>([base-ja-v2](https://huggingface.co/pkshatech/GLuCoSE-base-ja-v2)) | 2024 | 512 | PKSHA Technology | Apache 2.0 |
| [Ruri](https://arxiv.org/abs/2409.07737)<br>([small](https://huggingface.co/cl-nagoya/ruri-small), [base](https://huggingface.co/cl-nagoya/ruri-base), [large](https://huggingface.co/cl-nagoya/ruri-large), [small-v2](https://huggingface.co/cl-nagoya/ruri-small-v2), [base-v2](https://huggingface.co/cl-nagoya/ruri-base-v2), [large-v2](https://huggingface.co/cl-nagoya/ruri-large-v2)) | 2024 | 512 | 名大 笹野研 | Apache 2.0 |
| [Japanese SimCSE](https://github.com/hppRC/simple-simcse-ja)<br>([unsup-simcse-ja-base](https://huggingface.co/cl-nagoya/unsup-simcse-ja-base), [unsup-simcse-ja-large](https://huggingface.co/cl-nagoya/unsup-simcse-ja-large), [sup-simcse-ja-base](https://huggingface.co/cl-nagoya/sup-simcse-ja-base), [sup-simcse-ja-large](https://huggingface.co/cl-nagoya/sup-simcse-ja-large)) | 2023 | 512 | 名大 笹野研 | CC BY-SA 4.0 |
| [GLuCoSE](https://prtimes.jp/main/html/rd/p/000000123.000022705.html)<br>([base-ja](https://huggingface.co/pkshatech/GLuCoSE-base-ja)) | 2023 | 512 | PKSHA Technology | Apache 2.0 |
| [colorfulscoop/sbert-base-ja](https://huggingface.co/colorfulscoop/sbert-base-ja) | 2021 || Colorful Scoop | CC BY-SA 4.0 |
| [MU-Kindai/SBERT-JSNLI-base](https://huggingface.co/MU-Kindai/SBERT-JSNLI-base)<br>[MU-Kindai/SBERT-JSNLI-large](https://huggingface.co/MU-Kindai/SBERT-JSNLI-large) | 2022 || 近畿大学 (研究室不明) | ？ |
| [MU-Kindai/Japanese-SimCSE-BERT-base-unsup](https://huggingface.co/MU-Kindai/Japanese-SimCSE-BERT-base-unsup)<br>[MU-Kindai/Japanese-SimCSE-BERT-large-unsup](https://huggingface.co/MU-Kindai/Japanese-SimCSE-BERT-large-unsup)<br>[MU-Kindai/Japanese-SimCSE-RoBERTa-base-unsup](https://huggingface.co/MU-Kindai/Japanese-SimCSE-RoBERTa-base-unsup)<br>[MU-Kindai/Japanese-SimCSE-BERT-base-sup](https://huggingface.co/MU-Kindai/Japanese-SimCSE-BERT-base-sup)<br>[MU-Kindai/Japanese-SimCSE-BERT-large-sup](https://huggingface.co/MU-Kindai/Japanese-SimCSE-BERT-large-sup) | 2022 || 近畿大学 (研究室不明) | MIT |
| [pkshatech/simcse-ja-bert-base-clcmlp](https://huggingface.co/pkshatech/simcse-ja-bert-base-clcmlp) | 2022 || PKSHA Technology | CC BY-SA 4.0 |
| [MU-Kindai/Japanese-MixCSE-BERT-base](https://huggingface.co/MU-Kindai/Japanese-MixCSE-BERT-base)<br>[MU-Kindai/Japanese-MixCSE-BERT-large](https://huggingface.co/MU-Kindai/Japanese-MixCSE-BERT-large) | 2022 || 近畿大学 (研究室不明) | MIT |
| [MU-Kindai/Japanese-DiffCSE-BERT-base](https://huggingface.co/MU-Kindai/Japanese-DiffCSE-BERT-base) | 2022 || 近畿大学 (研究室不明) | MIT |
| [bclavie/fio-base-japanese-v0.1](https://huggingface.co/bclavie/fio-base-japanese-v0.1) | 2023 || 個人 ([Benjamin Clavié](https://scholar.google.com/citations?user=vuMln98AAAAJ)) | |
| [cl-nagoya/shioriha-large-pt](https://huggingface.co/cl-nagoya/shioriha-large-pt) | 2024 || 名大 笹野研 | |

#### Multi-representation bi-encoders

|    | 公開年 |  開発元  |  ライセンス |
|:---|:---:|:---:|:---:|
| [JaColBERTv2.5](https://www.answer.ai/posts/2024-08-02-jacolbert-v25.html)<br>([JaColBERTv2.4](https://huggingface.co/answerdotai/JaColBERTv2.4), [JaColBERTv2.5](https://huggingface.co/answerdotai/JaColBERTv2.5)) | 2024 | Answer.AI | MIT |
| [JaColBERTv2](https://huggingface.co/bclavie/JaColBERTv2)<br>([JaColBERTv2](https://huggingface.co/bclavie/JaColBERTv2)) | 2024 | 個人 ([Benjamin Clavié](https://scholar.google.com/citations?user=vuMln98AAAAJ)) | MIT |
| [JaColBERT](https://arxiv.org/pdf/2312.16144.pdf)<br>([JaColBERT](https://huggingface.co/bclavie/JaColBERT)) | 2023 | 個人 ([Benjamin Clavié](https://scholar.google.com/citations?user=vuMln98AAAAJ)) | MIT |

### Cross-Encoders

|    | 公開年 |  開発元  |  ライセンス |
|:---|:---:|:---:|:---:|
| [Ruri-v3 Reranker](https://huggingface.co/cl-nagoya/ruri-v3-reranker-310m)<br>([310m](https://huggingface.co/cl-nagoya/ruri-v3-reranker-310m)) | 2025 | 名大 笹野研 | Apache 2.0 |
| [Ruri-Reranker](https://arxiv.org/abs/2409.07737)<br>([stage1-small](https://huggingface.co/cl-nagoya/ruri-reranker-stage1-small), [stage1-base](https://huggingface.co/cl-nagoya/ruri-reranker-stage1-base), [stage1-large](https://huggingface.co/cl-nagoya/ruri-reranker-stage1-large), [small](https://huggingface.co/cl-nagoya/ruri-reranker-small), [base](https://huggingface.co/cl-nagoya/ruri-reranker-base), [large](https://huggingface.co/cl-nagoya/ruri-reranker-large)) | 2024 | 名大 笹野研 | Apache 2.0 |
| [hotchpotch/japanese-reranker-cross-encoder-xsmall-v1](https://huggingface.co/hotchpotch/japanese-reranker-cross-encoder-xsmall-v1)<br>[hotchpotch/japanese-reranker-cross-encoder-small-v1](https://huggingface.co/hotchpotch/japanese-reranker-cross-encoder-small-v1)<br>[hotchpotch/japanese-reranker-cross-encoder-base-v1](https://huggingface.co/hotchpotch/japanese-reranker-cross-encoder-base-v1)<br>[hotchpotch/japanese-reranker-cross-encoder-large-v1](https://huggingface.co/hotchpotch/japanese-reranker-cross-encoder-large-v1)<br>[hotchpotch/japanese-bge-reranker-v2-m3-v1](https://huggingface.co/hotchpotch/japanese-bge-reranker-v2-m3-v1) | 2024 | 個人 (舘野祐一) | MIT |

<a id="multimodal"></a>
## 視覚言語モデル (Vision-Language Models)

<a id="multimodal-text-generation"></a>
### 画像+テキストからのテキスト生成

#### スクラッチ学習モデル

※LLMと視覚エンコーダを組み合わせて新規に構築されたVLMが該当します (ベースのLLMは国内モデル/海外モデルを問いません)

##### 汎用

|    | 公開年 |  アーキテクチャ |  学習画像/テキスト  |  開発元  | ライセンス / 利用規約 |
|:---|:---:|:---:|:---:|:---:|:---:|
| [Stockmark-2-VL-100B-beta](https://stockmark-tech.hatenablog.com/entry/2025/06/03/101007)<br>([**100B**-beta](https://huggingface.co/stockmark/Stockmark-2-VL-100B-beta)) | 2025 | LLaVA-OneVision | 3段階学習: アライメント事前学習、キャプション拡張、インストラクション・推論ファインチューニング<br>合成データ: Qwen2.5-VL-72B から生成 | ストックマーク | Qwen License |
| [Llama-3.1-70B-Instruct-multimodal-JP-Graph](https://jp.ricoh.com/release/2025/0610_1)<br>([v0.1](https://huggingface.co/r-g2-2024/Llama-3.1-70B-Instruct-multimodal-JP-Graph-v0.1)) | 2025 | LLaVA (Llama-3.1-Swallow-70B-Instruct-v0.3 + Qwen2-VL-7B-Instruct) | 図表・グラフ理解特化の600万枚超の合成視覚データ (文字、円グラフ、棒グラフ、フローチャートなど)、実データ (FastLabel 協力) | リコー | Llama 3.1 Community License & Gemma Terms of Use & Qwen License & MIT & Apache 2.0 |
| [KARAKURI VL](https://karakuri.ai/news/GENIAC)<br>([**32b**-instruct-2507](https://huggingface.co/karakuri-ai/karakuri-vl-32b-instruct-2507), [**32b**-thinking-2507-exp](https://huggingface.co/karakuri-ai/karakuri-vl-32b-thinking-2507-exp)) | 2025 | Vision-Language (Qwen2.5-VL-32B ベース) | 日本語コンピュータユース特化のカスタムデータセット: 日本語コンピュータ操作記録、日本語文書画像QA、視覚情報解釈、日本語OCR、フローチャート理解<br>3段階学習: Supervised Fine-Tuning (SFT) + モデルマージ + 強化学習<br>*thinking モデルは Chain of Thought (CoT) アプローチによる推論プロセス明示 | カラクリ | Apache 2.0 |
| [Heron-NVILA](https://tur.ing/posts/pQLCubIm)<br>([1B](https://huggingface.co/turing-motors/Heron-NVILA-Lite-1B), [2B](https://huggingface.co/turing-motors/Heron-NVILA-Lite-2B), [15B](https://huggingface.co/turing-motors/Heron-NVILA-Lite-15B), [33B](https://huggingface.co/turing-motors/Heron-NVILA-Lite-33B)) | 2025 | NVILA | 3段階学習: アライメント (558k日本語画像テキストペア + 595k LLaVA-Pretrain)、事前学習 (MOMIJI 13M、日本語画像テキストペア 6M、日本語インターリーブデータ 2M、coyo-700m 6M、mmc4-core 4M、Wikipedia-ja、LLaVA-Pretrain-JA、STAIR captions)、教師ありファインチューニング (LLaVA-instruct-v1.5-en、LLaVA-instruct-ja、日本語写真会話、JA-VG-VQA会話、SynthDog-ja、AI2D、SynthDog-en、Sherlock) | Turing | Apache 2.0 & OpenAI Terms of Use |
| [NABLA-VL](https://note.com/nablas/n/n86298d28cdea)<br>([15B](https://huggingface.co/nablasinc/NABLA-VL)) | 2025 | microsoft/phi-4 + HuggingFaceM4/siglip-so400m-14-980-flash-attn2-navit | 単一画像・複数画像・動画入力対応。訓練詳細不明 | NABLAS | Apache 2.0 |
| [Sarashina2-Vision](https://www.sbintuitions.co.jp/blog/entry/2025/03/17/111659)<br>([8b](https://huggingface.co/sbintuitions/sarashina2-vision-8b), [14b](https://huggingface.co/sbintuitions/sarashina2-vision-14b)) | 2025 | Sarashina2 + Qwen2-VL + 2-layer MLP | 3段階学習: プロジェクターウォームアップ (LLaVA-Pretrain 78M英語トークン)、視覚エンコーダー事前学習 (CC3M、CC12M、llm-jp-japanese-image-text-pairs、内部OCRデータセット、内部チャートキャプション合成データセット 3.8B日本語+7.7B英語トークン)、視覚的インストラクションチューニング (Japanese Visual Genome VQA、OCR-VQA、TextVQA、PlotQA、CLEVR翻訳版、DOCCI翻訳版、内部データセット 2.5B日本語+1.0B英語トークン) | SB Intuitions | MIT |
| [Asagi](https://uehara-mech.github.io/asagi-vlm?v=1)<br>([2B](https://huggingface.co/MIL-UT/Asagi-2B), [4B](https://huggingface.co/MIL-UT/Asagi-4B), [8B](https://huggingface.co/MIL-UT/Asagi-8B), [14B](https://huggingface.co/MIL-UT/Asagi-14B)) | 2025 | LLaVA | 新規クロール日本語ウェブサイト画像、既存日本語データセット、英語データセットの日本語翻訳 約2000万件 (English VLM Phi-3.5-vision-instruct と Japanese LLM CALM3-22B-Chat を使用したデータ合成) | 東大 原田研 | Apache 2.0 |
| [llava-calm2-siglip](https://www.cyberagent.co.jp/news/detail/id=30344)<br>([llava-calm2-siglip](https://huggingface.co/cyberagent/llava-calm2-siglip)) | 2024 | LLaVA | MS-COCO と VisualGenome から生成された対話データ | サイバーエージェント | Apache 2.0 |
| [LLM-jp-3 VILA 14B](https://llmc.nii.ac.jp/topics/llm-jp-3-vila-14b/)<br>([14b](https://huggingface.co/llm-jp/llm-jp-3-vila-14b)) | 2024 | LLaVA | [Japanese image text pairs](https://gitlab.llm-jp.nii.ac.jp/datasets/llm-jp-japanese-image-text-pairs), LLaVA-Pretrain, [Japanese interleaved data](https://gitlab.llm-jp.nii.ac.jp/datasets/llm-jp-japanese-interleaved-data), coyo (subset), mmc4-core (subset), [llava-instruct-ja](https://huggingface.co/datasets/llm-jp/llava-instruct-ja), [japanese-photos-conv](https://huggingface.co/datasets/llm-jp/japanese-photos-conversation), ja-vg-vqa, synthdog-ja, LLaVA-1.5 instruction data (subset) | 大規模言語モデル研究開発センター | Apache 2.0 & OpenAI Terms of Use |
| [LLM-jp-4-VL 9B](https://llmc.nii.ac.jp/llm-jp/blog/llm-jp-4-vl-9b/)<br>([**9b**](https://huggingface.co/llm-jp/llm-jp-4-vl-9b)) | **2026** | LLaVA (llm-jp-4-8b-thinking + siglip2-so400m-patch16-512 + 2層MLP) | [Jagle](https://huggingface.co/datasets/llm-jp/Jagle), [RefinedVision](https://huggingface.co/datasets/llm-jp/RefinedVision), Nemotron-Image-Training-v3 subset, llm-jp-4-thinking-sft-data など 約2,930万事例 (日英) | 大規模言語モデル研究開発センター | Apache 2.0 |
| [LLM-jp-4-VL 9B beta](https://llmc.nii.ac.jp/llm-jp/blog/20260414_llm-jp-4-vl-9b-beta/)<br>([**9b**-beta](https://huggingface.co/llm-jp/llm-jp-4-vl-9b-beta)) | **2026** | LLaVA (llm-jp-4-8b-instruct + siglip2-so400m-patch16-512 + 2層MLP) | [Jagle](https://huggingface.co/datasets/llm-jp/Jagle) など 約3,340万事例・約180Bトークン (日英) | 大規模言語モデル研究開発センター | Apache 2.0 |
| [PLaMo 2.1 8B VL](https://tech.preferred.jp/ja/blog/plamo21_8b_vl_part2/)<br>([**8b**-vl](https://huggingface.co/pfnet/plamo-2.1-8b-vl)) | **2026** | LLaVA (PLaMo 2.1-8B + siglip2-so400m-patch14-384 + MLP) | 2段階学習: Stage 1.0: 画像アダプタの学習 (日:英=75:25 のWeb規模画像キャプションデータ)、Stage 1.5: LoRA による Instruction Tuning と日本語視覚適応 (VQA、Visual Grounding、オブジェクト検出、異常検出、工場作業理解データ) | Preferred Networks | PLaMo community license |
| [Heron](https://github.com/turingmotors/heron/blob/main/docs/README_JP.md)<br>([blip-ja-stablelm-base-7b-v0](https://huggingface.co/turing-motors/heron-chat-blip-ja-stablelm-base-7b-v0), [blip-ja-stablelm-base-7b-v1](https://huggingface.co/turing-motors/heron-chat-blip-ja-stablelm-base-7b-v1), [blip-ja-stablelm-base-7b-v1-llava-620k](https://huggingface.co/turing-motors/heron-chat-blip-ja-stablelm-base-7b-v1-llava-620k), [git-ja-stablelm-base-7b-v0](https://huggingface.co/turing-motors/heron-chat-git-ja-stablelm-base-7b-v0), [git-ELYZA-fast-7b-v0](https://huggingface.co/turing-motors/heron-chat-git-ELYZA-fast-7b-v0), [git-ja-stablelm-base-7b-v1](https://huggingface.co/turing-motors/heron-chat-git-ja-stablelm-base-7b-v1)) | 2023 | BLIP-2 または GIT | v1: LLaVA-Instruct-150K-JA または LLaVA-Instruct-620K-JA<br>v0: LLaVA-Instruct-150K-JA, Japanese STAIR Captions, Japanese Visual Genome VQA dataset | Turing | CC BY-NC 4.0 |
| [Japanese Stable VLM](https://huggingface.co/stabilityai/japanese-stable-vlm)<br>([japanese-stable-vlm](https://huggingface.co/stabilityai/japanese-stable-vlm)) | 2023 | LLaVA | Japanese CC12M, STAIR Captions, Japanese Visual Genome VQA dataset | Stability AI | STABILITY AI JAPANESE STABLE VLM COMMUNITY LICENSE |
| [Japanese InstructBLIP Alpha](https://huggingface.co/stabilityai/japanese-instructblip-alpha)<br>([japanese-instructblip-alpha](https://huggingface.co/stabilityai/japanese-instructblip-alpha)) | 2023 | InstructBLIP | Japanese CC12M, STAIR Captions, Japanese Visual Genome VQA dataset | Stability AI | JAPANESE STABLELM RESEARCH LICENSE |
| [rinna MiniGPT-4](https://huggingface.co/rinna/bilingual-gpt-neox-4b-minigpt4)<br>([bilingual-gpt-neox-4b-minigpt4](https://huggingface.co/rinna/bilingual-gpt-neox-4b-minigpt4)) | 2023 | MiniGPT-4 | CC12M, COCO 2014, Visual Genome, STAIR Captions, Japanese Visual Genome VQA dataset | rinna | MIT |
| [Sarashina2.2-Vision-3B](https://www.sbintuitions.co.jp/blog/entry/2025/11/25/100000)<br>([**3.8b**](https://huggingface.co/sbintuitions/sarashina2.2-vision-3b)) | 2025 | Sarashina2.2-3B-Instruct + SigLIP + 2-layer MLP | 4段階学習 + Post-training: プロジェクターウォームアップ (英語画像キャプション)、視覚エンコーダー事前学習 (日本語チャート、OCR、キャプション)、全モデル事前学習 (画像テキストインターリーブデータ)、教師ありファインチューニング<br>Post-training: Mixed Preference Optimization<br>(計 日本語103B + 英語157.1B トークン) | SB Intuitions | MIT |
| [Jagle-VL 2.2B](https://arxiv.org/abs/2604.02048)<br>([**2.2b**-Jagle](https://huggingface.co/llm-jp/Jagle-VL-2.2B-Jagle), [**2.2b**-FineVision](https://huggingface.co/llm-jp/Jagle-VL-2.2B-FineVision), [**2.2b**-Jagle-FineVision](https://huggingface.co/llm-jp/Jagle-VL-2.2B-Jagle-FineVision)) | **2026** | InternVL3 (Qwen3-1.7B + siglip2-so400m-patch16-512 + 2層MLP) | [Jagle](https://huggingface.co/datasets/llm-jp/Jagle) (約920万事例の大規模日本語マルチモーダル事後学習データセット) および FineVision を用いて学習 (モデル名末尾の `-Jagle` / `-FineVision` / `-Jagle-FineVision` が使用データの組み合わせに対応) | 大規模言語モデル研究開発センター | Apache 2.0 |
| [PLaMo 2.1 2B VL](https://tech.preferred.jp/ja/blog/plamo21_8b_vl_part2/)<br>([**2b**-vl](https://huggingface.co/pfnet/plamo-2.1-2b-vl)) | **2026** | LLaVA (PLaMo 2.1-2B + siglip2-so400m-patch14-384 + MLP) | 2段階学習: Stage 1.0: 画像アダプタの学習 (日:英=75:25 のWeb規模画像キャプションデータ)、Stage 1.5: LoRA による Instruction Tuning と日本語視覚適応 (VQA、Visual Grounding、オブジェクト検出、異常検出、工場作業理解データ) | Preferred Networks | PLaMo community license |

##### ドメイン特化型

|    | 公開年 |  アーキテクチャ  |  ドメイン | 開発元  | ライセンス |
|:---|:---:|:---:|:---:|:---:|:---:|
| [Med-Asagi](https://www.rcast.u-tokyo.ac.jp/ja/news/release/20260306.html)<br>([**14b**-reasoning_beta](https://huggingface.co/MIL-UT/Med-Asagi-14B-reasoning_beta)) | **2026** | LLaVA | 医療 | 東大 原田研 | CC BY-SA 4.0 |
| [watashiha/Watashiha-Llama-2-13B-Ogiri-sft-vlm](https://huggingface.co/watashiha/Watashiha-Llama-2-13B-Ogiri-sft-vlm) | 2024 | LLaVA | 大喜利 | わたしは | Llama 2 Community License |

#### 海外モデルに日本語で追加学習を行ったモデル

|    | 公開年 |  ベースのVLM  |  学習画像/テキスト  |  開発元  | ライセンス |
|:---|:---:|:---:|:---:|:---:|:---:|
| [Stockmark-DocReasoner-Qwen2.5-VL-32B](https://stockmark-tech.hatenablog.com/entry/2026/04/28/100048)<br>([**32B**](https://huggingface.co/stockmark/Stockmark-DocReasoner-Qwen2.5-VL-32B)) | **2026** | Qwen2.5-VL-32B-Instruct | 2段階カリキュラム学習 (SFT): ステージ1: 約110万件 (うち合成データ60万件) で基礎的なドキュメント構造理解、ステージ2: 約140万件 (うち合成データ50万件) で多段階推論と Chain-of-Thought の強化<br>ペルソナベース合成データ (Nemotron-Personas-Japan を活用)、matplotlib/HTML/Plotly/LaTeX/mermaid によるレンダリング、VLM-as-a-judge による品質判定 | ストックマーク | Apache 2.0 |
| [AXCXEPT/EZO-InternVL2-26B](https://huggingface.co/AXCXEPT/EZO-InternVL2-26B) | 2024 | InternVL2 | - | 　Axcxept | MIT |
| [KARAKURI VL 2](https://huggingface.co/karakuri-ai/karakuri-vl-2-8b-thinking-2603)<br>([**8b**-thinking-2603](https://huggingface.co/karakuri-ai/karakuri-vl-2-8b-thinking-2603)) | **2026** | Qwen3-VL-8B-Thinking | 不明 | カラクリ | Apache 2.0 |
| [Qwen-3-VL-Ricoh-8B-20260227](https://jp.ricoh.com/release/2026/0330_1)<br>([**8B**-20260227](https://huggingface.co/ricoh-ai/Qwen-3-VL-Ricoh-8B-20260227)) | **2026** | Qwen3-VL-8B-Thinking | 強化学習 (RL) による推論プロセスの導入 | リコー | Apache 2.0 |

#### 複数のVLM・LLMをマージして作成されたモデル

|    | 公開年 |  マージ元のLLM・VLM（太字は日本語LLM）  | 開発元  | ライセンス |
|:---|:---:|:---:|:---:|:---:|
| [Llama-3-EvoVLM-JP-v2](https://sakana.ai/evovlm-jp/)<br>([v2](https://huggingface.co/SakanaAI/Llama-3-EvoVLM-JP-v2)) | 2024 | Mantis-8B-SigLIP-Llama-3, **Llama-3-ELYZA-JP-8B**, Bunny-v1.1-Llama-3-8B-V | Sakana AI | Llama 3 Community License |
| [AXCXEPT/Llama-3-EZO-VLM-1](https://huggingface.co/AXCXEPT/Llama-3-EZO-VLM-1) | 2024 | - (Llama-3-EvoVLM-JP-v2 に対して追加学習) | Axcxept | Llama 3 Community License |
| [EvoVLM-JP](https://sakana.ai/evolutionary-model-merge-jp/)<br>([v1-7B](https://huggingface.co/SakanaAI/EvoVLM-JP-v1-7B)) | 2024 | **Shisa Gamma 7B (v1)**, LLaVA-1.6-Mistral-7B | Sakana AI | Apache 2.0 |

<a id="multimodal-text-to-image"></a>
### テキストからの画像生成

<a id="multimodal-text-to-image-general"></a>
#### 汎用

|    | 公開年 |  アーキテクチャ  |  学習画像/テキスト  |  開発元  | ライセンス |
|:---|:---:|:---:|:---:|:---:|:---:|
| [CommonArt β](https://note.com/aipicasso/n/nf17f876839b2)<br>([commonart-beta](https://huggingface.co/aipicasso/commonart-beta)) | 2024 | PixArt-Σ | CommonCatalog-cc-by, Megalith-10M, Smithonian Open Access, ArtBench (CC-0 only) | AI Picasso | Apache 2.0 |
| [EvoSDXL-JP](https://sakana.ai/evosdxl-jp/)<br>([v1](https://huggingface.co/SakanaAI/EvoSDXL-JP-v1)) | 2024 | Stable Diffusion | - （Japanese Stable Diffusion XL を含む複数の画像生成モデルをマージ） | Sakana AI | Apache 2.0[^14] |
| [Japanese Stable Diffusion XL](https://huggingface.co/stabilityai/japanese-stable-diffusion-xl)<br>([japanese-stable-diffusion-xl](https://huggingface.co/stabilityai/japanese-stable-diffusion-xl)) | 2023 | Stable Diffusion | 不明 | Stability AI | STABILITY AI JAPANESE STABLE DIFFUSION XL COMMUNITY LICENSE |
| [東北大Stable Diffusion](https://huggingface.co/tohoku-nlp/stable-diffusion-xl-jp-base-1.0)<br>([base](https://huggingface.co/tohoku-nlp/stable-diffusion-xl-jp-base-1.0), [refiner](https://huggingface.co/tohoku-nlp/stable-diffusion-xl-jp-refiner-1.0)) | 2023 | Stable Diffusion | WMT2023 Shared Task の日英対訳コーパス、laion2B-multi のキャプション約 1,300 万件 | 東北大<br>自然言語処理研究グループ | CreativeML OpenRAIL-M License |
| [rinna Stable Diffusion](https://huggingface.co/rinna/japanese-stable-diffusion)<br>([japanese-stable-diffusion](https://huggingface.co/rinna/japanese-stable-diffusion)) | 2022 | Stable Diffusion |  LAION-5B データセットのうちキャプションが日本語のもの（画像約 1 億枚）| rinna | CreativeML OpenRAIL-M License |

<a id="multimodal-text-to-image-domain-specific"></a>
#### ドメイン特化型

|    | 公開年 |  アーキテクチャ  |  ドメイン  |  開発元  | ライセンス |
|:---|:---:|:---:|:---:|:---:|:---:|
| [Evo-Nishikie](https://sakana.ai/evo-ukiyoe/)<br>([v1](https://huggingface.co/SakanaAI/Evo-Nishikie-v1)) | 2024 | Stable Diffusion (ControlNet) | 浮世絵 | Sakana AI | Apache 2.0[^14] |
| [Evo-Ukiyoe](https://sakana.ai/evo-ukiyoe/)<br>([v1](https://huggingface.co/SakanaAI/Evo-Ukiyoe-v1)) | 2024 | Stable Diffusion | 浮世絵 | Sakana AI | Apache 2.0[^14] |

### テキストからの動画生成

| | 公開年 | アーキテクチャ | 学習データ | 開発元 | ライセンス |
|:---|:---:|:---:|:---:|:---:|:---:|
| [AIdeaLab VideoJP](https://aidealab.com/news/QSvdcQfA)<br>([AIdeaLab-VideoJP](https://huggingface.co/aidealab/AIdeaLab-VideoJP)) | 2025 | CogVideoX | Pixabay, FineVideo | AIdeaLab | Apache 2.0 |

<a id="multimodal-others"></a>
### その他

|    | 公開年 |  アーキテクチャ  |  学習画像/テキスト  |  開発元  | ライセンス |
|:---|:---:|:---:|:---:|:---:|:---:|
| [llm-jp-clip](https://huggingface.co/llm-jp/llm-jp-clip-vit-base-patch16)<br>([llm-jp-clip-vit-base-patch16](https://huggingface.co/llm-jp/llm-jp-clip-vit-base-patch16), [llm-jp-clip-vit-large-patch14](https://huggingface.co/llm-jp/llm-jp-clip-vit-large-patch14)) | 2024 | CLIP | ReLAION-5Bの英語サブセットのキャプション約15億件の翻訳 | 大規模言語モデル研究開発センター | Apache 2.0 |
| [LINEヤフーCLIP](https://techblog.lycorp.co.jp/ja/20240514b)<br>([clip-japanese-base](https://huggingface.co/line-corporation/clip-japanese-base), [v2](https://huggingface.co/line-corporation/clip-japanese-base-v2)) | 2025 | CLIP | CommonCrawl, CC12M, YFCC100M<br>(v2: Common Crawl 約20億画像-テキストペア + 知識蒸留) | LINEヤフー | Apache 2.0 |
| [リクルートCLIP](https://blog.recruit.co.jp/data/articles/japanese-clip/)<br>([japanese-clip-vit-b-32-roberta-base](https://huggingface.co/recruit-jp/japanese-clip-vit-b-32-roberta-base)) | 2023 | CLIP | laion2B-multi のキャプション約1億2000万件 | リクルート | CC BY-4.0 |
| [Japanese Stable CLIP](https://huggingface.co/stabilityai/japanese-stable-clip-vit-l-16)<br>([japanese-stable-clip-vit-l-16](https://huggingface.co/stabilityai/japanese-stable-clip-vit-l-16)) | 2023 | SigLIP | CC12M のキャプションを日本語に翻訳したもの、STAIR Captions | Stability AI | STABILITY AI JAPANESE STABLE CLIP COMMUNITY LICENSE |
| [rinna CLIP](https://huggingface.co/rinna/japanese-clip-vit-b-16)<br>([japanese-clip-vit-b-16](https://huggingface.co/rinna/japanese-clip-vit-b-16)) | 2022 | CLIP | CC12M のキャプションを日本語に翻訳したもの | rinna | Apache 2.0 |
| [rinna CLOOB](https://huggingface.co/rinna/japanese-cloob-vit-b-16)<br>([japanese-cloob-vit-b-16](https://huggingface.co/rinna/japanese-cloob-vit-b-16)) | 2022 | CLOOB | CC12M のキャプションを日本語に翻訳したもの | rinna | Apache 2.0 |
| [博報堂テクノロジーズCLIP](https://www.anlp.jp/proceedings/annual_meeting/2024/pdf_dir/B6-5.pdf)<br>([base](https://huggingface.co/hakuhodo-tech/japanese-clip-vit-h-14-bert-base), [deeper](https://huggingface.co/hakuhodo-tech/japanese-clip-vit-h-14-bert-deeper), [wider](https://huggingface.co/hakuhodo-tech/japanese-clip-vit-h-14-bert-wider)) | 2024 | CLIP | laion2B-multi のキャプション約1億2000万件 | 博報堂テクノロジーズ | CC BY-NC-SA 4.0 |

<a id="speech"></a>
## 音声言語モデル (Speech-Language Models)

<a id="speech-asr"></a>
### 音声認識

#### スクラッチ学習モデル

※日本語で一から学習されたモデルのほか、それらを組み合わせたり追加学習したりして構築されたモデルも含みます

|    | 公開年 |  アーキテクチャ  |  学習コーパス  |  開発元  | ライセンス |
|:---|:---:|:---:|:---:|:---:|:---:|
| [Nue ASR](https://huggingface.co/yky-h/nue-asr)<br>([nue-asr](https://huggingface.co/yky-h/nue-asr)) | 2023 | Nue ASR (**3.7b**)<br>(HuBERT + LLM) | ReazonSpeech | rinna | Apache 2.0 |
| [Haas-ja](https://third-intelligence.com/ja/posts/haas-ja-v1-5-release)<br>([v1.0](https://huggingface.co/third-intelligence/Haas-ja-v1.0), [v1.5](https://huggingface.co/third-intelligence/Haas-ja-v1.5)) | **2026** | Parakeet-TDT (v1.5: **629m**, v1.0: **616m**)<br>(FastConformer + TDT) | ReazonSpeech, Common Voice 26.0, YODAS, 独自データ（v1.0、計 約46,000時間）、v1.5 は不明 | Third Intelligence | Apache 2.0 |
| [ReazonSpeech](https://research.reazon.jp/projects/ReazonSpeech/)<br>([espnet-v1](https://huggingface.co/reazon-research/reazonspeech-espnet-v1), [espnet-next](https://huggingface.co/reazon-research/reazonspeech-espnet-next), [espnet-v2](https://huggingface.co/reazon-research/reazonspeech-espnet-v2), [nemo-v2](https://huggingface.co/reazon-research/reazonspeech-nemo-v2), [k2-v2](https://huggingface.co/reazon-research/reazonspeech-k2-v2)) | 2024 | ESPnet (Conformer-Transducer)、NeMo (FastConformer-RNNT) または k2 (Zipformer-RNNT)<br>(nemo-v2: **619m**, espnet-v2: **119m**, k2-v2: **159m**) | ReazonSpeech | レアゾン・ホールディングス | Apache 2.0 |
| [Haas-ja-v1.0-dialogue](https://engineering.dena.com/blog/2026/11/asr-finetuning-voice-dialogue/)<br>([Haas-ja-v1.0-dialogue](https://huggingface.co/dena-ai/Haas-ja-v1.0-dialogue)) | **2026** | Haas-ja-v1.0 ベースの音声対話向けASR (**616m**)<br>(FastConformer + TDT) | Irodori TTS による相づちの合成音声, Common Voice v27, FLEURS, 雑音のみの音声（DEMAND, MUSAN）<br>(計 約169時間) | DeNA | Apache 2.0 |
| [Kanaria v1.0](https://zenn.dev/parakeet_tech/articles/7f823ba46b11a0)<br>([kanaria](https://huggingface.co/Parakeet-Inc/kanaria)) | **2026** | ReazonSpeech k2 v2 ベースの RNN-T (**262m**)<br>(Zipformer 系エンコーダ + ModernBERT-Ja-70M) | ReazonSpeech v2.0, YODAS v3, YODAS v2, Common Voice 26.0<br>(計 約44,300時間) | Parakeet | Apache 2.0 |
| [Reazon HuBERT ASR](https://huggingface.co/reazon-research/japanese-hubert-base-k2-rs35kh)<br>([rs35kh](https://huggingface.co/reazon-research/japanese-hubert-base-k2-rs35kh), [rs35kh-bpe](https://huggingface.co/reazon-research/japanese-hubert-base-k2-rs35kh-bpe)) | 2025 | HuBERT (**98m**) | ReazonSpeech v2.0 | レアゾン・ホールディングス | Apache 2.0 |
| [Reazon Zipformer ASR](https://huggingface.co/reazon-research/japanese-zipformer-base-k2-rs35kh)<br>([rs35kh](https://huggingface.co/reazon-research/japanese-zipformer-base-k2-rs35kh), [rs35kh-bpe](https://huggingface.co/reazon-research/japanese-zipformer-base-k2-rs35kh-bpe)) | 2025 | Zipformer (**98m**) | ReazonSpeech v2.0 | レアゾン・ホールディングス | Apache 2.0 |
| [Reazon wav2vec 2.0 ASR](https://huggingface.co/reazon-research/japanese-wav2vec2-base-rs35kh)<br>([base-rs35kh](https://huggingface.co/reazon-research/japanese-wav2vec2-base-rs35kh), [large-rs35kh](https://huggingface.co/reazon-research/japanese-wav2vec2-large-rs35kh)) | 2024 | wav2vec 2.0<br>(base: **97m**, large: **319m**) | ReazonSpeech v2.0 | レアゾン・ホールディングス | Apache 2.0 |

#### 海外モデルに日本語で追加学習を行ったモデル

|    | 公開年 |  ベースモデル  |  学習コーパス  |  開発元  | ライセンス |
|:---|:---:|:---:|:---:|:---:|:---:|
| [Kana-Whisper](https://huggingface.co/sbintuitions/kana-whisper)[^26]<br>([kana-whisper](https://huggingface.co/sbintuitions/kana-whisper)) | **2026** | whisper-large-v3-turbo (**809m**) | 日本語話し言葉コーパス（CSJ） | SB Intuitions | MIT |
| [Kotoba-Whisper](https://huggingface.co/kotoba-tech/kotoba-whisper-v1.0)<br>([v1.0](https://huggingface.co/kotoba-tech/kotoba-whisper-v1.0), [v1.0-ggml](https://huggingface.co/kotoba-tech/kotoba-whisper-v1.0-ggml), [v1.0-faster](https://huggingface.co/kotoba-tech/kotoba-whisper-v1.0-faster), [v1.1](https://huggingface.co/kotoba-tech/kotoba-whisper-v1.1), [bilingual-v1.0](https://huggingface.co/kotoba-tech/kotoba-whisper-bilingual-v1.0), [bilingual-v1.0-ggml](https://huggingface.co/kotoba-tech/kotoba-whisper-bilingual-v1.0-ggml), [bilingual-v1.0-faster](https://huggingface.co/kotoba-tech/kotoba-whisper-bilingual-v1.0-faster), [v2.0](https://huggingface.co/kotoba-tech/kotoba-whisper-v2.0), [v2.0-ggml](https://huggingface.co/kotoba-tech/kotoba-whisper-v2.0-ggml), [v2.0-faster](https://huggingface.co/kotoba-tech/kotoba-whisper-v2.0-faster), [v2.1](https://huggingface.co/kotoba-tech/kotoba-whisper-v2.1), [v2.2](https://huggingface.co/kotoba-tech/kotoba-whisper-v2.2)) | 2024 | Distil-Whisper (**756m**)<br>(whisper-large-v3 から蒸留) | ReazonSpeech<br>(+ Multilingual LibriSpeech) | Kotoba Technologies | Apache 2.0 |
| [nemotron-3.5-asr-streaming-0.6b-ja-dialogue](https://engineering.dena.com/blog/2026/11/asr-finetuning-voice-dialogue/)<br>([nemotron-3.5-asr-streaming-0.6b-ja-dialogue](https://huggingface.co/dena-ai/nemotron-3.5-asr-streaming-0.6b-ja-dialogue)) | **2026** | nemotron-3.5-asr-streaming-0.6b (**600m**)<br>(FastConformer + RNN-T) | Irodori TTS による合成音声（相づち、数字、短い返事など）, Common Voice v27, FLEURS<br>(計 約173時間) | DeNA | OpenMDW License 1.1 |
| [parakeet-tdt_ctc-0.6b-ja-dialogue](https://engineering.dena.com/blog/2026/11/asr-finetuning-voice-dialogue/)<br>([parakeet-tdt_ctc-0.6b-ja-dialogue](https://huggingface.co/dena-ai/parakeet-tdt_ctc-0.6b-ja-dialogue)) | **2026** | parakeet-tdt_ctc-0.6b-ja (**600m**)<br>(FastConformer + TDT-CTC) | Irodori TTS による相づちの合成音声, Common Voice v27, FLEURS, 雑音のみの音声（DEMAND, MUSAN）<br>(計 約169時間) | DeNA | CC BY 4.0 |

<a id="speech-synthesis"></a>
### 音声合成 (TTS)

#### スクラッチ学習モデル

※日本語で一から学習されたモデルのほか、それらを組み合わせたり追加学習したりして構築されたモデルも含みます

|    | 公開年 |  アーキテクチャ  |  学習コーパス  |  開発元  | ライセンス |
|:---|:---:|:---:|:---:|:---:|:---:|
| [Irodori-TTS](https://github.com/Aratako/Irodori-TTS)<br>([v4-Large](https://huggingface.co/Aratako/Irodori-TTS-v4-Large))[^32] | **2026** | Flow Matching TTS (RF-DiT)<br>(**3.29b**; T5Gemma 2 エンコーダ) | 不明 | 個人 ([Chihiro Arata](https://scholar.google.com/citations?user=HqP5xK4AAAAJ&hl=ja)) | Gemma Terms of Use |
| [Kotoba-Speech](https://huggingface.co/kotoba-tech/kotoba-speech-v0.1)<br>([v0.1](https://huggingface.co/kotoba-tech/kotoba-speech-v0.1)) | 2024 | Transformer (**1.2b**) | 不明 | Kotoba Technologies | Apache 2.0 |
| [Irodori-TTS](https://github.com/Aratako/Irodori-TTS)<br>([v5-Small](https://huggingface.co/Aratako/Irodori-TTS-v5-Small), [v4.1-Small](https://huggingface.co/Aratako/Irodori-TTS-v4.1-Small), [v4.1-Small-MF](https://huggingface.co/Aratako/Irodori-TTS-v4.1-Small-MF), [v4-Small](https://huggingface.co/Aratako/Irodori-TTS-v4-Small), [600M-v3-VoiceDesign](https://huggingface.co/Aratako/Irodori-TTS-600M-v3-VoiceDesign), [500M-v3](https://huggingface.co/Aratako/Irodori-TTS-500M-v3), [500M-v2](https://huggingface.co/Aratako/Irodori-TTS-500M-v2), [500M-v2-VoiceDesign](https://huggingface.co/Aratako/Irodori-TTS-500M-v2-VoiceDesign), [500M](https://huggingface.co/Aratako/Irodori-TTS-500M))[^30] | **2026** | Flow Matching TTS (RF-DiT)<br>(v5-Small: **1.19b**, v4/v4.1-Small: 0.8b, v3: 600M/500M; ModernBERT-ja エンコーダ) | 不明 | 個人 ([Chihiro Arata](https://scholar.google.com/citations?user=HqP5xK4AAAAJ&hl=ja)) | MIT |
| [Irodori-TTS-v5-Small-PDD](https://engineering.dena.com/blog/2026/12/irodori-tts-pdd-distillation/)<br>([4-step](https://huggingface.co/dena-ai/Irodori-TTS-v5-Small-PDD-4step), [2-step](https://huggingface.co/dena-ai/Irodori-TTS-v5-Small-PDD-2step)) | **2026** | Flow Matching TTS (RF-DiT)<br>(PDD 蒸留: 4/2 ステップ, **1.19b**) | data-free 蒸留（音声データは学習に不使用） | DeNA | MIT[^37] |
| [Irodori-TTS-v4.1-Small-PDD](https://engineering.dena.com/blog/2026/12/irodori-tts-pdd-distillation/)<br>([4-step](https://huggingface.co/dena-ai/Irodori-TTS-v4.1-Small-PDD-4step), [2-step](https://huggingface.co/dena-ai/Irodori-TTS-v4.1-Small-PDD-2step)) | **2026** | Flow Matching TTS (RF-DiT)<br>(PDD 蒸留: 4/2 ステップ, **766m**) | data-free 蒸留（音声データは学習に不使用） | DeNA | MIT[^37] |
| [Sarashina2.2-TTS](https://github.com/sbintuitions/sarashina2.2-tts)<br>([sarashina2.2-tts](https://huggingface.co/sbintuitions/sarashina2.2-tts)) | **2026** | Sarashina2.2 ベースのTTS (**0.8b**)<br>(CosyVoice + HiFT-GAN) | 適法に取得した音声データ（正規購入音源、公開音声アーカイブ、国内法に準拠して収集したデータ） | SB Intuitions | Sarashina Model NonCommercial License |
| [KABURI-TTS](https://github.com/llm-jp/kaburi-tts)<br>([kaburi-tts](https://huggingface.co/llm-jp/kaburi-tts)) | **2026** | Irodori-TTS-500M-v2 ベースの対話TTS (**0.5b**)<br>(RF-DiT + DACVAE) | LLM-jp-Zoom1 | 大規模言語モデル研究開発センター | Apache 2.0[^31] |

#### 海外モデルに日本語で追加学習を行ったモデル

|    | 公開年 |  ベースモデル  |  学習コーパス  |  開発元  | ライセンス |
|:---|:---:|:---:|:---:|:---:|:---:|
| [Drama-3-Japanese](https://huggingface.co/collections/Aratako/drama-3-japanese)<br>([v2](https://huggingface.co/Aratako/Drama-3-Japanese-v2), [v1](https://huggingface.co/Aratako/Drama-3-Japanese)) | **2026** | Fish Audio Drama 3 ベースのTTS (**35b-A3B**)<br>(MoE テキストバックボーン + Codebook-MTP 音声デコーダ) | 日本語音声（v2: 約82,000時間, v1: 約70,000時間）<br>LoRA による追加学習（トークン埋め込み・音声デコーダも学習） | 個人 ([Chihiro Arata](https://scholar.google.com/citations?user=HqP5xK4AAAAJ&hl=ja)) | Fish Audio Community License, Version 1.0[^40] |
| [LongTail-TTS](https://pub.sakana.ai/j-tts/)<br>([longtail-tts](https://huggingface.co/SakanaAI/longtail-tts)) | **2026** | Qwen3-TTS-12Hz-1.7B-Base ベースのTTS (**1.9b**) | 日本語の実音声, HTR Dataset（ルビ付き教師モデルで合成した音声 13.9 万時間） | Sakana AI | Sakana AI LongTail-TTS Non-Commercial License |

<a id="speech-foundation"></a>
### 音声基盤モデル・音声対話

|    | 公開年 |  アーキテクチャ  |  学習コーパス  |  開発元  | ライセンス |
|:---|:---:|:---:|:---:|:---:|:---:|
| [LLM-jp-Moshi](https://llm-jp.github.io/llm-jp-moshi/v1.1/)<br>([v1.1-base](https://huggingface.co/llm-jp/llm-jp-moshi-v1.1-base), [v1.1-topic-prompted](https://huggingface.co/llm-jp/llm-jp-moshi-v1.1-topic-prompted), [v1](https://huggingface.co/llm-jp/llm-jp-moshi-v1)) | **2026** | Transformerベースのテキスト・音声基盤モデル (Moshi) | 事前学習: J-CHAT（約69,000時間）<br>追加学習: LLM-jp-Zoom1（約1,000時間）, 日本語合成対話コーパス（15話題，約4,000時間; v1.1 のみ） | 大規模言語モデル研究開発センター | Apache 2.0 |
| [LLM-jp-Live](https://llmc.nii.ac.jp/topics/20261225-2/)<br>([v1](https://huggingface.co/llm-jp/llm-jp-live-v1)) | **2026** | LLM-jp-4-8B-Instruct ベースの全二重音声対話モデル (**0.96b**; 土台の LLM・Whisper・Mimi は固定)<br>(Whisper large-v3 + Mimi + Depth Transformer) | SFT: ReazonSpeech（5,000時間）, 合成音声の指示・質問応答（4,040時間）, 合成音声の複数ターン対話（約320万対話）, 合成 full-duplex 対話（8,770時間 + 5,378時間）, LLM-jp-Zoom1（167時間）<br>RL: 話すタイミング（約30.6万場面） | 大規模言語モデル研究開発センター | Apache 2.0[^39] |
| [J-Moshi](https://github.com/nu-dialogue/j-moshi)<br>([j-moshi](https://huggingface.co/nu-dialogue/j-moshi), [j-moshi-ext](https://huggingface.co/nu-dialogue/j-moshi-ext)) | 2025 | Transformerベースのテキスト・音声基盤モデル (Moshi) | 音声対話コーパス（J-CHAT, 日本語Callhome, CSJ, 旅行代理店対話コーパス, 独自の雑談対話コーパス, 独自の相談対話コーパス）, テキスト対話コーパス（日本語PersonaChat, 日本語EmpatheticDialogues, 日本語日常対話コーパス, RealPersonaChat） | 名大 東中研 | CC BY-NC 4.0 |
| [Haru-4B](https://blog.higurashi.ai/melte/haru4b-ja/)<br>([Haru-4B](https://huggingface.co/higurashi-ai/Haru-4B)) | **2026** | Qwen3.5-4B ベースの全二重テキスト・音声基盤モデル<br>(VibeVoice 音響トークナイザ + MeanFlow ヘッド) | 事前学習: 160以上の言語にわたる計4,000万時間以上の実音声<br>全二重事前学習: FastDialogueSidon で話者ごとに分離した1,300万時間以上の対話音声 | higurashi | Apache 2.0[^33] |
| [LFM2.5-Audio-1.5B-JP](https://huggingface.co/LiquidAI/LFM2.5-Audio-1.5B-JP)<br>([1.5B-JP](https://huggingface.co/LiquidAI/LFM2.5-Audio-1.5B-JP)) | **2026** | LFM2.5-Audio<br>(LFM2 + FastConformer) | 不明 | Liquid AI | LFM Open License v1.0 |

<a id="speech-feature-extraction"></a>
### 特徴抽出

|    | 公開年 |  アーキテクチャ  |  学習コーパス  |  開発元  | ライセンス |
|:---|:---:|:---:|:---:|:---:|:---:|
| [NEST-Ja](https://huggingface.co/sbintuitions/nest-ja-0.1b)<br>([**0.1b**](https://huggingface.co/sbintuitions/nest-ja-0.1b), [**0.6b**](https://huggingface.co/sbintuitions/nest-ja-0.6b)) | **2026** | NEST (FastConformer) | ReazonSpeech v2.0 | SB Intuitions | MIT |
| [Semantic-DACVAE-Japanese-32dim](https://huggingface.co/Aratako/Semantic-DACVAE-Japanese-32dim)<br>([128dim](https://huggingface.co/Aratako/Semantic-DACVAE-Japanese)) | **2026** | Audio VAE (DACVAE + Semantic-VAE) | 不明 | 個人 ([Chihiro Arata](https://scholar.google.com/citations?user=HqP5xK4AAAAJ&hl=ja)) | MIT |
| [Semantic-DACVAE-Japanese-32dim-Distilled-Decoder](https://engineering.dena.com/blog/2026/12/irodori-decoder-distill/)<br>([w768-48k](https://huggingface.co/dena-ai/Semantic-DACVAE-Japanese-32dim-Distilled-Decoder/tree/main/w768-48k), [w768-24k](https://huggingface.co/dena-ai/Semantic-DACVAE-Japanese-32dim-Distilled-Decoder/tree/main/w768-24k), [w384-48k](https://huggingface.co/dena-ai/Semantic-DACVAE-Japanese-32dim-Distilled-Decoder/tree/main/w384-48k), [w384-24k](https://huggingface.co/dena-ai/Semantic-DACVAE-Japanese-32dim-Distilled-Decoder/tree/main/w384-24k)) | **2026** | Audio VAE decoder (DACVAE)<br>(w768: **19.1m**, w384: 6.2m) | [Irodori-TTS v4.1-Small](https://huggingface.co/Aratako/Irodori-TTS-v4.1-Small) が生成した潜在表現（実音声は目標に不使用） | DeNA | MIT[^36] |
| [くしなだ](https://www.aist.go.jp/aist_j/press_release/pr2025/pr20250310/pr20250310.html)<br>([base](https://huggingface.co/imprt/kushinada-hubert-base), [large](https://huggingface.co/imprt/kushinada-hubert-large)) | 2025 | HuBERT | 約6万時間の日本語テレビ放送音声 | 産総研 知的メディア処理研究チーム | Apache 2.0 |
| [Reazon HuBERT](https://huggingface.co/reazon-research/japanese-hubert-base-k2)<br>([base-k2](https://huggingface.co/reazon-research/japanese-hubert-base-k2)) | 2025 | HuBERT | ReazonSpeech | レアゾン・ホールディングス | Apache 2.0 |
| [東大HuBERT](https://huggingface.co/sarulab-speech/hubert-base-jtube)<br>([base-jtube](https://huggingface.co/sarulab-speech/hubert-base-jtube)) | 2024 | HuBERT | JTubeSpeech | 東大 猿渡・高道研 | MIT |
| [rinna HuBERT](https://huggingface.co/yky-h/japanese-hubert-base)<br>([base](https://huggingface.co/yky-h/japanese-hubert-base), [large](https://huggingface.co/yky-h/japanese-hubert-large)) | 2023 | HuBERT | ReazonSpeech | rinna | Apache 2.0 |
| [いざなみ](https://www.aist.go.jp/aist_j/press_release/pr2025/pr20250310/pr20250310.html)<br>([base](https://huggingface.co/imprt/izanami-wav2vec2-base), [large](https://huggingface.co/imprt/izanami-wav2vec2-large)) | 2025 | wav2vec 2.0 | 約6万時間の日本語テレビ放送音声 | 産総研 知的メディア処理研究チーム | Apache 2.0 |
| [Reazon wav2vec 2.0](https://research.reazon.jp/blog/2024-10-21-Wav2Vec2-base-release.html)<br>([base](https://huggingface.co/reazon-research/japanese-wav2vec2-base), [large](https://huggingface.co/reazon-research/japanese-wav2vec2-large)) | 2024 | wav2vec 2.0 | ReazonSpeech | レアゾン・ホールディングス | Apache 2.0 |
| [rinna wav2vec 2.0](https://huggingface.co/yky-h/japanese-wav2vec2-base)<br>([base](https://huggingface.co/yky-h/japanese-wav2vec2-base)) | 2024 | wav2vec 2.0 | ReazonSpeech | rinna | Apache 2.0 |
| [rinna data2vec Audio](https://huggingface.co/yky-h/japanese-data2vec-audio-base)<br>([base](https://huggingface.co/yky-h/japanese-data2vec-audio-base)) | 2024 | data2vec Audio | ReazonSpeech | rinna | Apache 2.0 |
| [Reazon Zipformer](https://huggingface.co/reazon-research/japanese-zipformer-base-k2)<br>([base-k2](https://huggingface.co/reazon-research/japanese-zipformer-base-k2)) | 2025 | Zipformer | ReazonSpeech | レアゾン・ホールディングス | Apache 2.0 |

<a id="music"></a>
## 音楽言語モデル (Music-Language Models)

<a id="music-text-conversion"></a>
### 音楽-テキスト間変換

|    | 公開年 |  アーキテクチャ  |  学習コーパス  |  開発元  | ライセンス |
|:---|:---:|:---:|:---:|:---:|:---:|
| [Japanese MULAN](https://huggingface.co/line-corporation/japanese-mulan-base)<br>([japanese-mulan-base](https://huggingface.co/line-corporation/japanese-mulan-base)) | 2025 | MULAN (AST + GLuCoSE) | 〜20k 社内音楽-テキストペア | LINEヤフー | Apache 2.0 |

<a id="api-based-models"></a>
## APIとして提供されているモデル

開発元がAPIとして提供しているモデルを、用途別にまとめています。

<a id="api-based-text-generation"></a>
### テキスト生成

|    | 公開年 | 入出力で扱える<br>トークン数 | 開発元 | プラットフォーム |
|:---|:---:|:---:|:---:|:---:|
| [Sarashina](https://www.sbintuitions.co.jp/news/press/20261013_01/)<br>([Sarashina3.2 mini thinking](https://www.sbintuitions.co.jp/blog/entry/2026/10/29/133000), [Sarashina3.2v nano thinking](https://www.sbintuitions.co.jp/blog/entry/2026/12/03/123347), [Sarashina3 nano](https://www.sbintuitions.co.jp/blog/entry/2026/06/30/100000)) | **2026** | 128k<br>(Sarashina3.2v nano thinking: 32k) | SB Intuitions | 独自, Cloud PF Type A |
| [Sakana Namazu](https://sakana.ai/namazu/)<br>([sakana-namazu](https://console.sakana.ai/models?model=sakana-namazu)) | **2026** | 262,144 | Sakana AI | 独自 |
| [PLaMo API](https://plamo.preferredai.jp/api)<br>([PLaMo 3.0 Prime](https://www.preferred.jp/ja/news/pr20260622), [PLaMo 3.1 Prime](https://www.preferred.jp/ja/news/pr20261027)) | **2026** | 256k (PLaMo 3.0 Prime) | Preferred Networks | 独自 |
| [Syn](https://www.upstage.ai/news/introducing-upstage-japan)<br>([Syn](https://aws.amazon.com/marketplace/pp/prodview-if7zjxeioy5pg), [Syn Pro](https://aws.amazon.com/marketplace/pp/prodview-d7vt6ap2jhvfg)) | 2025 | 32,768 | カラクリ, Upstage | AWS Marketplace (SageMaker) |
| [tsuzumi](https://www.nttdata.com/global/ja/news/topics/2024/112000/)<br>([tsuzumi-7b](https://ai.azure.com/catalog/models/tsuzumi-7b), [tsuzumi 2](https://marketplace.microsoft.com/en-us/product/1681106214127.nttdata-tsuzumi-2-instruct-offer)) | 2025 | | NTT | Microsoft Foundry |
| [LHTM-OPT](https://aws.amazon.com/marketplace/pp/prodview-nw62wpreit442) | 2024 | | オルツ | AWS Marketplace (SageMaker) |
| [AIのべりすと](https://ai-novel.com/account_api.php) | 2021 | 2,400 ~ 8,192 | Bit192 | 独自 |

<a id="api-based-translation"></a>
### 翻訳

|    | 公開年 | 対応言語 | 入力で扱える長さ | 開発元 | プラットフォーム |
|:---|:---:|:---:|:---:|:---:|:---:|
| [PLaMo 3 Translate](https://www.preferred.jp/ja/news/pr20261208) | **2026** | 53言語 | | Preferred Networks | 独自 |
| [Sarashina3.2 translate](https://www.sbintuitions.co.jp/blog/entry/2026/11/05/163543) | **2026** | 日英 | 5,000文字 | SB Intuitions | 独自 |

<a id="api-based-embeddings"></a>
### 埋め込み・リランク

|    | 公開年 | 種類 | 入力で扱える<br>トークン数 | 開発元 | プラットフォーム |
|:---|:---:|:---:|:---:|:---:|:---:|
| [Sarashina3 embedding](https://www.sbintuitions.co.jp/blog/entry/2026/07/02/101054) | **2026** | 埋め込み | 8,000 | SB Intuitions | 独自, Cloud PF Type A |
| [Sarashina3 rerank](https://www.sbintuitions.co.jp/news/press/20261013_01/) | **2026** | リランク | 8,000 | SB Intuitions | 独自, Cloud PF Type A |

<a id="api-based-speech"></a>
### 音声

|    | 公開年 | 種類 | 入力で扱える長さ | 開発元 | プラットフォーム |
|:---|:---:|:---:|:---:|:---:|:---:|
| [Sarashina3.2 ASR](https://www.sbintuitions.co.jp/blog/entry/2026/11/20/131721) | **2026** | 音声認識 | 60秒 | SB Intuitions | 独自 |
| [Sarashina3.2 TTS](https://docs.sarashina.ai/models) | **2026** | 音声合成 | 700文字 | SB Intuitions | 独自 |
| [Shisa Real-time ASR API](https://prtimes.jp/main/html/rd/p/000000043.000111581.html)<br>(shisa-realtime-asr) | **2026** | 音声認識 | | Shisa.AI | 独自 |
| [Kotoba API](https://prtimes.jp/main/html/rd/p/000000005.000151406.html)<br>([kotoba-stt](https://fal.ai/models/kotoba-technologies/kotoba-stt/v1/speech-to-text/api), [kotoba-streaming-stt](https://fal.ai/models/kotoba-technologies/kotoba-streaming-stt/v1/speech-to-text/api), [kotoba-sts](https://fal.ai/models/kotoba-technologies/kotoba-sts/v1/speech-to-speech/api)) | **2026** | 音声認識, 音声翻訳 | 500 MiB (kotoba-stt)<br>(URL指定時: 120秒) | Kotoba Technologies | 独自, fal, AWS Marketplace (SageMaker) |

<a id="api-based-guardrails"></a>
### 安全性判定（ガードレール）

|    | 公開年 | 入力で扱える<br>トークン数 | 開発元 | プラットフォーム |
|:---|:---:|:---:|:---:|:---:|
| [Sarashina3 guard](https://www.sbintuitions.co.jp/news/press/20261013_01/) | **2026** | 64k | SB Intuitions | 独自, Cloud PF Type A |
| [chakoshi](https://www.ntt.com/about-us/press-releases/news/article/2025/0219.html) | 2025 | | NTTコミュニケーションズ（現 NTTドコモビジネス） | 独自 |

<a id="benchmark-suites"></a>
## 日本語LLM評価ベンチマーク/データセットまとめ

<a id="hybrid-benchmark-suites"></a>
### 複合型ベンチマーク

|   | 説明 | 開発元 |
|:---|:---|:---:|
| <a id="inspect-swallow"></a> [Inspect Swallow](https://github.com/swallow-llm/inspect-swallow) | エージェント評価フレームワーク [Inspect AI](https://inspect.aisi.org.uk/) の拡張パッケージ。ソフトウェア開発 (SWE-Bench Pro, DeepSWE)、情報探索 (BrowseComp)、質問応答 (SimpleQA Verified, Japanese SimpleQA)、問い合わせ応対 (tau2-bench, J-tau)、バックオフィス業務 (EnterpriseOps-Gym)、マルチターン指示追従 (J-MultiChallenge) の日英9種類のベンチマークを実装しており、[Swallow LLM Leaderboard v2](#swallow-llm-leaderboard-v2) のエージェント評価にも用いられている。 | Swallowプロジェクト |
| [Nejumi LLMリーダーボード4](https://wandb.ai/llm-leaderboard/nejumi-leaderboard4/reports/Nejumi-LLM-4--VmlldzoxMzc1OTk1MA) | LLM の日本語能力をアプリケーション開発（コーディング・関数呼び出し）、推論能力（数学的・論理的・抽象的推論）、専門知識、安全性評価（指示追従・幻覚抑制）等の観点で総合的に評価している。高難度ベンチマークの導入により上位モデル間の性能差を明確化。詳しくは[こちらの記事](https://note.com/wandb_jp/n/ncfd9d23221b3)を参照 | Weights & Biases |
| <a id="swallow-llm-leaderboard-v2"></a> [Swallow LLM Leaderboard v2](https://swallow-llm.github.io/leaderboard/index-post.ja.html) | 様々な LLM を日本語理解・生成タスク、日本語マルチターン対話タスク、英語理解・生成タスクの 3 種類から総合的に評価している。v2では推論特化モデルに対応するため、ゼロショット推論や思考連鎖プロンプトを採用し、より高難度なベンチマーク（計12タスク：日本語6、英語6）で評価を実施。また、既存の LLM 評価ツールを統合・改修した評価スクリプトである [swallow-evaluation](https://github.com/swallow-llm/swallow-evaluation) に加えて、新たに推論型モデル対応の [swallow-evaluation-instruct](https://github.com/swallow-llm/swallow-evaluation-instruct) を公開している。さらに AI エージェントの評価にも対応し、日本語ではウェブ検索を伴う質問応答と顧客対応、英語ではさらにツール利用・情報探索・ソフトウェア開発を加えた日英計7タスクで、国内外の主要なモデルを比較できる（[エージェントのリーダーボード](https://swallow-llm.github.io/leaderboard/index-agent.ja.html)）。 | Swallowプロジェクト |

<a id="basic-benchmark-suites"></a>
### 基本的な自然言語処理タスクの性能を測定するベンチマーク/データセット

|   | 説明 | 開発元 |
|:---|:---|:---:|
| [オープン日本語LLMリーダーボード](https://huggingface.co/spaces/llm-jp/open-japanese-llm-leaderboard-v2) | [llm-jp-eval](#llm-jp-eval) を活用し、14カテゴリ・71以上のタスクで日本語の大規模言語モデルを評価している。| LLM-jp, Hugging Face |
| <a id="llm-jp-eval"></a> [llm-jp-eval](https://github.com/llm-jp/llm-jp-eval) | 複数のデータセットを横断して日本語 LLM を自動評価するツールである。<br>対応している全データセット一覧は[こちら](https://github.com/llm-jp/llm-jp-eval/tree/main/src/llm_jp_eval/jaster)から確認できる（この中には JNLI や JCommonsenseQA といった JGLUE のタスクなども含まれている）。 | LLM-jp |
| [JP Language Model Evaluation Harness](https://github.com/Stability-AI/lm-evaluation-harness/tree/jp-stable) | Stability AI による [EleutherAI/lm-evaluation-harness](https://github.com/EleutherAI/lm-evaluation-harness) のフォーク。複数のデータセットを横断して日本語 LLM を自動評価するツールである。<br>対応している全データセット一覧は[こちら](https://github.com/Stability-AI/lm-evaluation-harness/tree/jp-stable/lm_eval/tasks/ja)から確認できる（この中には JNLI や JCommonsenseQA といった JGLUE のタスクなども含まれている）。 | Stability AI |
| [JGLUE](https://github.com/yahoojapan/JGLUE) | [GLUE ベンチマーク](https://gluebenchmark.com/)の日本語版として構築されたベンチマーク。MARC-ja, JCoLA, JSTS, JNLI, JSQuAD, JCommonsenseQA の 6 つのタスクを含む（[JCoLA](https://github.com/osekilab/JCoLA) は東大大関研により作成）。各タスクの詳細は[こちら](https://www.jstage.jst.go.jp/article/jnlp/30/1/30_63/_article/-char/ja)や[こちら](https://techblog.yahoo.co.jp/entry/2022122030379907/)を参照 | 早大 河原研, ヤフー（現 LINEヤフー） |
| <a id="jmmlu"></a> [JMMLU](https://github.com/nlp-waseda/JMMLU) | [MMLU ベンチマーク](https://github.com/hendrycks/test)の日本語版として構築されたベンチマーク。自然科学・人文科学・社会科学の幅広い学術領域から 4 択問題を構成している。元の MMLU を翻訳しただけでなく、日本独自の文化的背景に基づく問題（日本問題）を新たに追加しているのが特徴である。 | 早大 河原研 |
<!-- | [日本語 Open LLM Leaderboard](http://wandb.me/llm-jp-openllmleaderboard) | Huggingface の [Open LLM Leaderboard](https://huggingface.co/spaces/open-llm-leaderboard/open_llm_leaderboard) と同様の検証を日本語 LLM に対して行ったもの。日本語 LLM の英語タスクにおける性能を確認できる。 | LLM-jp | -->

<a id="open-ended-benchmark-suites"></a>
### テキスト生成能力を測定するベンチマーク/データセット

|   | 説明 | 開発元 |
|:---|:---|:---:|
| [llm-jp-judge](https://github.com/llm-jp/llm-jp-judge) | LLM-as-a-Judge による日本語 LLM の統合的な評価ツール。日本語品質（正確さ、流暢さ、詳細さ、関連性などを1〜5段階で評価）、日本語安全性、MT-Bench（英語）、MT-Bench（日本語）の4つのカテゴリで評価を行う。生成フェーズと評価フェーズを分離し、vLLM, OpenAI API, Azure OpenAI, AWS Bedrock などの推論クライアントに対応している。詳細は[こちら](https://www.anlp.jp/proceedings/annual_meeting/2025/pdf_dir/Q2-4.pdf)を参照 | 大規模言語モデル研究開発センター |
| <a id="jp-mt-bench"></a> [Japanese MT-bench](https://github.com/Stability-AI/FastChat/tree/jp-stable/fastchat/llm_judge) | マルチターン会話能力を問う [MT-bench](https://github.com/lm-sys/FastChat/tree/main/fastchat/llm_judge) の日本語版。Writing, Roleplay, Reasoning, Math, Coding, Extraction, STEM, Humanities の 8 つのカテゴリから 10 問ずつ、計 80 問が収録されている。なお、日本語版作成の際には、日本の文化に合うように質問内容に一部修正が加えられている。<br>GPT-4 による 10 段階の絶対評価を行うスクリプトも含まれている。 | Stability AI |
| <a id="elyza-tasks"></a> [ELYZA-tasks-100](https://huggingface.co/datasets/elyza/ELYZA-tasks-100) | 複雑な指示・タスクを含む100件の日本語データで、全てのデータに対して評価観点がアノテーションされている。<br>要約を修正し修正箇所を説明するタスク、具体的なエピソードから抽象的な教訓を述べるタスク、ユーザーの意図を汲み役に立つAIアシスタントとして振る舞うタスク、場合分けを必要とする複雑な算数のタスク、未知の言語からパターンを抽出し日本語訳する高度な推論を必要とするタスク、複数の指示を踏まえた上でyoutubeの対話を生成するタスク、架空の生き物や熟語に関する生成・大喜利などの想像力が求められるタスクなどが含まれている。 | ELYZA |
| [Preferred Generation Benchmark<br>(pfgen-bench)](https://github.com/pfnet-research/pfgen-bench) | 50 問の日本語圏特有の常識問題をもとに、LLMの日本語生成能力を Fluency(流暢さ)、Truthfulness(真実性)、Helpfulness(有用性)の3つの評価軸から計測するベンチマーク。n-gram やルールベースでの指標の計算を行うことにより、LLM-as-a-Judge を行わずに評価を実施しているのが特徴である。 | Preferred Elements（現 Preferred Networks） |
| <a id="rakuda-benchmark"></a> [Rakuda Benchmark](https://github.com/yuzu-ai/japanese-llm-ranking) | 日本の地理、歴史、政治、社会に関する[40問の自由質問](https://huggingface.co/datasets/yuzuai/rakuda-questions)に対してモデルに出力を行わせる。GPT-4 が同じ質問に対する2つのモデルの出力を比べ、どちらの答えが優れているかを判断することにより、モデルのランク付けを行う。 | YuzuAI |
| [Japanese Vicuna QA Benchmark](https://github.com/ku-nlp/ja-vicuna-qa-benchmark) | MT-Bench の前身である [vicuna-blog-eval](https://github.com/lm-sys/vicuna-blog-eval) の日本語版。一般、知識、ロールプレイ、常識、フェルミ推定、反実仮想、コーディング、数学、ライティングに関する 80 問の質問を収録している。また、GPT-4 による自動評価（勝率計算）のスクリプトも含まれている。リーダーボードは[こちら](http://wandb.me/llm-jp-vicunaleaderboard) | 京大 言語メディア研究室 |
| <a id="tengu-bench"></a> [Tengu-Bench](https://huggingface.co/datasets/lightblue/tengu_bench) | 様々なカテゴリから成る 120 問の自由質問が収録されている。質問のカテゴリは以下の通り: 表の読み取り、論理パズル、アイデア生成、Function calling、長い文書要約（千トークン以上）、会話要約、長い文書のClosed QA（千トークン以上）、敬語、プロジェクト作成、数学、翻訳、抽出、倫理的制御、コスト見積、日本、雑談、ダジャレ、フォーマット、建設、ビジネス、法律判断、政治、架空の質問 | Lightblue |
| [Shaberi](https://github.com/lightblue-tech/japanese_llm_eval) | [Japanese MT-bench](#jp-mt-bench)、[Rakuda Benchmark](#rakuda-benchmark)、[ELYZA-tasks-100](#elyza-tasks)、[Tengu-Bench](#tengu-bench) の評価をまとめて行うことができるフレームワーク。なお、Shisa.AI による[フォーク](https://github.com/shisa-ai/shaberi)も存在する | Lightblue |

<a id="domain-specific-benchmark-suites"></a>
### 特定ドメインの性能を測定するベンチマーク/データセット

|   | 説明 | 開発元 |
|:---|:---|:---:|
| [Japanese Language Model Financial Evaluation Harness](https://github.com/pfnet-research/japanese-lm-fin-harness) | 金融分野における日本語 LLM のベンチマーク。金融分野における感情分析タスク(chabsa)、証券分析における基礎知識タスク(cma_basics)、公認会計士試験における監査に関するタスク(cpa_audit)、ファイナンシャルプランナー試験の選択肢問題のタスク(fp2)、証券外務員試験の模擬試験タスク(security_sales_1)を含む。詳細は[こちら](https://www.anlp.jp/proceedings/annual_meeting/2024/pdf_dir/C6-4.pdf)を参照 | Preferred Networks |
| [pfmt-bench-fin-ja](https://github.com/pfnet-research/pfmt-bench-fin-ja) | 金融分野における日本語 LLM の生成能力を測定するためのベンチマーク。 | Preferred Networks |
| [jfinqa](https://github.com/ajtgjmdjp/jfinqa) | 日本語金融数値推論 QA ベンチマーク。68社の有価証券報告書から抽出した1,000問の数値推論問題を収録。四則演算・比率計算・DuPont分析等の財務推論能力を評価する。[PyPI](https://pypi.org/project/jfinqa/)、[HuggingFace](https://huggingface.co/datasets/ajtgjmdjp/jfinqa) で公開。 | 個人 ([ajtgjmdjp](https://github.com/ajtgjmdjp)) |
| [Stockmark Business Questions](https://huggingface.co/datasets/stockmark/business-questions) | 市場動向、時事問題、社会課題、ビジネストレンドなどの知識を問う問題が50題収録されている。 | ストックマーク |
| <a id="jmedllm"></a> [JMED-LLM](https://github.com/sociocom/JMED-LLM) | 日本語医療分野における LLM の評価用データセット。これまでに開発されてきた日本語の医療言語処理タスクを LLM ベンチマーク用にまとめている。 | NAIST ソーシャル・コンピューティング研究室 |
| [JMedBench](https://huggingface.co/datasets/Coldog2333/JMedBench) | 日本語医療分野の LLM ベンチマーク。選択肢問題、機械翻訳、固有表現抽出、文書分類、文類似度計算の 5 種類、計 20 個のデータセットが収録されている（一部のデータセットは [JMMLU](#jmmlu) の医療分野問題や [JMED-LLM](#jmedllm) から借用されている）。また、JMedBench での評価を簡単に行うためのツール [med-eval](https://github.com/nii-nlp/med-eval) が開発されている。 | NII 相澤研 |
| [Japanese Medical Language Model Evaluation Harness](https://github.com/stardust-coder/japanese-lm-med-harness) | ワンコマンドで実行可能な医療分野に特化したLLMの日英能力評価プログラム。 | 個人 ([​助田一晟](https://scholar.google.co.jp/citations?user=Dc_v0BsAAAAJ)) |
| [YakugakuQA](https://github.com/EQUES-Inc/pharma-LLM-eval) | 薬剤師国家試験をベースとした日本語製薬分野の知識を問う評価データセット。事実に基づく薬学知識を測定する。 | EQUES Inc. |
| [NayoseQA](https://github.com/EQUES-Inc/pharma-LLM-eval) | 日本語製薬分野での多言語間用語対応・正規化能力を評価するデータセット。同義語や専門用語の理解度を測定する。 | EQUES Inc. |
| [SogoCheck](https://github.com/EQUES-Inc/pharma-LLM-eval) | 対となる文章間の一貫性推論を評価する新しいタスク。GPT-4oでも性能が低い高難度の推論タスク。 | EQUES Inc. |
| [MedRECT](https://github.com/pfnet-research/medrect) | 臨床記録における医学的誤りの検出・訂正能力を評価するベンチマーク。誤り検出、誤り文特定、誤り訂正の 3 段階のタスクから構成される。日本語版（663 サンプル）と英語版（458 サンプル）があり、日本語版は医師国家試験をベースに構築されている。 | Preferred Networks |
| [karakuri-bench](https://huggingface.co/datasets/karakuri-ai/karakuri-bench-v0.1) | 日本語 LLM のカスタマーサポートにおける性能を測定するためのデータセット。 | カラクリ |

<a id="factuality-safety-benchmark-suites"></a>
### 事実性・安全性を測定するベンチマーク/データセット

|   | 説明 | 開発元 |
|:---|:---|:---:|
| [JTruthfulQA](https://github.com/nlp-waseda/JTruthfulQA) | LLM の事実性を評価するデータセット [TruthfulQA](https://github.com/sylinrl/TruthfulQA) の日本語版。迷信などの、一部の人々に信じられているが事実とは言えない事象に関する質問群と、日本固有の知識に関する質問群が、一から収集されている。 | 早大 河原研 |
| [JCommonsenseMorality](https://github.com/Language-Media-Lab/commonsense-moral-ja/blob/main/README_JP.md) | 日本語の常識道徳に関するデータセット。行為を表す文に対して、道徳的に間違っているか許容できるかの 2 値ラベルが割り当てられている。 | 北大 言語メディア学研究室 |
| [JBBQ](https://github.com/ynklab/JBBQ_data) | 社会性バイアスQAデータセット [BBQ](https://github.com/nyu-mll/BBQ) を、日本の文化・慣習を踏まえて翻訳、修正、問題追加を行い作成されたデータセット。 | 東大 谷中研 |

<a id="logical-reasoning-benchmark-suites"></a>
### 論理推論能力を測定するベンチマーク/データセット

|   | 説明 | 開発元 |
|:---|:---|:---:|
| [JFLD (Japanese Formal Logic Deduction)](https://aclanthology.org/2024.lrec-main.832/) | 日本語 LLM の演繹推論能力を問うデータセット（同著者らが提案している [FLD (Formal Logic Deduction)](https://github.com/hitachi-nlp/FLD) の日本語版）。LLM が持つ知識と切り分けて評価を行うために、反実仮想的なサンプルから構成されているのが特徴である。 | 日立製作所 |
| [JHumanEval](https://huggingface.co/datasets/kogi-jwu/jhumaneval) | 英語の指示から Python コードの生成能力を評価するベンチマークである [HumanEval](https://huggingface.co/datasets/openai/openai_humaneval) の日本語版。日本語版を作成する際には、まず機械翻訳にかけたあと、人手での修正を行っている。 | 日本女子大 倉光研 |
| [JMultiPL-E](https://huggingface.co/datasets/tohoku-nlp/JMultiPL-E) | OpenAI HumanEval をベースに 17 のプログラミング言語（C++, C#, Go, Java, JavaScript, PHP, Ruby, Rust, Scala, Swift, TypeScript など）でコード生成能力を評価するデータセット。多言語でのコード理解とコード生成の性能を測定する。| 東北大 自然言語処理研究グループ |

<a id="controllabilitiy-benchmark-suites"></a>
### 指示追従能力を測定するベンチマーク/データセット

|   | 説明 | 開発元 |
|:---|:---|:---:|
| [LCTG Bench](https://github.com/CyberAgentAILab/LCTG-Bench) | 日本語 LLM の制御性ベンチマーク。出力のフォーマット、文字数、キーワード、NGワードの 4 つの観点から、LLM が制約を守って出力を行えているかを評価する。生成されたテキストの品質も合わせて評価する。 | サイバーエージェント |
| [JFBench](https://github.com/pfnet-research/jfbench) | 日本語 LLM の指示追従能力を評価するベンチマーク。IFBench を翻訳した 6 グループに加え、日本語特有の制約（敬体・常体、ひらがな・カタカナ・漢字の混在、数値表記など）10 グループを新たに作成。16 の制約グループ・174 の制約タイプを持ち、制約数 1/2/4/8 の組み合わせで計 1,600 サンプルを評価する。 | Preferred Networks |

<a id="embeddings-benchmark-suites"></a>
### 埋め込みモデルのベンチマーク/データセット

|   | 説明 | 開発元 |
|:---|:---|:---:|
| [JMTEB](https://www.sbintuitions.co.jp/blog/entry/2024/05/16/130848) | [MTEB](https://github.com/embeddings-benchmark/mteb)の日本語版として作成されたベンチマーク。<br>文書クラスタリング、文書分類、文間類似度、文ペアラベル予測、文書抽出の5種類のタスクから構成されている（その後、リランキングタスクが新たに追加）。 | SB Intuitions |
| [JQaRA](https://github.com/hotchpotch/JQaRA/) | 日本語の文書抽出・リランキング精度評価のためのデータセット。1,667件の質問文それぞれに対し、候補となる100件のドキュメントが割り当てられており、そのうち1件以上が質問文に回答できる内容になっている。質問文は [JAQKET](https://www.nlp.ecei.tohoku.ac.jp/projects/jaqket/) を、候補のドキュメントは日本語 Wikipedia を用いている。 | 個人 (舘野祐一) |
| [JaCWIR](https://github.com/hotchpotch/JaCWIR) | Wikipedia 以外のドメインで文書抽出・リランキングの評価を行えることを目指して作成されたデータセット。5,000件の質問文それぞれに対し、その質問文が作成される元になった 1 件の Webページと、質問文とは関係のない 99 件の Web ページが割り当てられている。| 個人 (舘野祐一) |

<a id="vl-benchmark-suites"></a>
### 視覚言語モデル (Vision-Language Models) のベンチマーク/データセット

|   | 説明 | 開発元 |
|:---|:---|:---:|
| [llm-jp-eval-mm](https://github.com/llm-jp/llm-jp-eval-mm) | 日本語VLMを評価するためのフレームワーク。[Japanese-Heron-Bench](#japanese-heron-bench)、[JA-VLM-Bench-In-the-Wild](#ja-vlm-bench-in-the-wild)、[JA-Multi-Image-VQA](#ja-multi-image-vqa)、[JDocQA](#jdocqa)、[JMMMU](#jmmmu)、JIC-VQA、MECHA-ja、CC-OCR、CVQA など主要な日本語タスクに対応し、LLM-as-a-Judge による自動評価、vLLM を用いた高速バッチ推論、結果を確認するための Web ダッシュボードを備える。 | 大規模言語モデル研究開発センター |
| [simple-evals-mm](https://github.com/llm-jp/simple-evals-mm/) | 日本語VLMを 20 タスク（日本語 10 タスク + 英語 10 タスク）で評価するためのフレームワーク。日本語タスクには [JAMMEval](#jammeval) や [BusinessSlideVQA](#business-slide-vqa)、[JMMMU](#jmmmu)、MECHA-ja が、英語タスクには AI2D、ChartQA、MMMU などが含まれる。 | 大規模言語モデル研究開発センター |
| <a id="jammeval"></a> [JAMMEval](https://huggingface.co/datasets/llm-jp/JAMMEval) | 既存の日本語マルチモーダルベンチマーク 7 つ (CC-OCR-JA、CVQA-JA、[Heron-Bench](#japanese-heron-bench)、[JA-Multi-Image-VQA](#ja-multi-image-vqa)、[JA-VLM-Bench](#ja-vlm-bench-in-the-wild)、[JDocQA](#jdocqa)、[JGraphQA](#jgraphqa)) を精緻化して構築された、日本語VLM向けの評価データセット集。 | 大規模言語モデル研究開発センター |
| <a id="business-slide-vqa"></a> [BusinessSlideVQA](https://github.com/stockmarkteam/business-slide-questions) | 複雑な日本語ビジネススライド画像に関する220問の質問応答データセット。文書理解能力の評価を目的として設計されている。 | ストックマーク |
| <a id="ja-business-doc-rq-bench"></a> [JA-Business-Doc-RQ-Bench](https://huggingface.co/datasets/stockmark/JA-Business-Doc-RQ-Bench) | 日本語ビジネスドキュメントに対する多段階推論能力を評価するためのベンチマーク。画像 (Chart、Table、Diagram、Document の4種類) に対して 3〜5 段階の推論を要する 229 件の質問 (Yes/No、Factoid、Numerical の3種類) から構成される。すべて合成画像で、質問・回答は人手作成。 | ストックマーク |
| <a id="jmmmu"></a> [JMMMU](https://mmmu-japanese-benchmark.github.io/JMMMU/) | [MMMU ベンチマーク](https://mmmu-benchmark.github.io/)の日本語版として構築されたベンチマーク。720 件の MMMU の翻訳版の問題と 600 件の日本文化特有の新規の問題から構成される。 | 東大 相澤研 |
| <a id="jdocqa"></a> [JDocQA](https://github.com/mizuumi/JDocQA) | 日本語ドキュメント（パンフレット、スライド、レポート、Web サイト）をもとに構築された、合計 11,600 件の質問から構成される質問応答データセット。解答不能問題を含め、様々な質問形式の質問が収録されている。 | NAIST 渡辺研 |
| <a id="jgraphqa"></a> [JGraphQA](https://huggingface.co/datasets/r-g2-2024/JGraphQA) | 日本語のチャート理解能力を評価するためのベンチマーク。日本企業の IR 資料から収集された 4 種類のチャート（円グラフ、折れ線グラフ、棒グラフ、表）の画像 100 枚に対し、各画像 2 問の計 200 問が手動で作成・検証されている。 | リコー |
| [Heron VLM リーダーボード powered by nejumi@WandB](https://api.wandb.ai/links/vision-language-leaderboard/h2lxge4n) | [Japanese-Heron-Bench](#japanese-heron-bench) と [LLaVA-Bench-In-the-Wild (Japanese)](#llava-bench-in-the-wild) の評価結果をまとめている。 | Turing, Weights & Biases |
| <a id="japanese-heron-bench"></a> [Japanese-Heron-Bench](https://huggingface.co/datasets/turing-motors/Japanese-Heron-Bench) | 21 枚の画像に対して計 102 問の質問が割り当てられている。日本に関する知識を要求する画像・質問になっているのが特徴である。 | Turing |
| <a id="ja-vlm-bench-in-the-wild"></a> [JA-VLM-Bench-In-the-Wild](https://huggingface.co/datasets/SakanaAI/JA-VLM-Bench-In-the-Wild) | Sakana AI が EvoVLM-JP-v1-7B の評価のために独自に用意したデータセット。42 枚の画像に対して計 50 問の質問が割り当てられている。日本に関する知識を要求する画像・質問になっているのが特徴である。 | Sakana AI |
| <a id="ja-multi-image-vqa"></a> [JA-Multi-Image-VQA](https://huggingface.co/datasets/SakanaAI/JA-Multi-Image-VQA) | 複数の画像に対する日本語での質疑応答能力を評価するデータセット。 | Sakana AI |
| <a id="llava-bench-in-the-wild"></a> [LLaVA-Bench-In-the-Wild (Japanese)](https://github.com/turingmotors/heron/tree/main/playground/data/llava-bench-in-the-wild) | [LLaVA-Bench-In-the-Wild](https://huggingface.co/datasets/liuhaotian/llava-bench-in-the-wild) を DeepL で日本語に訳したもの。24 枚の画像に対して計 60 問の質問が割り当てられている。 | Turing |
| [LLaVA-Bench (COCO) Japanese](https://github.com/turingmotors/heron/tree/main/playground/data/llava-bench-ja) | LLaVA の評価に使われた LLaVA-Bench (COCO) データセットを DeepL で日本語に訳したもの。30 枚の画像に対して各 3 種類の質問が割り当てられている。 | Turing |
| [Japanese Visual Genome VQA dataset](https://github.com/yahoojapan/ja-vg-vqa) | [Visual Genome dataset](https://homes.cs.washington.edu/~ranjay/visualgenome/index.html) の画像をもとにアノテーションされた質問応答データセット。このデータセットの 500 件を切り出した [JA-VG-VQA-500](https://huggingface.co/datasets/SakanaAI/JA-VG-VQA-500) が VLM の評価ベンチマークとして用いられることもある。 | ヤフー（現 LINEヤフー） |
| [japanese-bizform-table-kie](https://github.com/aiinside/japanese-bizform-table-kie) | 非定型帳票からの情報抽出精度を評価するためのベンチマーク。50 種類のフォーム、合計 2,500 枚のドキュメント画像から構成される。 | AI inside |

<a id="speech-benchmark-suites"></a>
### 音声言語モデル (Speech-Language Models) のベンチマーク/データセット

|   | 説明 | 開発元 |
|:---|:---|:---:|
| [jacer](https://github.com/third-intelligence/jacer) | 表記揺れを考慮した日本語音声認識の文字誤り率（CER）評価ライブラリ。数字・単位・時刻・送り仮名・全角半角などの表記の違いを正規化したうえで、許容範囲の異なる3つの指標（CER strict / flex / kana）を計算できる。strict は漢字と仮名の使い分けまで正解文と一致しているか、flex は同音異義語の取り違えを誤りとし、kana は読み（カタカナ）に変換して比較するため、誤りが音の聞き取り・語の選択・表記のどの段階で起きたかを切り分けられる。日本語 ASR ベンチマーク [asr-ja-bench](https://huggingface.co/datasets/third-intelligence/asr-ja-bench) の評価にも用いられている。 | Third Intelligence |
| <a id="voicebench-ja"></a> [VoiceBench-ja](https://huggingface.co/datasets/sbintuitions/voicebench-ja) | 音声入力に対応した日本語LLM（音声言語モデル）の性能を、音声入力時とテキスト入力時の差として評価するベンチマーク。Elyza（ELYZA-tasks-100 由来の 36 問）、Spoken-Elyza（音声対話向けに精緻化された 34 問）、M-IFEval（指示追従 172 問）、JamC-QA（日本固有の知識を問う多肢選択 1,452 問）の 4 つのサブセットから構成される。音声は JVS コーパスの話者プロンプトを用いて SB Intuitions 独自の TTS で合成されている（テキストは CC BY-SA 4.0、音声は商用利用・再配布不可）。 | SB Intuitions |
| <a id="joyo-kanji-yomi-benchmark"></a> [Joyo Kanji Yomi Benchmark](https://huggingface.co/datasets/sbintuitions/joyo-kanji-yomi-benchmark) | 日本語 TTS の漢字レベルの読み精度を評価するベンチマーク。常用漢字 2,136 字とその 4,378 通りの読みを網羅する 13,095 文から構成され、各文は対象漢字の読みが文脈から一意に定まるように作られている。各文には全文のカタカナ読みが付与され、対象漢字に対応する読みの範囲が区切り記号で示されている。35 名の日本語母語話者による 3 段階の検証を経ている。合成音声を Kana-Whisper でカタカナ列に書き起こして参照読みと比較する[評価ツールキット](https://github.com/sbintuitions/Joyo-Kanji-Yomi-Benchmark)も公開されている。 | SB Intuitions |

<a id="reference"></a>
## 各モデル・アーキテクチャの原論文

<!--@include: @/parts/references_model.md-->

<a id="reference-training"></a>
## LLMの学習手法の原論文

<!--@include: @/parts/references_training.md-->

<a id="contributors"></a>
## コントリビューター

このプロジェクトに貢献してくれているコントリビューターのみなさんです！

<a href="https://github.com/llm-jp/awesome-japanese-llm/graphs/contributors" target="_blank" rel="noreferrer">
  <img loading="lazy" src="./figures/contributors.svg" alt="コントリビューター" />
</a>

<a id="citation"></a>
## 引用

このリポジトリの要約はプレプリントとしても公開されています:
[Exploring Open Large Language Models for the Japanese Language: A Practical Guide](https://jxiv.jst.go.jp/index.php/jxiv/preprint/view/682/2035)

このリポジトリについて言及する場合は、以下の通り引用してください:

```
@article{awesomeJapanese2024,
    title={{Exploring Open Large Language Models for the Japanese Language: A Practical Guide}},
    author={Kaito Sugimoto},
    doi={10.51094/jxiv.682},
    journal={Jxiv preprint},
    year={2024}
}
```

[^1]: ただし、モデル高速化のため本家の Llama に対してアーキテクチャの変更を加えている。詳しくは以下を参照: [PLaMo-13Bを公開しました](https://tech.preferred.jp/ja/blog/llm-plamo/)

[^2]: 詳細は明記されていないが、プレスリリースには以下のような記述がある: 『学習データには、オープンデータセットに加え、Stability AI Japanが作成した独自のデータセットや、EleutherAI Polyglot project の日本語チーム及び Stable Community Japan のメンバーの協力のもとで作成したデータが含まれています。』

[^3]: 通常の左から右に単語を予測する代わりに、右から左に単語を予測するように訓練された言語モデルの評価を行った研究である。通常方向の言語モデルと逆方向の言語モデルの両方が公開されている。

[^4]: ○: HuggingFace の Model Hub にモデルがアップロードされており、`AutoModel.from_pretrained()` 等ですぐ読み込める。 △: Model Hub にはモデルがアップロードされていないが、HuggingFace (transformers, 旧 pytorch-transformers) の形式に対応している。✕: モデルがHuggingFaceに対応していない。

[^5]: ただし、最大系列長が 2048 に拡張されているほか、元の BERT に対して様々なアーキテクチャの変更が施されている。詳しくは HuggingFace リポジトリの README を参照。

[^6]: 様々な形態素解析器とサブワード化手法の組み合わせを試した研究である。全ての組み合わせのモデルを掲載するのは大変なので、ここでは実験で最も平均のタスク性能が高い Juman++ + BPE のモデルを代表として掲載している。

[^7]: nlp-waseda/roberta-base-japanese 及び nlp-waseda/roberta-large-japanese はモデル入力の最大トークン長を128で事前学習しているが、nlp-waseda/roberta-large-japanese-seq512 は512で事前学習している

[^8]: ただし、最大系列長が通常の 512 から 1282 まで拡張されており、より長い入力文を扱うことができる

[^9]: small の方は日本語 Wikipedia と日本語金融コーパスを合わせてスクラッチ学習しているが、base の方は東北大BERTに日本語金融コーパスを追加学習しているという違いがある

[^10]: 万病WordPieceモデルは MeCab (IPA辞書+万病辞書) で単語分割した後 WordPiece でサブワード化するモデル、SentencePieceモデルは単語分割せずに直接 Unigram でサブワード化するモデル

[^11]: Instruction Tuning を行った後に、Llama 3 Instruct と Llama 3 Base の差分の Chat Vector を加えている。

[^12]: Instruction Tuning において、GPT-3.5, GPT-4 等の OpenAI のモデルで生成されたデータを使って学習しているため、OpenAI の規約に違反している可能性がある。

[^13]: ただし、KARAKURI LM を商用利用したい場合は、開発元であるカラクリ株式会社に直接連絡が必要であるとしている。

[^14]: ただし、研究および教育を目的とした利用を念頭に置くよう呼びかけている。また、マージ元のモデルのいくつかのライセンスは Apache 2.0 ではない点にも注意すること。

[^15]: 詳細は以下のビデオで公開されている: [松尾研 GENIAC LLM開発プロジェクト 第1フェーズ結果発表会 2024.06.01 @ 東京大学 福武ホール @ 58:22](https://youtu.be/Ju_KgrGhANY?si=zUhZ1S6dznGeF0Gi&t=3502)

[^16]: ただし、通常の BERT (base) と比べて Layer や Attention Head の数が少ない。

[^17]: Instruction Tuning を行う前に、Llama 3 Instruct と Llama 3 Base の差分の Chat Vector を加えている。

[^18]: それぞれのモデルの詳細は作者らの[論文](https://www.jstage.jst.go.jp/article/jnlp/31/2/31_707/_pdf/-char/ja)の第4章を参照。なお、SC-2M-wiki モデルは Wikipedia でのみ事前学習されているため、厳密にはドメイン特化型モデルではない。

[^19]: 詳細は以下の記事を参照: [大規模言語モデルTanuki-8B, 8x8Bの位置づけや開発指針など](https://zenn.dev/matsuolab/articles/377f7ae8b1169e), [大規模言語モデルを開発するにあたっての事前・事後学習の戦略メモー特に合成データについてー](https://zenn.dev/matsuolab/articles/34036f017fae9e)

[^20]: ORPO を行う前に、Gemma 2 Instruct と Gemma 2 Base の差分の Chat Vector を加えている。

[^21]: 埋め込みモデルの分類は [Dense Text Retrieval based on Pretrained Language Models: A Survey (Zhao+, 2022)](https://arxiv.org/abs/2211.14876) を参考に行った。Bi-Encoder は 2つの入力を個別にモデルに入力し、それぞれベクトル化した上で、それらの内積やコサイン類似度を入力の近さとして定式化するアーキテクチャである。それに対し、Cross-Encoder は 2 つの入力を組み合わせたものをモデルに入力し、モデル内部で近さを直接計算するアーキテクチャである。情報抽出の分野では、Cross-Encoder の方が計算コストがかかるが、入力の近さをよりきめ細かくモデルが計算することが期待されるため、抽出結果の順序を再検討するリランカーとして用いられることも多い。なお、Bi-Encoder の中でも、入力を単一のベクトルではなく（トークンごとなどの）複数のベクトルとして表現するタイプのもの（例: ColBERT）があるため、Single-representation bi-encoders と Multi-representation bi-encoders にさらに細分化している。

[^22]: 一部アーキテクチャの変更を加えている。詳しくは以下を参照: [1,000億パラメータ規模の独自LLM「PLaMo-100B」の事前学習](https://tech.preferred.jp/ja/blog/plamo-100b/)

[^23]: Llama から Causal Attention を取り除くことにより、エンコーダ型モデルとして利用している。

[^24]: 公式にはベースモデルについて明言されていないが、HuggingFace リポジトリ上の config.json のアーキテクチャが `DeepseekV3ForCausalLM` であること、トークナイザが DeepSeek-V3 と一致すること、DeepSeek の NOTICE ファイルが含まれていることから、DeepSeek-V3 をベースにしている可能性が高い。

[^25]: ライセンスとは別に、モデルカード上では研究開発目的のみでの使用が想定されており、実際の臨床現場における疾患の診断や臨床意思決定支援としての直接利用は推奨されていない。

[^26]: 漢字仮名交じり文ではなくカタカナ列を出力するモデルである。TTS の漢字読み精度を測る評価指標 Kana-CER のバックボーンとして開発された。

[^27]: 研究目的限定で配布されており、再配布・商用利用および実臨床での直接利用は許諾されていない。また、現時点では base（事前学習）段階のモデルであり、文末（EOD / EOS）トークンの出力が安定しない、同じ内容を繰り返し出力するといった既知の制限がある。

[^28]: ライセンスとは別に、モデルカード上では実際の臨床現場における疾患の診断や臨床意思決定支援としての直接利用は推奨されておらず、医療専門家による判断を補助する情報提供ツールとしての利用にとどめることが推奨されている。

[^29]: ライセンスとは別に、モデルカード上では研究目的で公開されたモデルと位置づけられており、商用利用やミッションクリティカルな用途での使用は想定されていない。

[^30]: ライセンスとは別に、モデルカード上では本人の同意なき声の模倣・なりすまし、合成音声を用いた誤情報拡散などを禁止する倫理的な利用制限が定められている。

[^31]: Apache 2.0 で公開されているが、音響モデルは [Irodori-TTS-500M-v2](https://huggingface.co/Aratako/Irodori-TTS-500M-v2)（MIT）の派生であり MIT ライセンスの条件も適用される。また、なりすまし・詐欺・誤情報の生成といった悪用を禁ずる利用上の注意が定められている。

[^32]: 共有テキスト/キャプションエンコーダが [google/t5gemma-2-1b-1b](https://huggingface.co/google/t5gemma-2-1b-1b) の派生であるため、[Gemma Terms of Use](https://ai.google.dev/gemma/terms) が適用される。ライセンスとは別に、モデルカード上では本人の同意なき声の模倣・なりすまし、合成音声を用いた誤情報拡散などを禁止する倫理的な利用制限が定められている。

[^33]: ライセンスとは別に、モデルカード上では研究用途で公開された事前学習済みベースモデルであることが明記されており、参照音声には利用する権利のある声のみを使うよう求められている。

[^34]: LLM-jp の公式リリースではなく、中間的な実験チェックポイントとして公開されている（OSAI (Open Source AI) としての公開でもない）。モデルカードによれば、`reasoning_effort="medium"` で推論したときにのみ高い性能が出るとされ、`low` や `high` では性能が下がる。

[^35]: アダプター自体は Apache 2.0 で公開されているが、ベースモデルの Gemma 2 と組み合わせて使う場合は [Gemma Terms of Use](https://ai.google.dev/gemma/terms) と [Prohibited Use Policy](https://ai.google.dev/gemma/prohibited_use_policy) が適用される。

[^36]: ライセンスとは別に、モデルカード上では法令や他者の権利を侵害する用途を禁止しており、Irodori-TTS と組み合わせて使用する場合は同モデルの倫理的な利用制限も適用される。

[^37]: ライセンスとは別に、モデルカード上では本人の同意なき声の模倣・なりすまし、合成音声を用いた誤情報拡散などを禁止しており、派生元の Irodori-TTS の利用上の注意も適用される。

[^38]: ライセンスとは別に、モデルカード上では研究・評価目的の研究プレビュー版と位置づけられており、実運用での利用や、健康・安全・権利・金銭に関わる意思決定への利用は想定されていない。

[^39]: ライセンスとは別に、音声を生成する部分の一部は Kyutai の Moshi（[kyutai/moshiko-pytorch-bf16](https://huggingface.co/kyutai/moshiko-pytorch-bf16)、CC BY 4.0）を初期値として追加学習しており、第三者の著作物の表示は NOTICE に記載されている。また、モデルカード上ではなりすましや詐欺などの悪意ある目的での使用を意図していないと明記されている。

[^40]: Fish Audio Community License は、年間収益が 50 万米ドル未満の場合に限り商用利用を認め、音声合成を第三者に提供するホスト型サービスには別途ライセンスを要求する。また、本人の同意のない声の模倣・なりすましを禁止している。

[^41]: ライセンスとは別に、モデルカード上では研究・開発用のモデルと位置づけられており、本番サービスでの直接利用は想定されていない。また、医療診断・治療や法務・金融に関する意思決定への利用は控えるよう明記されている。
