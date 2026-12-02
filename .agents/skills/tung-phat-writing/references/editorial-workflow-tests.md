# Editorial workflow test cases

These are instruction-following simulations using example requests and known repository routes. They validate routing and editorial quality through read-throughs; they do not measure search performance or guarantee rankings/citations. The extended unpublished article fixtures are in [`fixtures/`](../fixtures/README.md).

## Case 1 — New article

**Request:** “Viết bài so sánh MDF và MFC phủ Melamine cho người đang chọn ván nội thất.”

**Expected routing:** Modes A/B as needed, then C. Check existing article/material-guide routes and GSC query/page data. Sample relevant SERPs and log date and exact URLs; do not report tool order as actual rank. Clarify that MDF names a fibreboard core and that MFC/Melamine terminology depends on the cited manufacturer/source. Build a brief and outline around the buyer's comparison. Verify every technical statement against primary material/manufacturer references. Link only to current, relevant catalogue/material-guide/CNC/quote routes.

**Gate result:** PASS when no unsupported exact spec or brand claim is stated, outline answers the buying decision, sources are separated from publish copy, and FAQ/table/numbered headings are used only if useful. Example intent wording is a test prompt, not evidence of demand.

## Case 2 — Refresh existing article

**Request:** “Tối ưu bài đang có về mã màu An Cường; cập nhật thông tin và internal link.”

**Expected routing:** Mode D. Inspect the actual article, canonical, current catalogue/code data, existing query/page ownership, links, and publication conventions. For each mentioned code, verify exact brand, code, and finish from the current Tùng Phát dataset or manufacturer's catalogue. Compare current GSC queries only if a valid export is available. Mark missing values as unresolved and omit them from publish copy. Preserve URL/canonical/schema unless an evidence-based technical change is explicitly requested and fits site policy.

**Gate result:** PASS when the refresh plan identifies stale/verified/unverified claims, keeps or changes copy with a reason, links to live matching pages, and does not add FAQPage schema by default. A brand name alone does not validate any code.

## Case 3 — Cluster research

**Request:** “Nghiên cứu cluster cho MDF, MFC, ván phủ Melamine, và mã màu An Cường / Ba Thanh / Thanh Thùy.”

**Expected routing:** Mode A. Treat these as seeds. Label Planner/GSC data as available only if actually supplied or connected; otherwise mark volume not available. Separate learning/comparison intent from catalogue/code lookup and quote intent. Inspect existing routes and query/page evidence before proposing a URL. Keep each code paired with verified brand/source; do not create a page per code or brand without distinct buyer value and supporting data. Provide a cluster-to-URL map and explicit overlap notes.

**Gate result:** PASS when no volumes/ranks are fabricated, each cluster has one proposed owner or an explicit unresolved decision, and ideas are labelled hypotheses until validated.

## Editorial regression A — Refresh gỗ ghép thanh

Read [Fixture A](../fixtures/A-go-ghep-thanh-refresh.md) end to end. It rewrites the user-designated current page into a publish-copy section followed by a separate research ledger, image plan, and QA report. The sample is expected to follow the approved golden sample's clarity and depth without repeating its outline mechanically. Check natural topic headings, correct distinction between edge joining and finger joint, sourced claims, no unsupported species/product facts, useful application explanation, concise captions, real-image discovery from Vietnamese and international sources, and no forced links/CTA.

**Gate result:** PASS in this simulation. The draft's broad technical claims trace to the cited government/research sources; product-specific facts are absent. Image rights are still unverified because no image is licensed in this skills-only task.

## Editorial regression B — MDF chống ẩm

Read [Fixture B](../fixtures/B-mdf-chong-am.md). It contains a content brief, flexible outline, image plan, and draft sufficient to inspect construction, classification, core/surface distinction, technical limits, and applications.

**Gate result:** PASS for editorial behavior. The draft does not turn ACC's benchmark statements into Tùng Phát product facts and avoids numeric specs; a production article would need current Tùng Phát/producer datasheets for any exact performance or SKU claims.

## Editorial regression C — CNC knowledge article

Read [Fixture C](../fixtures/C-chuan-bi-file-CNC.md). It must explain CAD/CAM, file formats, geometry, and downstream toolpath processing instead of becoming a quotation checklist.

**Gate result:** PASS. Autodesk's documentation supports the cited Fusion DXF export example; Tùng Phát acceptance formats, machine constraints, and capabilities are explicitly unverified and excluded from publish copy.

## Editorial regression D — Keyword research and topical cluster

Read [Fixture D](../fixtures/D-keyword-topical-cluster.md). Verify clusters for MDF, MFC, Melamine, An Cường/Ba Thanh/Thanh Thùy codes, and CNC have an intent hypothesis, candidate route, evidence state, and overlap gate.

