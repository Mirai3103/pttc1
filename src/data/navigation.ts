import type { I18nKey } from './i18n';
import type { PageKey } from './routes';

export interface NavLinkItem {
  page: PageKey;
  labelKey: I18nKey;
}

export const NAV_LINKS: NavLinkItem[] = [
  { page: 'sulfur', labelKey: 'nav_sulfur' },
  { page: 'chemicals', labelKey: 'nav_chem' },
  { page: 'services', labelKey: 'nav_services' },
  { page: 'capabilities', labelKey: 'nav_capabilities' },
];
