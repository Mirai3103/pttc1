import { CHEMICAL_CATEGORIES, type ChemicalGroupId } from './chemicals';
import type { Lang, RfqCategory } from '../stores/siteStore';

export interface RfqCatalogEntry {
  id: string;
  category: RfqCategory;
  vi: string;
  en: string;
  legacyNames?: string[];
}

export interface ServiceLineItem {
  id: string;
  focusKey: 'cleaning' | 'catalyst' | 'belzona' | 'water' | 'heat-exchanger' | 'valves-pumps' | 'mech-elec' | 'lab-raw';
  side: 'service' | 'equip';
  viTitle: string;
  enTitle: string;
  viDesc: string;
  enDesc: string;
  rfqVi: string;
  rfqEn: string;
}

export const SULFUR_RFQ_ID = 'sulfur:bsr-995';
export const SERVICE_GENERAL_RFQ_ID = 'service:general';
export const EQUIP_GENERAL_RFQ_ID = 'equip:general';

export const SERVICE_LINES: ServiceLineItem[] = [
  {
    id: 'service:cleaning',
    focusKey: 'cleaning',
    side: 'service',
    viTitle: 'Làm sạch hóa chất & cơ khí',
    enTitle: 'Chemical & mechanical cleaning',
    viDesc: 'Tháp chưng cất, phân xưởng RFCC, thiết bị phản ứng Isomer hóa, đường ống và bồn bể.',
    enDesc: 'Distillation towers, RFCC units, isomerization reactors, pipelines, and storage tanks.',
    rfqVi: 'Dịch vụ làm sạch hóa chất & cơ khí (Tháp chưng cất, RFCC, đường ống, bồn bể)',
    rfqEn: 'Chemical & mechanical cleaning (Distillation towers, RFCC, pipelines, tanks)',
  },
  {
    id: 'service:catalyst',
    focusKey: 'catalyst',
    side: 'service',
    viTitle: 'Nạp & thay thế xúc tác',
    enTitle: 'Catalyst loading & changeout',
    viDesc: 'Thay xúc tác thiết bị phản ứng lọc dầu theo quy trình an toàn HSE.',
    enDesc: 'Reactor catalyst handling executed under refinery HSE procedures.',
    rfqVi: 'Dịch vụ nạp & thay thế xúc tác thiết bị phản ứng lọc dầu',
    rfqEn: 'Refinery reactor catalyst loading & changeout service',
  },
  {
    id: 'service:belzona',
    focusKey: 'belzona',
    side: 'service',
    viTitle: 'Chống ăn mòn & phục hồi (Belzona)',
    enTitle: 'Anti-corrosion & repair (Belzona)',
    viDesc: 'Bảo vệ chân đế bồn chứa bằng Belzona, phủ đường ống, sửa bơm và ống spool.',
    enDesc: 'Tank base protection with Belzona, pipeline coating, pump and spool repair.',
    rfqVi: 'Dịch vụ chống ăn mòn & phục hồi thiết bị bằng Belzona',
    rfqEn: 'Belzona anti-corrosion & equipment repair service',
  },
  {
    id: 'service:water',
    focusKey: 'water',
    side: 'service',
    viTitle: 'Tư vấn & vận hành xử lý nước',
    enTitle: 'Water & wastewater treatment services',
    viDesc: 'Nước thô, nước làm mát tuần hoàn, nước khử khoáng lò hơi và nước thải.',
    enDesc: 'Raw water, cooling loops, boiler demineralization, and effluent systems.',
    rfqVi: 'Dịch vụ tư vấn & vận hành xử lý nước / nước thải công nghiệp',
    rfqEn: 'Industrial water & wastewater treatment consulting & operation',
  },
];

export const EQUIP_LINES: ServiceLineItem[] = [
  {
    id: 'equip:heat-exchanger',
    focusKey: 'heat-exchanger',
    side: 'equip',
    viTitle: 'Trao đổi nhiệt & ổ trục',
    enTitle: 'Heat exchangers & bearings',
    viDesc: 'Cụm ống trao đổi nhiệt (Tube bundle), phụ tùng API Heat Transfer và ổ trục Michell Bearings Ltd.',
    enDesc: 'Tube bundles and parts from API Heat Transfer and Michell Bearings Ltd.',
    rfqVi: 'Thiết bị trao đổi nhiệt (API Heat Transfer) & Ổ trục (Michell Bearings)',
    rfqEn: 'Heat exchangers (API Heat Transfer) & Michell Bearings',
  },
  {
    id: 'equip:valves-pumps',
    focusKey: 'valves-pumps',
    side: 'equip',
    viTitle: 'Van, bơm & truyền động',
    enTitle: 'Valves, pumps & drives',
    viDesc: 'Van (Neway, Alfa Valvole, Amot), bộ truyền động (Rotork, i-Tork), hộp số (SEW-Eurodrive), bơm (Milton Roy, Wilden).',
    enDesc: 'Valves (Neway, Alfa Valvole, Amot), actuators (Rotork, i-Tork), gearboxes (SEW-Eurodrive), pumps (Milton Roy, Wilden).',
    rfqVi: 'Van công nghiệp, bộ truyền động, hộp số & bơm OEM (Neway, Rotork, Milton Roy)',
    rfqEn: 'OEM valves, actuators, gearboxes & metering pumps (Neway, Rotork, Milton Roy)',
  },
  {
    id: 'equip:mech-elec',
    focusKey: 'mech-elec',
    side: 'equip',
    viTitle: 'Cơ khí, điện & đường ống',
    enTitle: 'Mechanical, electrical & piping',
    viDesc: 'Phụ tùng bơm, máy nén, cẩu trục, ống mềm thủy lực, gasket, ống thép hợp kim/carbon, thiết bị Allen-Bradley.',
    enDesc: 'Pump, crane, and compressor spares, hydraulic hoses, gaskets, alloy/carbon steel piping, Allen-Bradley controls.',
    rfqVi: 'Phụ tùng cơ khí, thiết bị điện (Allen-Bradley) & đường ống công nghiệp',
    rfqEn: 'Mechanical spares, electrical controls (Allen-Bradley) & industrial piping',
  },
  {
    id: 'equip:lab-raw',
    focusKey: 'lab-raw',
    side: 'equip',
    viTitle: 'Phòng thí nghiệm & nguyên liệu thô',
    enTitle: 'Laboratory & raw materials',
    viDesc: 'Dụng cụ phân tích phòng lab, tấm kim loại đặc, lưới thép và kẹp khóa cơ khí.',
    enDesc: 'Lab instruments and tools, solid metal plates, wire mesh, and toggle clamps.',
    rfqVi: 'Dụng cụ phân tích phòng thí nghiệm & vật liệu cơ khí công nghiệp',
    rfqEn: 'Laboratory instruments & industrial raw materials',
  },
];

