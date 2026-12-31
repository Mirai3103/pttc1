import type { Lang } from '../stores/siteStore';

export type PageKey = 'home' | 'sulfur' | 'chemicals' | 'services' | 'capabilities' | 'contact';

export interface RouteMeta {
  path: string;
  title: string;
  description: string;
}

export const ROUTES: Record<PageKey, Record<Lang, RouteMeta>> = {
  home: {
    vi: {
      path: '/',
      title: 'PTTC JSC — Hóa chất, Lưu huỳnh BSR & Vật tư Lọc dầu',
      description:
        'Công ty Cổ phần Công nghệ Hóa dầu Việt Nam (PTTC JSC, thành lập 2014 tại Quảng Ngãi). Phân phối độc quyền Lưu huỳnh hạt BSR 99.5%, hóa chất lọc dầu, vật tư thiết bị và 3 kho bãi chuẩn HSE.',
    },
    en: {
      path: '/en/',
      title: 'PTTC JSC — Refinery Chemicals, BSR Sulfur & Industrial Supply',
      description:
        'Vietnam Petrochemical Technology JSC (PTTC JSC, est. 2014 in Quang Ngai). Exclusive distributor of BSR Granular Sulfur 99.5%, refinery process chemicals, OEM equipment, and 3 HSE warehouse hubs.',
    },
  },
  sulfur: {
    vi: {
      path: '/luu-huynh-bsr',
      title: 'Lưu huỳnh hạt BSR 99.5% — Phân phối độc quyền | PTTC JSC',
      description:
        'Lưu huỳnh hạt 99.5% từ Nhà máy Lọc dầu Bình Sơn (BSR) do PTTC JSC phân phối độc quyền. Hạt đều, đóng bao jumbo, có sẵn tại kho Quảng Ngãi & Thanh Hóa, cấp COA/MSDS theo lô.',
    },
    en: {
      path: '/en/bsr-sulfur',
      title: 'BSR Granular Sulfur 99.5% — Exclusive Distributor | PTTC JSC',
      description:
        'Exclusive distribution of 99.5% Granular Sulfur from Binh Son Refinery (BSR). Uniform granules in jumbo bags, ready inventory in Quang Ngai & Thanh Hoa, lot COA/MSDS supplied.',
    },
  },
  chemicals: {
    vi: {
      path: '/hoa-chat',
      title: 'Danh mục Hóa chất Lọc dầu, Xúc tác & Cơ bản | PTTC JSC',
      description:
        'Tra cứu 5 nhóm hóa chất: hóa chất công nghệ lọc dầu, xúc tác & hấp phụ, phụ gia nhiên liệu & polyme, hóa chất cơ bản (NaOH, H2SO4) và xử lý nước công nghiệp.',
    },
    en: {
      path: '/en/chemicals',
      title: 'Refinery Process Chemicals, Catalysts & Reagents | PTTC JSC',
      description:
        'Browse 5 chemical groups: refinery process chemicals, catalysts & adsorbents, fuel & polymer additives, basic chemicals (NaOH, H2SO4), and industrial water treatment.',
    },
  },
  services: {
    vi: {
      path: '/vat-tu-dich-vu',
      title: 'Vật tư Thiết bị & Dịch vụ Làm sạch Lọc dầu | PTTC JSC',
      description:
        'Dịch vụ làm sạch hóa chất, nạp xúc tác, chống ăn mòn Belzona và cung ứng phụ tùng chính hãng (API Heat Transfer, Michell Bearings, Neway, Rotork, Milton Roy).',
    },
    en: {
      path: '/en/services',
      title: 'OEM Equipment & On-Site Refinery Services | PTTC JSC',
      description:
        'Industrial chemical cleaning, catalyst loading, Belzona anti-corrosion, and genuine OEM spare parts (API Heat Transfer, Michell Bearings, Neway, Rotork, Milton Roy).',
    },
  },
  capabilities: {
    vi: {
      path: '/nang-luc',
      title: 'Năng lực Kho bãi, Chứng chỉ ISO & Đối tác | PTTC JSC',
      description:
        'Hệ thống 3 kho bãi Quảng Ngãi & Thanh Hóa chuẩn PCCC, chứng nhận ISO 9001:2015 & ISO 14001:2015 (VIETCERT) và 29 khách hàng, đối tác dầu khí – công nghiệp.',
    },
    en: {
      path: '/en/capabilities',
      title: 'Warehouses, ISO Certifications & Partners | PTTC JSC',
      description:
        'Three HSE warehouse hubs in Quang Ngai & Thanh Hoa, ISO 9001:2015 & ISO 14001:2015 (VIETCERT), and 29 verified oil & gas clients and global chemical principals.',
    },
  },
  contact: {
    vi: {
      path: '/lien-he',
      title: 'Yêu cầu Báo giá & Liên hệ Trực tiếp | PTTC JSC',
      description:
        'Gửi yêu cầu báo giá lưu huỳnh BSR, hóa chất, vật tư hoặc dịch vụ kỹ thuật tới PTTC JSC. Hotline kinh doanh 0974.609.103 (Mr. Duy) — Email admin@pttc.com.vn.',
    },
    en: {
      path: '/en/contact',
      title: 'Request Quotation & Direct Contact | PTTC JSC',
      description:
        'Request a B2B quotation for BSR sulfur, chemicals, OEM equipment, or field services from PTTC JSC. Sales +84 974 609 103 (Mr. Duy) — admin@pttc.com.vn.',
    },
  },
};

export function getRouteMeta(page: PageKey, lang: Lang): RouteMeta {
  return ROUTES[page][lang];
}

export function getRoutePath(page: PageKey, lang: Lang): string {
  return ROUTES[page][lang].path;
}
