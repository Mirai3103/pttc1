import { t } from '../data/i18n';
import { NAV_LINKS } from '../data/navigation';
import { getRoutePath, type PageKey } from '../data/routes';
import type { Lang } from '../stores/siteStore';
import PttcLogo from './PttcLogo';

interface SiteFooterProps {
  lang: Lang;
  currentPage?: PageKey;
}

export default function SiteFooter({ lang, currentPage }: SiteFooterProps) {
  const homeHref = getRoutePath('home', lang);
  const contactHref = getRoutePath('contact', lang);

  return (
    <footer className="bg-steel-950 text-[#C8D3DF] px-[var(--side)] py-12 border-t border-white/10">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/10">
        <div className="md:col-span-5 space-y-4">
          <a href={homeHref} className="inline-flex items-center gap-3 no-underline">
            <span className="bg-white px-3 py-2 rounded-[2px] inline-block">
              <PttcLogo className="h-9 w-auto block" />
            </span>
          </a>
          <p className="m-0 text-sm text-[#A9B6C5] leading-relaxed max-w-md">{t(lang, 'ft_about')}</p>
          <p className="m-0 text-xs text-[#94A3B5] tabular">{t(lang, 'ft_legal')}</p>
        </div>

        <div className="md:col-span-3 space-y-1 text-sm">
          <div className="font-semibold text-white mb-2">{t(lang, 'ft_nav')}</div>
          <div>
            <a
              href={homeHref}
              aria-current={currentPage === 'home' ? 'page' : undefined}
              className="inline-flex items-center min-h-[36px] text-[#C8D3DF] hover:text-white no-underline"
            >
              {t(lang, 'nav_home')}
            </a>
          </div>
          {NAV_LINKS.map((link) => (
            <div key={link.page}>
              <a
                href={getRoutePath(link.page, lang)}
                aria-current={currentPage === link.page ? 'page' : undefined}
                className="inline-flex items-center min-h-[36px] text-[#C8D3DF] hover:text-white no-underline"
              >
                {t(lang, link.labelKey)}
              </a>
            </div>
          ))}
          <div>
            <a
              href={contactHref}
              aria-current={currentPage === 'contact' ? 'page' : undefined}
              className="inline-flex items-center min-h-[36px] text-[#C8D3DF] hover:text-white no-underline"
            >
              {t(lang, 'nav_contact')}
            </a>
          </div>
        </div>

        <div className="md:col-span-4 space-y-2.5 text-sm">
          <div className="font-semibold text-white mb-3">{t(lang, 'ft_contact')}</div>
          <p className="m-0 text-[#C8D3DF]">{t(lang, 'c_hq_v')}</p>
          <p className="m-0 tabular text-[#C8D3DF]">
            <span>{t(lang, 'ft_hotline_lbl')}</span>{' '}
            <a href="tel:+84974609103" className="text-white hover:underline whitespace-nowrap">
              {t(lang, 'phone_sales_num')}
            </a>{' '}
            <span>{t(lang, 'sales_rep_short')}</span> · <span>{t(lang, 'ft_office_lbl')}</span>{' '}
            <a href="tel:+842553719179" className="text-white hover:underline whitespace-nowrap">
              {t(lang, 'phone_office_1')}
            </a>
          </p>
          <p className="m-0 text-[#C8D3DF]">
            Email:{' '}
            <a href="mailto:admin@pttc.com.vn" className="text-white hover:underline">
              admin@pttc.com.vn
            </a>
          </p>
          <p className="m-0 text-xs text-[#94A3B5] pt-1">{t(lang, 'ft_hours')}</p>
        </div>
      </div>

      <div className="pt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-[#94A3B5]">
        <span>{t(lang, 'ft_copy')}</span>
        <span>Vietnam Petrochemical Technology Joint Stock Company</span>
      </div>
    </footer>
  );
}