const CHEM_GROUP_TO_RFQ_CATEGORY: Record<ChemicalGroupId, RfqCategory> = {
  process: 'process',
  catalysts: 'process',
  additives: 'process',
  basic: 'basic',
  water: 'basic',
};

export function getChemicalRfqId(name: string): string {
  return `chem:${name}`;
}

const STATIC_ENTRIES: RfqCatalogEntry[] = [
  {
    id: SULFUR_RFQ_ID,
    category: 'sulfur',
    vi: 'Lưu huỳnh hạt BSR 99.5% (Độc quyền phân phối)',
    en: 'BSR Granular Sulfur 99.5% (Exclusive distribution)',
    legacyNames: ['Lưu huỳnh hạt BSR 99.5% (Độc quyền phân phối)'],
  },
  {
    id: SERVICE_GENERAL_RFQ_ID,
    category: 'service',
    vi: 'Dịch vụ kỹ thuật & làm sạch công nghiệp (Tổng hợp)',
    en: 'Technical & industrial cleaning services (General inquiry)',
    legacyNames: ['Dịch vụ làm sạch hóa chất / Nạp xúc tác / Chống ăn mòn Belzona'],
  },
  {
    id: EQUIP_GENERAL_RFQ_ID,
    category: 'equip',
    vi: 'Vật tư, thiết bị & phụ tùng chính hãng (Tổng hợp)',
    en: 'Industrial equipment & OEM spare parts (General inquiry)',
    legacyNames: ['Vật tư thiết bị & Phụ tùng (Trao đổi nhiệt, Van, Bơm, Ổ trục)'],
  },
  ...SERVICE_LINES.map((line) => ({
    id: line.id,
    category: 'service' as RfqCategory,
    vi: line.rfqVi,
    en: line.rfqEn,
  })),
  ...EQUIP_LINES.map((line) => ({
    id: line.id,
    category: 'equip' as RfqCategory,
    vi: line.rfqVi,
    en: line.rfqEn,
  })),
  ...CHEMICAL_CATEGORIES.flatMap((cat) =>
    cat.items.map((item) => ({
      id: getChemicalRfqId(item.name),
      category: CHEM_GROUP_TO_RFQ_CATEGORY[cat.id],
      vi: item.name,
      en: item.name,
      legacyNames: [item.name],
    }))
  ),
];

const ENTRY_BY_ID = new Map<string, RfqCatalogEntry>();
const LEGACY_TO_ID = new Map<string, string>();

for (const entry of STATIC_ENTRIES) {
  ENTRY_BY_ID.set(entry.id, entry);
  LEGACY_TO_ID.set(entry.vi, entry.id);
  LEGACY_TO_ID.set(entry.en, entry.id);
  if (entry.legacyNames) {
    for (const legacy of entry.legacyNames) {
      LEGACY_TO_ID.set(legacy, entry.id);
    }
  }
}

/**
 * Normalizes a stored item string (either canonical ID or legacy display string)
 * into its canonical ID whenever known.
 */
export function normalizeRfqItemId(raw: string): string {
  const trimmed = raw.trim();
  if (ENTRY_BY_ID.has(trimmed)) return trimmed;
  return LEGACY_TO_ID.get(trimmed) ?? trimmed;
}

export function getRfqItemLabel(id: string, lang: Lang): string {
  const normalized = normalizeRfqItemId(id);
  const entry = ENTRY_BY_ID.get(normalized);
  if (!entry) return normalized;
  return lang === 'vi' ? entry.vi : entry.en;
}

export function getRfqItemCategory(id: string): RfqCategory | null {
  const normalized = normalizeRfqItemId(id);
  return ENTRY_BY_ID.get(normalized)?.category ?? null;
}

export function deriveRfqCategories(itemIds: string[]): RfqCategory[] {
  const seen = new Set<RfqCategory>();
  const ordered: RfqCategory[] = [];
  for (const id of itemIds) {
    const cat = getRfqItemCategory(id);
    if (cat && !seen.has(cat)) {
      seen.add(cat);
      ordered.push(cat);
    }
  }
  return ordered;
}
