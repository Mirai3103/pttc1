import { t } from '../data/i18n';
import { NAV_LINKS } from '../data/navigation';
import { getRoutePath, type PageKey } from '../data/routes';
import type { Lang } from '../stores/siteStore';
import PttcLogo from './PttcLogo';

interface SiteFooterProps {
  lang: Lang;
  currentPage?: PageKey;
}

const footerLinkClass =
  'inline-flex items-center min-h-[36px] text-shadow-body hover:text-white no-underline';

export default function SiteFooter({ lang, currentPage }: SiteFooterProps) {
  const homeHref = getRoutePath('home', lang);

  return (
    <footer className="bg-steel-950 text-shadow-body px-side py-12 border-t border-white/10">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/10">
        <div className="md:col-span-5 space-y-4">
          <a href={homeHref} className="inline-flex items-center gap-3 no-underline">
            <span className="bg-surface px-3 py-2 rounded-[2px] inline-block">
              <PttcLogo className="h-9 w-auto block" />
            </span>
          </a>
          <p className="m-0 text-sm text-shadow-dim leading-relaxed max-w-md">{t(lang, 'ft_about')}</p>
          <p className="m-0 text-xs text-shadow-legal tabular-nums">{t(lang, 'ft_legal')}</p>
        </div>

        <div className="md:col-span-3 space-y-1 text-sm">
          <div className="font-semibold text-white mb-2">{t(lang, 'ft_nav')}</div>
          {NAV_LINKS.map((link) => (
            <div key={link.page}>
              <a
                href={getRoutePath(link.page, lang)}
                aria-current={currentPage === link.page ? 'page' : undefined}
                className={footerLinkClass}
              >
                {link.page === 'contact' ? t(lang, 'nav_contact') : t(lang, link.labelKey)}
              </a>
            </div>
          ))}
        </div>

        <div className="md:col-span-4 space-y-2.5 text-sm">
          <div className="font-semibold text-white mb-3">{t(lang, 'ft_contact')}</div>
          <p className="m-0 text-shadow-body">
            <a
              href="https://www.google.com/maps/search/?api=1&query=L%C3%B4%20E5.10%20Ng%E1%BB%8Dc%20B%E1%BA%A3o%20Vi%C3%AAn%2C%20P.%20Ngh%C4%A9a%20L%E1%BB%99%2C%20TP.%20Qu%E1%BA%A3ng%20Ng%C3%A3i"
              target="_blank"
              rel="noopener noreferrer"
              className="text-shadow-body hover:text-white hover:underline"
              title={lang === 'vi' ? 'Mở trên Google Maps' : 'Open in Google Maps'}
            >
              {t(lang, 'c_hq_v')} <span aria-hidden="true">↗</span>
            </a>
          </p>
          <p className="m-0 tabular-nums text-shadow-body">
            <span>{t(lang, 'ft_hotline_lbl')}</span>{' '}
            <a href="tel:+84974609103" className="text-white hover:underline whitespace-nowrap">
              {t(lang, 'phone_sales_num')}
            </a>{' '}
            <span>{t(lang, 'sales_rep_short')}</span> · <span>{t(lang, 'ft_office_lbl')}</span>{' '}
            <a href="tel:+842553719179" className="text-white hover:underline whitespace-nowrap">
              {t(lang, 'phone_office_1')}
            </a>
          </p>
          <p className="m-0 text-shadow-body">
            Email:{' '}
            <a href="mailto:admin@pttc.com.vn" className="text-white hover:underline">
              admin@pttc.com.vn
            </a>
          </p>
          <p className="m-0 text-shadow-body">
            Facebook:{' '}
            <a
              href="https://www.facebook.com/people/Viet-Nam-Petrochemical-Technology-JSC/100063621908124/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:underline"
            >
              {t(lang, 'c_fb_v')} ↗
            </a>
          </p>
          <p className="m-0 text-xs text-shadow-legal pt-1">{t(lang, 'ft_hours')}</p>
        </div>
      </div>

      <div className="pt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-shadow-legal">
        <span>{t(lang, 'ft_copy')}</span>
        <span>Vietnam Petrochemical Technology Joint Stock Company</span>
      </div>
    </footer>
  );
}
