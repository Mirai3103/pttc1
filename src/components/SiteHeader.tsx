import * as React from 'react';
import { Collapsible } from '@base-ui/react/collapsible';
import { Toggle } from '@base-ui/react/toggle';
import { ToggleGroup } from '@base-ui/react/toggle-group';
import { setLanguage, type Lang } from '../stores/siteStore';
import { useHydratedRfqItems } from '../hooks/useRfqState';
import { t } from '../data/i18n';
import { NAV_LINKS } from '../data/navigation';
import { getRoutePath, type PageKey } from '../data/routes';
import PttcLogo from './PttcLogo';

interface SiteHeaderProps {
  lang: Lang;
  currentPage: PageKey;
}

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
        window.location.href = getRoutePath(currentPage, nextLang);
      }
    }
  };

  const homeHref = getRoutePath('home', lang);
  const contactHref = getRoutePath('contact', lang);

  return (
    <>
      <a href="#noi-dung-chinh" className="skip-link">
        {t(lang, 'skip')}
      </a>

      <header ref={headerRef} className={`site-header${isScrolled ? ' is-scrolled' : ''}`} id="sticky-header">
        <Collapsible.Root open={menuOpen} onOpenChange={setMenuOpen}>
          <div className="site-header-inner">
            <a
              href={homeHref}
              rel="home"
              className="inline-flex items-center gap-3 no-underline text-steel-950 min-h-[44px] shrink-0"
              aria-label={`PTTC JSC — ${t(lang, 'nav_home')}`}
            >
              <PttcLogo className="h-8 w-auto block shrink-0" />
              <span className="hidden 2xl:inline text-sm text-steel-600 font-normal whitespace-nowrap">
                {t(lang, 'brand_short')}
              </span>
            </a>

            {/* Desktop Navigation (>= 1024px) */}
            <nav className="hidden lg:flex items-center gap-5 xl:gap-7 shrink-0" aria-label={lang === 'vi' ? 'Điều hướng chính' : 'Primary navigation'}>
              {NAV_LINKS.map((link) => {
                const isActive = currentPage === link.page;
                return (
                  <a
                    key={link.page}
                    href={getRoutePath(link.page, lang)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`sticky-nav-link${isActive ? ' is-active' : ''}`}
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
                className="lang-switch"
                aria-label="Chọn ngôn ngữ / Select language"
              >
                <Toggle value="vi" aria-label="Tiếng Việt">
                  VI
                </Toggle>
                <Toggle value="en" aria-label="English">
                  EN
                </Toggle>
              </ToggleGroup>

              <a
                href={contactHref}
                id="sticky-rfq-link"
                aria-current={currentPage === 'contact' ? 'page' : undefined}
                className="ts-button ts-button--compact hidden sm:inline-flex"
              >
                <span>{t(lang, 'cta_primary')}</span>
                {selectedItems.length > 0 && (
                  <span
                    key={popKey}
                    id="rfq-count-pill"
                    className="tabular bg-white/25 px-1.5 py-0.5 text-xs rounded-[2px] pill-pop"
                  >
                    {selectedItems.length}
                  </span>
                )}
              </a>

              <Collapsible.Trigger
                id="mobile-menu-btn"
                className="menu-toggle-btn"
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
          <Collapsible.Panel id="mobile-nav-panel" className="mobile-nav-drawer">
            <nav className="mobile-nav-drawer-inner" aria-label={lang === 'vi' ? 'Menu di động' : 'Mobile navigation'}>
              <a
                href={homeHref}
                aria-current={currentPage === 'home' ? 'page' : undefined}
                className="drawer-link"
                onClick={() => setMenuOpen(false)}
              >
                {t(lang, 'nav_home')}
              </a>
              {NAV_LINKS.map((link) => (
                <a
                  key={link.page}
                  href={getRoutePath(link.page, lang)}
                  aria-current={currentPage === link.page ? 'page' : undefined}
                  className="drawer-link"
                  onClick={() => setMenuOpen(false)}
                >
                  {t(lang, link.labelKey)}
                </a>
              ))}
              <div className="pt-4 flex flex-wrap items-center gap-3">
                <a
                  href={contactHref}
                  className="ts-button w-full sm:w-auto"
                  onClick={() => setMenuOpen(false)}
                >
                  <span>{t(lang, 'cta_primary')}</span>
                  {selectedItems.length > 0 && (
                    <span className="tabular bg-white/25 px-1.5 py-0.5 text-xs rounded-[2px]">
                      {selectedItems.length}
                    </span>
                  )}
                </a>
                <a
                  href="tel:+84974609103"
                  className="inline-flex items-center min-h-[44px] text-sm font-medium text-pttc tabular"
                >
                  <span>{t(lang, 'hotline_inline')}</span>
                </a>
              </div>
            </nav>
          </Collapsible.Panel>
        </Collapsible.Root>

        <div className="scroll-progress-track" aria-hidden="true">
          <div ref={progressBarRef} className="scroll-progress-bar" id="scroll-progress-bar" />
        </div>
      </header>
    </>
  );
}
