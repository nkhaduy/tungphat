# Upstream review and attribution

## Source reviewed

- Project: [`ibangtam/skill-seo-co-ban`](https://github.com/ibangtam/skill-seo-co-ban)
- Upstream commit reviewed: `e501fb2a6097a3bba91ad15302207530525f2500`
- Review date: 2026-12-02
- Materials read: repository `README.md`, `LICENSE`, `tu-khoa-co-ban/SKILL.md`, `dan-y-co-ban/SKILL.md`, `viet-bai-co-ban/SKILL.md`, and both `viet-bai-co-ban/references/` files (`ho-so-thuong-hieu.md`, `loc-dau-van-may.md`).
- License: MIT, copyright (c) 2026 SEO Băng Tâm.

This Tùng Phát workflow was written for this repository and adapts selected methods; upstream skill files were not copied or installed as additional skills. Attribution and license reference are retained here. The upstream repository's MIT license permits reuse with its notice and permission text:

> MIT License. Copyright (c) 2026 SEO Băng Tâm. Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the “Software”), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions: The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software. THE SOFTWARE IS PROVIDED “AS IS”, WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.

Full license retained with this adaptation: [UPSTREAM-MIT-LICENSE.txt](UPSTREAM-MIT-LICENSE.txt). The same text is available as [`LICENSE` in the upstream repository](https://github.com/ibangtam/skill-seo-co-ban/blob/e501fb2a6097a3bba91ad15302207530525f2500/LICENSE).

## Keep / adapt / reject

| Upstream technique | Decision | Reason for Tùng Phát |
|---|---|---|
| Preserve GSC / Keyword Planner values and distinguish unavailable volume | **KEEP** | First-party evidence prevents invented demand and supports real buyer queries. |
| Expand seeds into Vietnamese question, product, comparison, location, and purchase variants | **ADAPT** | Useful discovery prompts, but qualify them with catalogue scope, buyer value, and observed evidence. A suggestion is not volume or demand proof. |
| Classify search intent and expected page type | **KEEP** | Prevents writing a blog when a catalogue, product, service, or quote route better serves the task. |
| Group by intent and SERP overlap; map one cluster to a destination | **ADAPT** | Keep overlap as evidence; remove universal numeric thresholds. Check existing Tùng Phát URLs and GSC query/page pairs before proposing pages. |
| Plan topical silos and internal links between informational and commercial pages | **ADAPT** | Use only where current routes and buyer journey support the connection; no mandatory silo or page count. |
| Inspect result pages and extract useful coverage gaps | **KEEP** | Supports intent-fit and differentiation when sources, access date, and observations are logged. |
| Treat search-tool ordering as approximate rather than verified rank | **KEEP** | Avoids claiming Google positions from an unverified result sample. |
| Compare coverage across a fixed number of competitor pages and use numeric mention thresholds | **REJECT** | Sample counts and thresholds do not prove what readers need; use a transparent evidence matrix and judgment instead. |
| Use brief fields, editor notes, source needs, entities, links, and a flexible H1/H2/H3 outline | **KEEP** | Makes the plan actionable while protecting fact grounding and buyer-first structure. |
| Model answers around reader questions and make key passages independently understandable | **ADAPT** | Useful for direct answers/AEO; no fixed 40–60 word rule for every introduction or heading. |
| Require fixed keyword placement, heading ratios, URL length, article word count, or article length relative to competitors | **REJECT** | These mechanical constraints can conflict with Vietnamese naturalness, existing URL ownership, and actual task scope. |
| Humanize Vietnamese using rhythm, specific language, and a phrase-pattern review | **ADAPT** | Keep as contextual editorial judgment; avoid treating a checklist or detector score as proof of human authorship. Never invent experience. |
| Require FAQ when competitors or a question-count threshold meet a quota | **REJECT** | Include only distinct, useful buyer questions; no FAQ or FAQPage schema by default. |
| Generate schema JSON-LD as part of every article workflow | **REJECT** | Schema follows current repository/site policy and belongs to the technical implementation; the skill must not create conflicting schema or FAQPage markup. |
| Numeric SEO self-score or pass threshold presented as a release decision | **ADAPT** | Optional editorial checklist/score can guide revision internally; no ranking, traffic, or AI-citation promise. Missing proof blocks a claim regardless of score. |
| Separate ready-to-publish content from source ledger and working notes | **KEEP** | Keeps editorial copy clean and makes review traceable. |
