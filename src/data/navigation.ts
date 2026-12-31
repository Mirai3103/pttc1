import type { I18nKey } from './i18n';

export interface NavLinkItem {
  id: string;
  href: string;
  labelKey: I18nKey;
}

export const NAV_LINKS: NavLinkItem[] = [
  { id: 'luu-huynh-bsr', href: '#luu-huynh-bsr', labelKey: 'nav_sulfur' },
  { id: 'danh-muc-hoa-chat', href: '#danh-muc-hoa-chat', labelKey: 'nav_chem' },
  { id: 'dich-vu-ky-thuat', href: '#dich-vu-ky-thuat', labelKey: 'nav_services' },
  { id: 'kho-bai-logistics', href: '#kho-bai-logistics', labelKey: 'nav_logistics' },
  { id: 'chung-chi-nang-luc', href: '#chung-chi-nang-luc', labelKey: 'nav_certs' },
  { id: 'doi-tac-khach-hang', href: '#doi-tac-khach-hang', labelKey: 'nav_partners' },
];