**Gate result:** PASS. No volume/rank is fabricated. Existing routes are candidate owners to inspect, and An Cường code destination is explicitly left for validation.

## Editorial regression E — Negative examples

Read [Fixture E](../fixtures/E-negative-example-rewrites.md). The sample uses the user's answer-shaped headings, filler, internal instruction, forced link/CTA, defensive disclaimer, and developer caption as fixtures, and explains a natural editorial repair for each.

**Gate result:** PASS by human review of meaning and reader value; not by keyword matching.

## Quality comparison before/after

| Dimension | Before: current published negative benchmark and previous skill | After: updated skill plus fixture evidence | Manual review result |
|---|---|---|---|
| Factual grounding | Skill had source safety, but production example exposed research notes and image caveats in reader-facing copy; article facts needed refresh validation. | Source ledger is separate; A/B/C avoid unsupported Tùng Phát SKU, price, size, certification, or machine claims; unknown exact claims are omitted. | Improved; final accuracy still depends on current primary sources. |
| Intent match | CNC example user-identified as leaning toward file preparation/quote workflow. | Article fixtures explain material/technical knowledge; cluster fixture maps intents to current route candidates. | Improved; URL ownership must be rechecked with fresh GSC. |
| Brand/editorial voice | Prior skill was long and mixed research guardrails into copy; current negative page includes internal/editor notes. | Priority gives technical accuracy, usefulness and editorial quality before SEO/conversion; prose examples use direct Vietnamese trade explanation. | Improved in fixtures by human read-through. |
| Outline quality | Negative answer-shaped headings and one-size content patterns. | Topic-led headings, answer in body, flexible architecture; golden sample used as a calibration, not universal template. | Improved. |
| Internal links | Risk of link-only sentences and CTA insertion. | Links require contextual value and verified live destinations; fixture A does not force links. | Improved. |
| AEO readiness | Risk of putting answer in heading and repeating it below. | Supported direct answer in opening body passage; entities and context preserved. | Improved without promise of snippets/citations. |
| Duplicate prevention | Risk of splitting close variants into multiple pages. | Refresh-first URL ownership, query/page overlap, and cluster map; same intent kept under one candidate owner. | Improved; validate with actual GSC data before publishing. |
| Image quality/rights | Live negative example exposes asset notes in article; no enforced real-image plan. | Full brief requires real-image plan, original source and rights checks, concise captions, separate alt/manifest/credit; AI image and object-altering generation rejected. | Improved; no image asset licensed or integrated in this skill-only change. |

## Limitations

These are editorial fixtures, not a live GSC/Planner study, a production rewrite, or a technical test of Tùng Phát inventory. No image rights have been cleared because the task scope excludes production assets. Manual review can expose process failures but does not validate every domain-specific fact without current supplier or manufacturer documentation.

## Before / after review

| Quality dimension | Before: existing entrypoint on `main` | After: revised entrypoint + modules | Result |
|---|---|---|---|
| Factual grounding | Strong baseline: warned against invented product facts, but editorial research did not provide a claim/source/date ledger. | Explicit claim ledger, source hierarchy, date checked, and omit/confirm rule for price, thickness, code, origin, certificate, policy, stock, and service claims. | More traceable; still depends on available current sources. |
| Intent match | Identified intent, but left most editorial discovery and page ownership as prose guidance. | Four modes route intent to research, brief, article, or refresh; clusters map to one best-fit URL. | More operational; SERP remains sampled evidence. |
| Brand voice | Strong Tùng Phát-specific voice and human pass, but long entrypoint repeats some SEO/editorial guidance. | Short authoritative entrypoint retains buyer-first and trade-expert requirements; contextual Vietnamese edit module is progressive. | Lower instruction duplication; deeper voice examples are separately loaded. |
| Outline quality | Flexible article structure already present, with SERP study as a requirement. | Brief binds outline to intent, existing URL ownership, facts needed, links and buyer sequence; rejects fixed H2 word counts, numbering and FAQ defaults. | More flexible and reviewable. |
| Internal links | Calls for internal links but not a consistent URL ownership/overlap check across research modes. | Cluster map checks current URLs/GSC associations; links and CTA require live, intent-matched destinations. | Better duplicate prevention; current route inventory still needs inspection per task. |
| AEO readiness | Direct answers and standalone sections encouraged; no end-to-end passage/entity/link QA. | Direct supported answer passages, entity clarity, semantic coverage and extractability have explicit QA gates. | Better editorial readiness; no citation outcome promised. |
| Duplicate prevention | Asked not to copy competitors but did not make intent-to-URL ownership an end-to-end gate. | Existing URL/query-page check, one owner per intent, refresh-first review, and explicit cannibalization notes. | Stronger prevention; GSC unavailable means uncertainty must be reported. |
