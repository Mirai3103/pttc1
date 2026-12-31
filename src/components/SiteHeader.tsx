import * as React from 'react';
import { Collapsible } from '@base-ui/react/collapsible';
import { Toggle } from '@base-ui/react/toggle';
import { ToggleGroup } from '@base-ui/react/toggle-group';
import { setLanguage, type Lang } from '../stores/siteStore';
import { useHydratedRfqItems } from '../hooks/useRfqState';
import { t } from '../data/i18n';
import { NAV_LINKS } from '../data/navigation';
import { getRoutePath, type PageKey } from '../data/routes';
import { btnPrimary, btnPrimaryCompactBase } from '../styles/ui';
import PttcLogo from './PttcLogo';

interface SiteHeaderProps {
  lang: Lang;
  currentPage: PageKey;
}

const langToggleClass =
  'bg-transparent border-0 text-steel-600 px-[0.7rem] min-h-[44px] min-w-[44px] font-sans text-sm font-semibold cursor-pointer transition-colors duration-150 data-[pressed]:bg-shadow-ground data-[pressed]:text-surface aria-pressed:bg-shadow-ground aria-pressed:text-surface focus-visible:outline-2 focus-visible:outline-pttc focus-visible:-outline-offset-2';

const drawerLinkClass =
  'flex items-center min-h-[46px] py-2 border-b border-steel-100 text-ink no-underline text-base font-medium hover:text-pttc';

