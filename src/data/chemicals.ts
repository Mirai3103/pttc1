import type { I18nKey } from './i18n';

export type ChemicalGroupId = 'process' | 'catalysts' | 'additives' | 'basic' | 'water';

export interface ChemicalItem {
  name: string;
  vi: string;
  en: string;
}

export interface ChemicalCategory {
  id: ChemicalGroupId;
  tabKey: I18nKey;
  img: string;
  viSummary: string;
  enSummary: string;
  viCaption: string;
  enCaption: string;
  items: ChemicalItem[];
}

export const CHEMICAL_CATEGORIES: ChemicalCategory[] = [
  {
    id: 'process',
    tabKey: 'tab_process',
    img: '/assets/refinery-columns.jpg',
    viSummary: 'Hóa chất công nghệ chuyên dụng cho vận hành phân xưởng lọc hóa dầu (CDU, RFCC, ARU, PRU)',
    enSummary: 'Specialty process chemicals for refinery units (CDU, RFCC, ARU, PRU)',
    viCaption:
      'Nhập khẩu và phân phối chính hãng từ các nhà sản xuất quốc tế, tư vấn kỹ thuật tối ưu hiệu suất vận hành và chi phí sản xuất tại nhà máy lọc dầu.',
    enCaption:
      'Sourced from global specialty chemical manufacturers with on-site technical dosing optimization for oil refineries.',
    items: [
      { name: 'Corrosion Inhibitor', vi: 'Chất ức chế ăn mòn đường ống & tháp công nghệ', en: 'Overhead & process corrosion inhibitor' },
      { name: 'Demulsifier', vi: 'Hóa chất tách nhũ tương dầu thô (khử muối CDU)', en: 'Crude oil desalting demulsifier' },
      { name: 'Antifouling & Anti-foam', vi: 'Chống cáu cặn, chống bám bẩn & chống tạo bọt', en: 'Antifouling and anti-foam agent' },
      { name: 'Oxygen Scavenger & Neutralizer', vi: 'Chất khử oxy hòa tan và trung hòa pH dòng công nghệ', en: 'Dissolved oxygen scavenger & neutralizer' },
      { name: 'Salt Dispersant & Iron Removal', vi: 'Chất phân tán muối và tách loại sắt trong dòng dầu', en: 'Salt dispersant and iron removal chemical' },
      { name: 'Nickel Passivator', vi: 'Chất thụ động hóa Niken cho phân xưởng RFCC', en: 'Nickel passivator for RFCC cracking unit' },
      { name: 'Tramp Amine Removal', vi: 'Xử lý amin tạp trong hệ thống tách khí', en: 'Tramp amine removal agent' },
      { name: 'Cooling & Boiler Treatment', vi: 'Hóa chất xử lý nước làm mát tuần hoàn và nồi hơi NMLD', en: 'Refinery cooling water & boiler treatment chemicals' },
    ],
  },
  {
    id: 'catalysts',
    tabKey: 'tab_catalysts',
    img: '/assets/catalyst-grades.jpg',
    viSummary: 'Xúc tác lọc hóa dầu, vật liệu hấp phụ và xúc tác sản xuất hạt nhựa Polypropylene',
    enSummary: 'Refinery catalysts, adsorbents, and polypropylene polymerization catalysts',
    viCaption:
      'Cung ứng xúc tác công nghệ cao cho cracking, hydroprocessing, xử lý Jet A1 và sản xuất hạt nhựa PP từ các thương hiệu hàng đầu.',
    enCaption:
      'High-activity catalysts and adsorbents for cracking, hydroprocessing, Jet A1 clay treating, and PP polymerization.',
    items: [
      { name: 'HR & DQ Catalysts (PP Unit)', vi: 'Xúc tác chính HR / DQ cho phân xưởng sản xuất nhựa Polypropylene', en: 'Main HR & DQ catalysts for Polypropylene production' },
      { name: 'Triethyl Aluminium (TEAL)', vi: 'Đồng xúc tác nhôm hữu cơ (TEAL) cho phản ứng trùng hợp PP', en: 'Triethyl aluminium (TEAL) co-catalyst' },
      { name: 'Unicat Catalysts (SPA, Bender, Syn-Gas)', vi: 'Xúc tác SPA, xúc tác Bender và xúc tác sản xuất khí tổng hợp Syn-Gas', en: 'Unicat SPA, Bender, and Syn-Gas production catalysts' },
      { name: 'Chloride Removal Absorbent', vi: 'Vật liệu hấp phụ tách Clo cho cụm xử lý Liquid Cl Treater', en: 'Chloride removal absorbent for Liquid Cl Treater' },
      { name: 'Electronic Separator Beads (RFCC)', vi: 'Hạt gốm cách ly & xúc tác chuyên dụng cho phân xưởng RFCC', en: 'Electronic separator beads for RFCC Unit' },
      { name: 'Clay for Jet A1', vi: 'Đất sét hoạt tính lọc tinh nhiên liệu hàng không Jet A1', en: 'Treating clay for Jet A1 aviation fuel' },
      { name: 'Perchloroethylene Catalyst Grade', vi: 'Perchloroethylene cấp tinh khiết cho tái sinh xúc tác', en: 'Catalyst-grade perchloroethylene' },
      { name: 'Industrial Adsorbents', vi: 'Vật liệu hấp phụ chuyên dụng cho công nghiệp lọc hóa dầu', en: 'Specialty adsorbents for petrochemical processes' },
    ],
  },
  {
    id: 'additives',
    tabKey: 'tab_additives',
    img: '/assets/chemical-drums.jpg',
    viSummary: 'Phụ gia cải thiện chỉ số nhiên liệu (Xăng, Diesel, Jet A1) và phụ gia nhựa Polyme',
    enSummary: 'Fuel performance improvers (Gasoline, Diesel, Jet A1) and polymer additives',
    viCaption:
      'Các dòng phụ gia chống oxy hóa, cải thiện trị số octan, độ bôi trơn diesel và phụ gia gia công hạt nhựa đóng kiện tiêu chuẩn quốc tế.',
    enCaption:
      'Antioxidants, octane boosters, diesel lubricity improvers, and polymer processing additives supplied in certified packaging.',
    items: [
      { name: 'Octane Booster', vi: 'Phụ gia nâng cao trị số Octan cho xăng thương phẩm', en: 'Octane index booster additive for gasoline' },
      { name: 'Diesel Lubricity Improver', vi: 'Phụ gia cải thiện độ bôi trơn nhiên liệu Diesel', en: 'Lubricity improver for ultra-low sulfur diesel' },
      { name: 'Gasoline & Jet A1 Antioxidant', vi: 'Phụ gia chống oxy hóa ổn định nhiên liệu xăng và Jet A1', en: 'Antioxidant additive for Gasoline & Jet A1' },
      { name: 'Phenolic & Phosphite Antioxidants', vi: 'Chất chống oxy hóa gốc Phenolic và Phosphite cho polyme', en: 'Phenolic and phosphite polymer antioxidants' },
      { name: 'Slip & Anti-block Agent', vi: 'Phụ gia tăng trượt và chống dính màng nhựa PP/PE', en: 'Slip and anti-block agent for polyolefins' },
      { name: 'Antistatic Additive', vi: 'Phụ gia chống tĩnh điện công nghiệp cho nhiên liệu & nhựa', en: 'Antistatic agent for fuels and polymers' },
      { name: 'Mineral Oil & Process Solvents', vi: 'Dầu khoáng kỹ thuật, dung môi công nghiệp và hóa chất trung gian', en: 'Technical mineral oil, industrial solvents & intermediates' },
    ],
  },
  {
    id: 'basic',
    tabKey: 'tab_basic',
    img: '/assets/sulfur-warehouse.jpg',
    viSummary: 'Hóa chất cơ bản sản lượng lớn cho lọc hóa dầu và sản xuất công nghiệp',
    enSummary: 'Bulk basic industrial chemicals for refining and manufacturing plants',
    viCaption:
      'Dự trữ ổn định tại hệ thống kho Quảng Ngãi và Thanh Hóa, đáp ứng giao hàng linh hoạt bằng xe bồn, phuy, IBC tank và bao jumbo.',
    enCaption:
      'Continuously stocked across Quang Ngai and Thanh Hoa warehouses for flexible bulk, IBC, drum, and jumbo-bag delivery.',
    items: [
      { name: 'NaOH (32%, 45%, 50% & Solid)', vi: 'Xút ăn da dạng vảy/hạt và dung dịch xút công nghiệp nhiều nồng độ', en: 'Solid caustic soda & liquid NaOH (32%, 45%, 50%)' },
      { name: 'H₂SO₄ (Sulfuric Acid)', vi: 'Axit sunfuric công nghiệp phục vụ lọc dầu, xử lý nước & phân bón', en: 'Industrial sulfuric acid' },
      { name: 'HCl & H₃PO₄', vi: 'Axit Clohydric và Axit Photphoric công nghiệp', en: 'Hydrochloric acid (HCl) & Phosphoric acid (H₃PO₄)' },
      { name: 'Soda Ash Light (Na₂CO₃) & Na₂SO₄', vi: 'Soda nhẹ và Natri Sunfat công nghiệp', en: 'Soda ash light (Na₂CO₃) & Sodium sulfate (Na₂SO₄)' },
      { name: 'STPP (Sodium Tripolyphosphate)', vi: 'Hóa chất tẩy rửa và xử lý nước công nghiệp', en: 'Sodium tripolyphosphate (STPP)' },
      { name: 'Liquid Propylene', vi: 'Propylene lỏng nguyên liệu cho công nghiệp hóa dầu', en: 'Liquid propylene petrochemical feedstock' },
      { name: 'N-methylethanolamine (MDEA)', vi: 'Dung môi hấp thụ khí chua trong hệ thống xử lý khí lọc dầu', en: 'N-methylethanolamine for gas sweetening' },
      { name: 'Rock-salt (Industrial Salt)', vi: 'Muối tinh/muối mỏ tái sinh hệ thống làm mềm nước & công nghiệp', en: 'Industrial rock-salt' },
    ],
  },
  {
    id: 'water',
    tabKey: 'tab_water',
    img: '/assets/water-clarifier.jpg',
    viSummary: 'Hóa chất & vật liệu xử lý nước/nước thải công nghiệp và hóa chất dệt nhuộm',
    enSummary: 'Industrial water/wastewater treatment chemicals, filtration media & textile chemicals',
    viCaption:
      'Kết hợp hóa chất keo tụ, khử trùng với vật liệu lọc màng RO (Lanxess), nhựa trao đổi ion (Nitto Denko) và than hoạt tính (Calgon Carbon).',
    enCaption:
      'Complete water plant package combining coagulants, Lanxess RO membranes, Nitto Denko ion-exchange resins, and Calgon Carbon.',
    items: [
      { name: 'PAM+ / PAM- & PAC', vi: 'Polymer trợ lắng Cation/Anion và chất keo tụ Poly Aluminium Chloride', en: 'Cationic/anionic polyacrylamide (PAM) & PAC coagulant' },
      { name: 'NaOCl & Na₃PO₄', vi: 'Natri Hypoclorit khử trùng và Trinatri Photphat xử lý nồi hơi', en: 'Sodium hypochlorite & trisodium phosphate' },
      { name: 'Aluminum Sulfate, FeSO₄, FeCl₃', vi: 'Phèn nhôm sunphat và hóa chất keo tụ cho trạm xử lý nước thải', en: 'Aluminum sulfate, ferrous sulfate & ferric chloride' },
      { name: 'RO / MF / UF Membranes (Lanxess)', vi: 'Màng lọc thẩm thấu ngược RO, siêu lọc UF/MF và hóa chất rửa màng', en: 'Lanxess RO / MF / UF membranes & membrane cleaners' },
      { name: 'Ion-Exchange Resins (Nitto Denko)', vi: 'Hạt nhựa trao đổi ion làm mềm và khử khoáng nước lò hơi', en: 'Nitto Denko ion-exchange resins for demineralization' },
      { name: 'Activated Carbon (Calgon Carbon)', vi: 'Than hoạt tính dạng hạt, cát lọc cho hệ thống lọc tinh công nghiệp', en: 'Calgon Carbon activated carbon & granular filter media' },
      { name: 'Textile Chemicals (Na₂S₂O₄, H₂O₂)', vi: 'Natri hydrosunfit, chất nhuộm, Acid Acetic, Acid Citric, NaCl, H₂O₂', en: 'Textile dyeing reagents: Na₂S₂O₄, acetic/citric acid, H₂O₂, NaCl' },
    ],
  },
];

export const CHEMICAL_MAP: Record<ChemicalGroupId, ChemicalCategory> = Object.fromEntries(
  CHEMICAL_CATEGORIES.map((cat) => [cat.id, cat])
) as Record<ChemicalGroupId, ChemicalCategory>;
