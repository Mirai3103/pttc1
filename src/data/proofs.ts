import type { I18nKey } from './i18n';
import type { PageKey } from './routes';

export interface ProofItem {
  index: number;
  targetPage: PageKey;
  targetQuery?: string;
  img: string;
  width: number;
  height: number;
  viAlt: string;
  enAlt: string;
  viAriaLabel: string;
  enAriaLabel: string;
  viLinkLabel: string;
  enLinkLabel: string;
  viShortLabel: string;
  enShortLabel: string;
  labelKey: I18nKey;
  subKey: I18nKey;
  viH1: string;
  enH1: string;
  viCtx: string;
  enCtx: string;
}

export const PROOF_ITEMS: ProofItem[] = [
  {
    index: 0,
    targetPage: 'chemicals',
    targetQuery: '?group=process',
    img: '/assets/hero-refinery.jpg',
    width: 1600,
    height: 900,
    viAlt: 'Tổ hợp nhà máy lọc hóa dầu ven biển với tháp chưng cất và hệ thống đường ống công nghệ',
    enAlt: 'Coastal oil refinery complex with distillation towers and process piping',
    viAriaLabel: 'Hóa chất và xúc tác lọc dầu — BSR, NSRP',
    enAriaLabel: 'Refinery process chemicals and catalysts — BSR, NSRP',
    viLinkLabel: 'Xem danh mục hóa chất',
    enLinkLabel: 'Browse refinery chemicals',
    viShortLabel: 'Hóa chất lọc dầu',
    enShortLabel: 'Refinery chemicals',
    labelKey: 'p0_label',
    subKey: 'p0_sub',
    viH1: 'Hóa chất & vật tư cho nhà máy lọc dầu.',
    enH1: 'Refinery chemicals & equipment.',
    viCtx:
      'Thành lập năm 2014 tại Quảng Ngãi, PTTC JSC cung ứng hóa chất công nghệ, xúc tác, thiết bị và phân phối độc quyền Lưu huỳnh hạt BSR.',
    enCtx:
      'Founded in 2014 in Quang Ngai, PTTC JSC supplies refinery chemicals, catalysts, OEM spare parts, and exclusive BSR Granular Sulfur.',
  },
  {
    index: 1,
    targetPage: 'sulfur',
    img: '/assets/sulfur-truck.jpg',
    width: 1600,
    height: 901,
    viAlt: 'Xe đầu kéo PTTC JSC vận chuyển các bao jumbo Lưu huỳnh hạt BSR tại bãi xuất hàng',
    enAlt: 'PTTC JSC flatbed truck loaded with BSR Granular Sulfur jumbo bags',
    viAriaLabel: 'Lưu huỳnh hạt BSR — Độc quyền phân phối',
    enAriaLabel: 'BSR Granular Sulfur — Exclusive distributor',
    viLinkLabel: 'Xem Lưu huỳnh hạt BSR',
    enLinkLabel: 'Explore BSR Sulfur',
    viShortLabel: 'Lưu huỳnh BSR',
    enShortLabel: 'BSR Sulfur',
    labelKey: 'p1_label',
    subKey: 'p1_sub',
    viH1: 'Độc quyền Lưu huỳnh hạt BSR.',
    enH1: 'Exclusive BSR Granular Sulfur.',
    viCtx:
      'Hạt đều 99.5% từ Nhà máy Lọc dầu Bình Sơn, đóng bao jumbo, sẵn kho cho phân bón, hóa chất và luyện kim.',
    enCtx:
      '99.5% uniform granules from Binh Son Refinery, packed in jumbo bags for fertilizer, chemical, and metallurgy plants.',
  },
  {
    index: 2,
    targetPage: 'services',
    img: '/assets/chemical-cleaning.jpg',
    width: 1200,
    height: 797,
    viAlt: 'Kỹ thuật viên PTTC JSC thực hiện làm sạch công nghiệp áp lực cao tại khu vực tháp công nghệ lọc dầu',
    enAlt: 'PTTC JSC technician performing high-pressure industrial cleaning at a refinery unit',
    viAriaLabel: 'Làm sạch công nghiệp và dịch vụ kỹ thuật phân xưởng lọc dầu',
    enAriaLabel: 'Industrial cleaning and on-site refinery technical services',
    viLinkLabel: 'Xem vật tư & dịch vụ',
    enLinkLabel: 'Explore equipment & services',
    viShortLabel: 'Làm sạch & dịch vụ',
    enShortLabel: 'Cleaning & services',
    labelKey: 'p2_label',
    subKey: 'p2_sub',
    viH1: 'Làm sạch & dịch vụ kỹ thuật phân xưởng.',
    enH1: 'Refinery cleaning & field services.',
    viCtx:
      'Làm sạch tháp chưng cất, phân xưởng RFCC, nạp xúc tác và chống ăn mòn bằng vật liệu Belzona.',
    enCtx:
      'Distillation tower and RFCC cleaning, reactor catalyst loading, and Belzona corrosion protection.',
  },
  {
    index: 3,
    targetPage: 'capabilities',
    img: '/assets/logistics-fleet.jpg',
    width: 1600,
    height: 1200,
    viAlt: 'Đội xe vận tải hóa chất chuyên dụng của PTTC JSC tại hệ thống kho Quảng Ngãi',
    enAlt: 'PTTC JSC dedicated chemical transport fleet at the Quang Ngai warehouse hub',
    viAriaLabel: 'Hệ thống kho bãi và logistics hóa chất chuẩn HSE tại Quảng Ngãi và Thanh Hóa',
    enAriaLabel: 'HSE chemical warehousing and logistics in Quang Ngai and Thanh Hoa',
    viLinkLabel: 'Xem kho bãi & năng lực',
    enLinkLabel: 'Explore warehouses & capabilities',
    viShortLabel: 'Kho bãi HSE',
    enShortLabel: 'HSE warehouses',
    labelKey: 'p3_label',
    subKey: 'p3_sub',
    viH1: 'Kho bãi PCCC & logistics chuẩn HSE.',
    enH1: 'HSE warehousing & chemical fleet.',
    viCtx:
      'Ba kho tại Đồng Dinh, KCN Tịnh Phong (Quảng Ngãi) và Thanh Hóa có PCCC, kiểm soát nhiệt độ và an ninh 24/7.',
    enCtx:
      'Three warehouses in Dong Dinh, Tinh Phong IZ (Quang Ngai), and Thanh Hoa with fire safety, temperature control, and 24/7 security.',
  },
  {
    index: 4,
    targetPage: 'chemicals',
    targetQuery: '?group=basic',
    img: '/assets/chemical-drums.jpg',
    width: 1600,
    height: 1200,
    viAlt: 'Lô phuy và bồn hóa chất công nghiệp đóng kiện pallet chuẩn xuất xưởng của PTTC JSC',
    enAlt: 'Palletized industrial chemical drums and totes ready for dispatch at PTTC JSC',
    viAriaLabel: 'Hóa chất cơ bản và xử lý nước thải công nghiệp',
    enAriaLabel: 'Basic industrial chemicals and water treatment reagents',
    viLinkLabel: 'Xem hóa chất cơ bản',
    enLinkLabel: 'Browse basic chemicals',
    viShortLabel: 'Hóa chất cơ bản',
    enShortLabel: 'Basic chemicals',
    labelKey: 'p4_label',
    subKey: 'p4_sub',
    viH1: 'Hóa chất cơ bản & xử lý nước thải.',
    enH1: 'Basic chemicals & water treatment.',
    viCtx:
      'Cung ứng H₂SO₄, NaOH lỏng/rắn, PAC, PAM, màng RO Lanxess, nhựa trao đổi ion Nitto Denko và than hoạt tính Calgon Carbon.',
    enCtx:
      'Bulk supply of H₂SO₄, liquid/solid NaOH, PAC, PAM, Lanxess RO membranes, Nitto Denko resins, and Calgon Carbon.',
  },
];
