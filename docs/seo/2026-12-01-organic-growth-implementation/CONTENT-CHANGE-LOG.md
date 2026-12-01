# Content and AEO Change Log

## Implemented answer cluster

| Route | Change | Buyer next step / boundary |
|---|---|---|
| `/van-mdf/` | Added a concise MDF definition and one visible MDF-with-Melamine vs MFC comparison table separating core from shared decorative surface. | Confirm the exact product label or technical document; surface code alone does not establish core. |
| `/van-okal/` | Added a direct MFC definition on the mapped particleboard route and links to the comparison and MFC guidance. | Check the label/document for the exact product; no grade or moisture class is inferred. |
| `/van-mfc/` | Replaced the duplicate comparison table with a concise definition and practical selection details. | Share surface code, dimensions, thickness, quantity, grain direction, and edge requirements. |
| `/mdf-chong-am/` | Added a direct answer that green-core color alone cannot establish a technical moisture class or emissions level. | Verify the exact manufacturer, product line, and technical documentation. |
| `/catalogue/` | Clarified that a public code lookup shows catalogue information and does not confirm live stock; added buyer inputs for a useful inquiry. | Send the code, material, thickness, size, and quantity for confirmation. |

The route mapping follows the audit’s AEO question map: MDF/MFC comparison → `/van-mdf/`; MFC definition → `/van-okal/`; green-core moisture answer → `/mdf-chong-am/`. `/van-mfc/` remains a concise supporting answer and does not repeat the table. No new FAQ schema or unsupported supplier grade, stock, standard, price, or CNC capability claim was added.

The material definitions were checked against An Cường’s official product information, which identifies MFC as Melamine Faced Chipboard and describes its melamine-faced particleboard products ([official An Cường catalogue](https://ancuong.com/melamine/van-dam-phu-melamine.html), [An Cường annual report glossary](https://ancuong.com/pdf/bctn-2023-vie.pdf#page=5)). This is factual verification, not a claim that all supplier products share identical specifications.

## Presentation and verification

The existing material-page design and CTA placement were retained. Playwright initially found the wide Markdown table expanding the mobile content column to 546px at a 390px viewport. A single `min-w-0` correction lets the table scroll within its existing wrapper; the page itself remains 390px wide. Content tests passed 4/4; static build and generated output checks passed; mobile/desktop visual checks passed. The final repository E2E suite passed 111/111.

Screenshots of the paginated catalogue, mobile comparison, and Acrylic gallery are in `evidence/screenshots/`.

## GEO measurement limits

The retained baseline consists of 30 Vietnamese Google AI Mode prompts in one signed-in session with an IP-derived Ho Chi Minh City context: 29 answer UIs and one no-answer. Twenty-six later rechecks and four recovered initial rows had incomplete transcripts/source lists; the parser marked 21/30 source states unknown. Legacy-host URLs appeared in 11 saved answer-source rows and current-host URLs in four, with one overlap. These are session observations, not citation share. A single supplemental ChatGPT Search pilot mentioned the current host/local business; Gemini, Copilot, Perplexity, and Claude were not tested. The content changes improve answer clarity and route alignment, but no AI citation uplift is claimed.
