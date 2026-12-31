import * as React from 'react';
import { useStore } from '@nanostores/react';
import { Collapsible } from '@base-ui/react/collapsible';
import { Toggle } from '@base-ui/react/toggle';
import { ToggleGroup } from '@base-ui/react/toggle-group';
import { $lang, $selectedRfqItems, setLanguage, type Lang } from '../stores/siteStore';
import { t } from '../data/i18n';
import { NAV_LINKS } from '../data/navigation';
import PttcLogo from './PttcLogo';

export default function SiteHeader() {
  const lang = useStore($lang);
  const selectedItems = useStore($selectedRfqItems);
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [activeSection, setActiveSection] = React.useState('');
  const [popKey, setPopKey] = React.useState(0);

  const headerRef = React.useRef<HTMLElement>(null);
  const progressBarRef = React.useRef<HTMLDivElement>(null);
  const prevCountRef = React.useRef(selectedItems.length);

  React.useEffect(() => {
    if (selectedItems.length > 0 && selectedItems.length !== prevCountRef.current) {
      setPopKey((k) => k + 1);
    }
    prevCountRef.current = selectedItems.length;
  }, [selectedItems.length]);

  // Close mobile drawer on Escape, outside click, or resize >= 1024px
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

  // Scroll shadow, reading progress bar, and scroll-spy active section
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

      const headerHeight = headerRef.current ? headerRef.current.offsetHeight : 64;
      const probe = window.scrollY + headerHeight + 120;
      let current = '';
      for (const item of NAV_LINKS) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= probe) {
          current = item.id;
        }
      }
      setActiveSection(current);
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
      setLanguage(nextValues[0] as Lang);
    }
  };

  return (
    <>
      <a href="#noi-dung-chinh" className="skip-link">
        {t(lang, 'skip')}
      </a>

      <header ref={headerRef} className={`site-header${isScrolled ? ' is-scrolled' : ''}`} id="sticky-header">
        <Collapsible.Root open={menuOpen} onOpenChange={setMenuOpen}>
          <div className="site-header-inner">
            <a
              href="#trang-chu"
              rel="home"
              className="inline-flex items-center gap-3 no-underline text-steel-950 min-h-[44px] shrink-0"
              aria-label="PTTC JSC — Trang chủ"
            >
              <PttcLogo className="h-8 w-auto block shrink-0" />
              <span className="hidden 2xl:inline text-sm text-steel-600 font-normal whitespace-nowrap">
                {t(lang, 'brand_short')}
              </span>
            </a>

            {/* Desktop Navigation (>= 1024px) */}
            <nav className="hidden lg:flex items-center gap-4 xl:gap-6 shrink-0" aria-label="Điều hướng chính">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  className={`sticky-nav-link${activeSection === link.id ? ' is-active' : ''}`}
                >
                  {t(lang, link.labelKey)}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              {/* Base UI ToggleGroup for VI / EN language switch */}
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

              <a href="#lien-he" id="sticky-rfq-link" className="ts-button ts-button--compact hidden sm:inline-flex">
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
                aria-label="Danh mục điều hướng"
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
            <nav className="mobile-nav-drawer-inner" aria-label="Menu di động">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  className="drawer-link"
                  onClick={() => setMenuOpen(false)}
                >
                  {t(lang, link.labelKey)}
                </a>
              ))}
              <div className="pt-4 flex flex-wrap items-center gap-3">
                <a
                  href="#lien-he"
                  className="ts-button w-full sm:w-auto"
                  onClick={() => setMenuOpen(false)}
                >
                  <span>{t(lang, 'cta_primary')}</span>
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
