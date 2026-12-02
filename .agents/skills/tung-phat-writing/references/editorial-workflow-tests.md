# Editorial workflow test cases

These are instruction-following simulations using example requests and known repository routes. They validate routing and guardrails; they do not measure search performance or guarantee rankings/citations.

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
