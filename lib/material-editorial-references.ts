export type MaterialEditorialReference = { title: string; publisher: string; url: string };

const materialEditorialReferences: Record<string, MaterialEditorialReference> = {
  "egger-fibreboard": {
    title: "Medium density fibreboard",
    publisher: "European Panel Federation",
    url: "https://europanels.org/the-wood-based-panel-industry/types-of-wood-based-panels-economic-impact/medium-density-fibreboard/",
  },
  "medite-mr": {
    title: "MEDITE MR technical data sheet",
    publisher: "MEDITE SMARTPLY",
    url: "https://medite-smartply.files.svdcdn.com/production/files/MEDITE-MR-Datasheet-V12-0224.pdf",
  },
  "egger-chipboard": {
    title: "Particleboard",
    publisher: "Composite Panel Association",
    url: "https://www.compositepanel.org/products/particleboard/",
  },
  "egger-melamine": {
    title: "Thermally fused laminates (TFL)",
    publisher: "Composite Panel Association",
    url: "https://www.compositepanel.org/products/decorative-surfaces/thermally-fused-laminates/",
  },
  "apa-plywood": {
    title: "Plywood",
    publisher: "APA – The Engineered Wood Association",
    url: "https://www.apawood.org/engineered-wood-products/plywood-osb/plywood/",
  },
  "cms-rubberwood": {
    title: "Wood Handbook: wood as an engineering material",
    publisher: "USDA Forest Products Laboratory",
    url: "https://research.fs.usda.gov/fpl/wood-handbook",
  },
  "cms-acacia": {
    title: "Wood Handbook: wood as an engineering material",
    publisher: "USDA Forest Products Laboratory",
    url: "https://research.fs.usda.gov/fpl/wood-handbook",
  },
  "wood-handbook": {
    title: "Wood Handbook: wood as an engineering material",
    publisher: "USDA Forest Products Laboratory",
    url: "https://research.fs.usda.gov/fpl/wood-handbook",
  },
  "wood-panel-dataholz": {
    title: "Solid wood panels: technical data sheet",
    publisher: "dataholz.eu",
    url: "https://www.dataholz.eu/fileadmin/dataholz/media/baustoffe/Datenblaetter_en/swp_en_01.pdf",
  },
  "egger-laminate": {
    title: "What types of laminate do you offer?",
    publisher: "EGGER",
    url: "https://support.egger.com/hc/en-us/articles/360016112674-What-types-of-laminate-do-you-offer",
  },
  "rehau-acrylic": {
    title: "RAUVISIO brilliant technical guide",
    publisher: "REHAU",
    url: "https://www.rehau.com/downloads/1195268/rauvisio-brilliant-technical-guide.pdf",
  },
  "thanh-thuy-veneer": {
    title: "Tấm veneer trong catalogue sản phẩm",
    publisher: "Thanh Thùy",
    url: "https://www.gothanhthuy.com/products/",
  },
  "thanh-thuy-pvc": {
    title: "Màng PET bóng và PVC Film",
    publisher: "Thanh Thùy",
    url: "https://www.gothanhthuy.com/products/pvc-film/pet-g/",
  },
  "palram-pvc": {
    title: "PALBOARD rigid PVC foam board",
    publisher: "Palram",
    url: "https://go.palram.com/palboard_en",
  },
  "rehau-edgeband": {
    title: "RAUKANTEX technical delivery specification",
    publisher: "REHAU",
    url: "https://www.rehau.com/downloads/650652/raukantex-technical-specification.pdf",
  },
};

export function resolveMaterialEditorialReferences(ids: readonly string[]): MaterialEditorialReference[] {
  const seenUrls = new Set<string>();
  return [...new Set(ids)].flatMap((id) => {
    const source = materialEditorialReferences[id];
    if (!source || seenUrls.has(source.url)) return [];
    seenUrls.add(source.url);
    return [source];
  });
}
