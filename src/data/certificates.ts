import type { I18nKey } from './i18n';

export interface CertImageItem {
  id: string;
  src: string;
  viAlt: string;
  enAlt: string;
  width: number;
  height: number;
  titleVi: string;
  titleEn: string;
  labelKey: I18nKey;
  validityVi?: string;
  validityEn?: string;
  featured?: boolean;
}

export const CERT_IMAGES: CertImageItem[] = [
  {
    id: 'iso',
    src: '/assets/iso-certificates.jpg',
    viAlt: 'Bản gốc Chứng nhận VIETCERT ISO 14001:2015 và ISO 9001:2015 của công ty (03/03/2023 – 02/03/2026)',
    enAlt: 'Original VIETCERT ISO 14001:2015 and ISO 9001:2015 certificates (03/03/2023 – 02/03/2026)',
    width: 1600,
    height: 1127,
    titleVi: 'Chứng nhận VIETCERT ISO 14001:2015 & ISO 9001:2015 (03/03/2023 – 02/03/2026)',
    titleEn: 'VIETCERT ISO 14001:2015 & ISO 9001:2015 Certificates (03/03/2023 – 02/03/2026)',
    labelKey: 'cert_zoom_iso',
    validityVi: 'Hiệu lực trên bản scan: 03/03/2023 – 02/03/2026 · Số 1254505630 & 1224505930',
    validityEn: 'Validity on scan: 03/03/2023 – 02/03/2026 · Nos. 1254505630 & 1224505930',
    featured: true,
  },
  {
    id: 'tax-2020',
    src: '/assets/tax-award-2020.jpg',
    viAlt: 'Giấy khen Cục Thuế Tỉnh Quảng Ngãi năm 2020',
    enAlt: 'Quang Ngai Provincial Tax Department commendation certificate (2020)',
    width: 639,
    height: 454,
    titleVi: 'Giấy khen Cục trưởng Cục Thuế Tỉnh Quảng Ngãi (2020)',
    titleEn: 'Quang Ngai Provincial Tax Department Commendation (2020)',
    labelKey: 'cert_tax_lbl',
  },
  {
    id: 'field-engineers',
    src: '/assets/field-engineers.jpg',
    viAlt: 'Kỹ sư PTTC JSC phối hợp chuyên gia kỹ thuật quốc tế tại nhà máy',
    enAlt: 'PTTC JSC field engineers collaborating with international specialists on site',
    width: 1280,
    height: 853,
    titleVi: 'Đội ngũ kỹ sư PTTC JSC làm việc cùng chuyên gia quốc tế tại hiện trường',
    titleEn: 'PTTC JSC field engineers collaborating with international specialists on site',
    labelKey: 'cert_eng_lbl',
  },
];
