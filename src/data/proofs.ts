import type { I18nKey } from './i18n';

export interface ProofItem {
  index: number;
  img: string;
  width: number;
  height: number;
  alt: string;
  ariaLabel: string;
  labelKey: I18nKey;
  subKey: I18nKey;
  viH1: string;
  enH1: string;
  viCtx: string;
  enCtx: string;
  viCap: string;
  enCap: string;
}

export const PROOF_ITEMS: ProofItem[] = [
  {
    index: 0,
    img: '/assets/hero-refinery.jpg',
    width: 1600,
    height: 900,
    alt: 'Tổ hợp nhà máy lọc hóa dầu ven biển với tháp chưng cất và hệ thống đường ống công nghệ',
    ariaLabel: 'Hóa chất và xúc tác lọc dầu — BSR, NSRP',
    labelKey: 'p0_label',
    subKey: 'p0_sub',
    viH1: 'Hóa chất & vật tư cho nhà máy lọc dầu.',
    enH1: 'Refinery chemicals & equipment.',
    viCtx:
      'Thành lập năm 2014 tại Quảng Ngãi, PTTC JSC cung ứng hóa chất công nghệ, xúc tác, thiết bị và phân phối độc quyền Lưu huỳnh hạt BSR 99.5% cho ngành lọc hóa dầu và công nghiệp nặng.',
    enCtx:
      'Established in 2014 in Quang Ngai, PTTC JSC supplies process chemicals, catalysts, industrial spare parts, and is the exclusive distributor of BSR Granular Sulfur 99.5%.',
    viCap: 'Tư vấn kỹ thuật và báo giá trực tiếp cho nhà máy lọc hóa dầu và sản xuất công nghiệp.',
    enCap: 'Direct technical consultation and quotation for refineries and heavy industrial plants.',
  },
  {
    index: 1,
    img: '/assets/sulfur-truck.jpg',
    width: 1600,
    height: 901,
    alt: 'Xe đầu kéo PTTC JSC vận chuyển các bao jumbo Lưu huỳnh hạt BSR 99.5% tại bãi xuất hàng',
    ariaLabel: 'Lưu huỳnh hạt BSR 99.5% — Độc quyền phân phối',
    labelKey: 'p1_label',
    subKey: 'p1_sub',
    viH1: 'Độc quyền Lưu huỳnh hạt BSR 99.5%.',
    enH1: 'Exclusive BSR Granular Sulfur 99.5%.',
    viCtx:
      'Nguồn hàng chính hãng từ Công ty CP Lọc hóa dầu Bình Sơn (BSR) — đáp ứng sản xuất phân bón, hóa chất công nghiệp, xử lý nước và luyện kim với tiến độ giao hàng toàn quốc.',
    enCtx:
      'Direct, traceable 99.5% Granular Sulfur manufactured by Binh Son Refining and Petrochemical JSC (BSR) for fertilizers, chemicals, water treatment, and metallurgy.',
    viCap: 'Xuất hàng trực tiếp Lưu huỳnh hạt BSR 99.5% đóng bao jumbo — Liên hệ 0974.609.103 (Mr. Duy).',
    enCap: 'Direct BSR 99.5% Granular Sulfur jumbo-bag dispatch — Contact +84 974 609 103 (Mr. Duy).',
  },
  {
    index: 2,
    img: '/assets/chemical-cleaning.jpg',
    width: 1200,
    height: 797,
    alt: 'Kỹ thuật viên PTTC JSC thực hiện làm sạch công nghiệp áp lực cao tại khu vực tháp công nghệ lọc dầu',
    ariaLabel: 'Làm sạch công nghiệp và dịch vụ kỹ thuật phân xưởng lọc dầu',
    labelKey: 'p2_label',
    subKey: 'p2_sub',
    viH1: 'Làm sạch & dịch vụ kỹ thuật phân xưởng.',
    enH1: 'Refinery cleaning & field services.',
    viCtx:
      'Đội ngũ kỹ thuật thực địa triển khai làm sạch tháp chưng cất, phân xưởng RFCC, thiết bị phản ứng Isomer hóa, bồn bể và chống ăn mòn bằng vật liệu Belzona.',
    enCtx:
      'Field teams executing chemical and mechanical cleaning for distillation towers, RFCC units, isomerization reactors, pipelines, and Belzona corrosion protection.',
    viCap: 'Dịch vụ kỹ thuật thực địa tại nhà máy lọc dầu và phân xưởng công nghiệp.',
    enCap: 'On-site technical cleaning and maintenance services for refineries and industrial plants.',
  },
  {
    index: 3,
    img: '/assets/logistics-fleet.jpg',
    width: 1600,
    height: 1200,
    alt: 'Đội xe vận tải hóa chất chuyên dụng của PTTC JSC tại hệ thống kho Quảng Ngãi',
    ariaLabel: 'Hệ thống kho bãi và logistics hóa chất chuẩn HSE tại Quảng Ngãi và Thanh Hóa',
    labelKey: 'p3_label',
    subKey: 'p3_sub',
    viH1: 'Kho bãi PCCC & logistics chuẩn HSE.',
    enH1: 'HSE warehousing & chemical fleet.',
    viCtx:
      'Hệ thống 3 điểm kho tại Đồng Dinh, KCN Tịnh Phong (Quảng Ngãi) và Thanh Hóa kết hợp đội xe chuyên dụng vận chuyển hóa chất và hạt nhựa PP kiểm soát 24/7.',
    enCtx:
      'Three strategic warehouse hubs in Dong Dinh, Tinh Phong IZ (Quang Ngai), and Thanh Hoa operating specialized fleets for hazardous chemicals and PP resins.',
    viCap: 'Hệ thống 3 kho bãi Quảng Ngãi – Thanh Hóa và đội xe chuyên dụng vận chuyển hóa chất.',
    enCap: 'Three Quang Ngai & Thanh Hoa warehouse hubs and specialized chemical transport fleet.',
  },
  {
    index: 4,
    img: '/assets/chemical-drums.jpg',
    width: 1600,
    height: 1200,
    alt: 'Lô phuy và bồn hóa chất công nghiệp đóng kiện pallet chuẩn xuất xưởng của PTTC JSC',
    ariaLabel: 'Hóa chất cơ bản và xử lý nước thải công nghiệp',
    labelKey: 'p4_label',
    subKey: 'p4_sub',
    viH1: 'Hóa chất cơ bản & xử lý nước thải.',
    enH1: 'Basic chemicals & water treatment.',
    viCtx:
      'Cung ứng ổn định H₂SO₄, NaOH lỏng/rắn, PAC, PAM, màng RO Lanxess, nhựa trao đổi ion Nitto Denko, than hoạt tính Calgon Carbon và hóa chất dệt nhuộm.',
    enCtx:
      'Reliable bulk supply of H₂SO₄, liquid/solid NaOH, PAC, PAM, Lanxess RO membranes, Nitto Denko ion-exchange resins, Calgon Carbon, and textile reagents.',
    viCap: 'Hóa chất cơ bản và hóa chất xử lý nước thải công nghiệp đóng kiện tiêu chuẩn.',
    enCap: 'Standard palletized industrial basic chemicals and wastewater treatment reagents.',
  },
];
