# Content rewrite log

Three articles were published in the production content registry at the time of review; all three were rewritten. The override layer preserves CMS identity, original publication date, slug, author, product/article relations and the current static Payload build flow. It changes only the article content and editorial metadata, updates `updatedAt` to 2026-12-02, and clears repeated FAQ copy where the article itself answers the questions. No CMS or production database was written.

| Route | Change | Evidence / visual treatment | Search intent |
| --- | --- | --- | --- |
| `/bai-viet/chuan-bi-file-cnc/` | Replaced intake checklist framing with a substantive guide to CAD vs CAM, formats, units/origin, layers, closed geometry, holes/slots, common errors, MDF and solid-wood panel considerations | Autodesk references; licensed CNC milling photograph; three original diagrams | Understand and prepare a CNC drawing; clarify limits of accepted file formats |
| `/bai-viet/go-ghep-la-gi/` | Rewrote around panel construction, edge-glued and finger-jointed methods, surface selection, alternatives, use and moisture movement | EN 13353 scope, dataholz and USDA; licensed panel photograph and original construction diagram | Learn what a solid wood panel is, how it is constructed and where constraints matter |
| `/bai-viet/mdf-thuong-va-chong-am/` | Reframed as a comparison of substrate, exposure class, surface and edge; added a single named manufacturer example with explicit limits | CPA MDF, particleboard and TFL; MEDITE MR product page and datasheet; licensed MDF photo and original diagram | Compare MDF types for an indoor application without assuming waterproof performance |

The new headlines, excerpts, SEO titles and descriptions are applied consistently to article detail metadata, article listing cards and homepage featured articles. Slugs and canonical routes remain unchanged. No FAQ schema is generated from the removed repeated FAQ block.