export default function SiteHeader({ lang, currentPage }: SiteHeaderProps) {
  const selectedItems = useHydratedRfqItems();
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [popKey, setPopKey] = React.useState(0);

  const headerRef = React.useRef<HTMLElement>(null);
  const progressBarRef = React.useRef<HTMLDivElement>(null);
  const prevCountRef = React.useRef(selectedItems.length);

  React.useEffect(() => {
    setLanguage(lang);
  }, [lang]);

  React.useEffect(() => {
    if (selectedItems.length > 0 && selectedItems.length !== prevCountRef.current) {
      setPopKey((k) => k + 1);
    }
    prevCountRef.current = selectedItems.length;
  }, [selectedItems.length]);

  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (menuOpen && headerRef.current && e.target instanceof Node && !headerRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setMenuOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('click', onClickOutside);
    window.addEventListener('resize', onResize);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('click', onClickOutside);
      window.removeEventListener('resize', onResize);
    };
  }, [menuOpen]);

  React.useEffect(() => {
    let rafId = 0;

    const syncScroll = () => {
      rafId = 0;
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const ratio = Math.max(0, Math.min(1, window.scrollY / maxScroll));
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${ratio.toFixed(4)})`;
      }
      setIsScrolled(window.scrollY > 12);
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(syncScroll);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    syncScroll();

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const handleLangChange = (nextValues: string[]) => {
    if (nextValues.length > 0) {
      const nextLang = nextValues[0] as Lang;
      if (nextLang !== lang) {
        setLanguage(nextLang);
        const search = window.location.search ?? '';
        const hash = window.location.hash ?? '';
        window.location.href = `${getRoutePath(currentPage, nextLang)}${search}${hash}`;
      }
    }
  };

  const homeHref = getRoutePath('home', lang);
  const contactHref = getRoutePath('contact', lang);

  return (
    <>
      <a
        href="#noi-dung-chinh"
        className="fixed -top-[100px] left-4 z-100 bg-ink text-surface px-5 py-3 no-underline font-medium focus:top-4 focus:outline-2 focus:outline-signal focus:outline-offset-2"
      >
        {t(lang, 'skip')}
      </a>

      <header
        ref={headerRef}
        id="sticky-header"
        className={`sticky top-0 z-50 bg-surface/97 backdrop-blur-[10px] border-b border-rule transition-shadow duration-260 ease-editorial${
          isScrolled ? ' shadow-header' : ''
        }`}
      >
        <Collapsible.Root open={menuOpen} onOpenChange={setMenuOpen}>
          <div className="py-[0.55rem] px-side flex items-center justify-between gap-2 sm:gap-4 min-h-16">
            <a
              href={homeHref}
              rel="home"
              className="inline-flex items-center gap-3 no-underline text-steel-950 min-h-[44px] shrink-0"
              aria-label={`PTTC JSC — ${t(lang, 'nav_home')}`}
            >
              <PttcLogo className="h-7 sm:h-8 w-auto block shrink-0" />
              <span className="hidden 2xl:inline text-sm text-steel-600 font-normal whitespace-nowrap">
                {t(lang, 'brand_short')}
              </span>
            </a>

            {/* Desktop Navigation (>= 1024px) */}
            <nav
              className="hidden lg:flex items-center gap-5 xl:gap-7 shrink-0"
              aria-label={lang === 'vi' ? 'Điều hướng chính' : 'Primary navigation'}
            >
              {NAV_LINKS.map((link) => {
                const isActive = currentPage === link.page;
                return (
                  <a
                    key={link.page}
                    href={getRoutePath(link.page, lang)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative inline-flex items-center min-h-[44px] px-[0.15rem] whitespace-nowrap no-underline text-[0.9375rem] transition-colors duration-180 after:content-[''] after:absolute after:inset-x-0 after:bottom-1.5 after:h-0.5 after:bg-pttc after:origin-left after:transition-transform after:duration-240 after:ease-editorial focus-visible:outline-2 focus-visible:outline-pttc focus-visible:outline-offset-2 focus-visible:rounded-[2px] ${
                      isActive
                        ? 'text-pttc font-semibold after:scale-x-100'
                        : 'text-steel-700 font-medium hover:text-pttc after:scale-x-0'
                    }`}
                  >
                    {t(lang, link.labelKey)}
                  </a>
                );
              })}
            </nav>

            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              <ToggleGroup
                value={[lang]}
                onValueChange={handleLangChange}
                className="inline-flex items-center border-[1.5px] border-control-border rounded-[2px] overflow-hidden bg-surface"
                aria-label="Chọn ngôn ngữ / Select language"
              >
                <Toggle value="vi" aria-label="Tiếng Việt" className={langToggleClass}>
                  VI
                </Toggle>
                <Toggle value="en" aria-label="English" className={langToggleClass}>
                  EN
                </Toggle>
              </ToggleGroup>

              <a
                href={contactHref}
                id="sticky-rfq-link"
                aria-current={currentPage === 'contact' ? 'page' : undefined}
                className={`${btnPrimaryCompactBase} hidden sm:inline-flex`}
              >
                <span>{t(lang, 'cta_primary')}</span>
                {selectedItems.length > 0 && (
                  <span
                    key={popKey}
                    id="rfq-count-pill"
                    className="tabular-nums bg-white/25 px-1.5 py-0.5 text-xs rounded-[2px] animate-pill-pop"
                  >
                    {selectedItems.length}
                  </span>
                )}
              </a>

              <Collapsible.Trigger
                id="mobile-menu-btn"
                className="inline-flex lg:hidden items-center justify-center gap-2 min-h-[44px] min-w-[44px] px-[0.85rem] max-[389px]:px-0 [&>span]:max-[389px]:hidden bg-surface text-ink border-[1.5px] border-control-border rounded-[2px] font-sans text-[0.9375rem] font-medium whitespace-nowrap cursor-pointer transition-[border-color,background-color] duration-160 hover:border-ink hover:bg-paper focus-visible:outline-2 focus-visible:outline-pttc focus-visible:outline-offset-2"
                aria-label={lang === 'vi' ? 'Danh mục điều hướng' : 'Navigation menu'}
              >
                <span>{t(lang, 'menu_btn')}</span>
                <svg width="18" height="14" viewBox="0 0 18 14" fill="none" aria-hidden="true">
                  <line x1="0" y1="2" x2="18" y2="2" stroke="currentColor" strokeWidth="2" />
                  <line x1="0" y1="12" x2="18" y2="12" stroke="currentColor" strokeWidth="2" />
                </svg>
              </Collapsible.Trigger>
            </div>
          </div>

          {/* Base UI Collapsible Mobile/Tablet Drawer (< 1024px) */}
          <Collapsible.Panel
            id="mobile-nav-panel"
            className="bg-surface border-t border-rule shadow-drawer overflow-hidden h-[var(--collapsible-panel-height)] transition-[height,opacity] duration-200 ease-editorial data-[starting-style]:h-0 data-[starting-style]:opacity-0 data-[ending-style]:h-0 data-[ending-style]:opacity-0 [&[hidden]:not([hidden='until-found'])]:hidden"
          >
            <nav
              className="pt-3 px-side pb-5"
              aria-label={lang === 'vi' ? 'Menu di động' : 'Mobile navigation'}
            >
              <a
                href={homeHref}
                aria-current={currentPage === 'home' ? 'page' : undefined}
                className={drawerLinkClass}
                onClick={() => setMenuOpen(false)}
              >
                {t(lang, 'nav_home')}
              </a>
              {NAV_LINKS.map((link) => (
                <a
                  key={link.page}
                  href={getRoutePath(link.page, lang)}
                  aria-current={currentPage === link.page ? 'page' : undefined}
                  className={drawerLinkClass}
                  onClick={() => setMenuOpen(false)}
                >
                  {t(lang, link.labelKey)}
                </a>
              ))}
              <div className="pt-4 flex flex-wrap items-center gap-3">
                <a
                  href={contactHref}
                  className={`${btnPrimary} w-full sm:w-auto`}
                  onClick={() => setMenuOpen(false)}
                >
                  <span>{t(lang, 'cta_primary')}</span>
                  {selectedItems.length > 0 && (
                    <span className="tabular-nums bg-white/25 px-1.5 py-0.5 text-xs rounded-[2px]">
                      {selectedItems.length}
                    </span>
                  )}
                </a>
                <a
                  href="tel:+84974609103"
                  className="inline-flex items-center min-h-[44px] text-sm font-medium text-pttc tabular-nums"
                >
                  <span>{t(lang, 'hotline_inline')}</span>
                </a>
              </div>
            </nav>
          </Collapsible.Panel>
        </Collapsible.Root>

        <div
          className="absolute inset-x-0 -bottom-px h-0.5 bg-transparent pointer-events-none overflow-hidden"
          aria-hidden="true"
        >
          <div
            ref={progressBarRef}
            id="scroll-progress-bar"
            className="h-full w-full bg-linear-to-r from-pttc via-pttc-mid via-70% to-signal origin-left scale-x-0 will-change-transform"
          />
        </div>
      </header>
    </>
  );
}
