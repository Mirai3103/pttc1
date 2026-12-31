import type { I18nKey } from './i18n';

export interface CertImageItem {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  titleVi: string;
  titleEn: string;
  labelKey: I18nKey;
  featured?: boolean;
}

export const CERT_IMAGES: CertImageItem[] = [
  {
    id: 'iso',
    src: '/assets/iso-certificates.jpg',
    alt: 'Bản gốc Chứng nhận VIETCERT ISO 14001:2015 và ISO 9001:2015 của công ty',
    width: 1600,
    height: 1127,
    titleVi: 'Chứng nhận VIETCERT ISO 14001:2015 & ISO 9001:2015 — PTTC JSC',
    titleEn: 'VIETCERT ISO 14001:2015 & ISO 9001:2015 Certificates — PTTC JSC',
    labelKey: 'cert_zoom_iso',
    featured: true,
  },
  {
    id: 'tax-2020',
    src: '/assets/tax-award-2020.jpg',
    alt: 'Giấy khen Cục Thuế Tỉnh Quảng Ngãi năm 2020',
    width: 639,
    height: 454,
    titleVi: 'Giấy khen Cục trưởng Cục Thuế Tỉnh Quảng Ngãi (2020)',
    titleEn: 'Quang Ngai Provincial Tax Department Commendation (2020)',
    labelKey: 'cert_tax_lbl',
  },
  {
    id: 'field-engineers',
    src: '/assets/field-engineers.jpg',
    alt: 'Kỹ sư PTTC JSC phối hợp chuyên gia kỹ thuật quốc tế tại nhà máy',
    width: 1280,
    height: 853,
    titleVi: 'Đội ngũ kỹ sư PTTC JSC làm việc cùng chuyên gia quốc tế tại hiện trường',
    titleEn: 'PTTC JSC field engineers collaborating with international specialists on site',
    labelKey: 'cert_eng_lbl',
  },
];
