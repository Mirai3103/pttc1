import * as React from 'react';
import { useStore } from '@nanostores/react';
import { Button } from '@base-ui/react/button';
import { $activeProof, setActiveProof, type Lang } from '../stores/siteStore';
import { t } from '../data/i18n';
import { PROOF_ITEMS } from '../data/proofs';
import { getRoutePath } from '../data/routes';

interface HeroProofStripProps {
  lang: Lang;
}

export default function HeroProofStrip({ lang }: HeroProofStripProps) {
  const activeIndex = useStore($activeProof);
  const [swapping, setSwapping] = React.useState(false);
  const [displayIndex, setDisplayIndex] = React.useState(activeIndex);
  const slotRefs = React.useRef<(HTMLElement | null)[]>([]);
  const timerRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    if (activeIndex === displayIndex) return;
    const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setDisplayIndex(activeIndex);
      return;
    }
    setSwapping(true);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setDisplayIndex(activeIndex);
      requestAnimationFrame(() => setSwapping(false));
    }, 110);
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, [activeIndex, displayIndex]);

  const currentProof = PROOF_ITEMS[displayIndex] ?? PROOF_ITEMS[0];
  const headline = lang === 'vi' ? currentProof.viH1 : currentProof.enH1;
  const context = lang === 'vi' ? currentProof.viCtx : currentProof.enCtx;
  const contactHref = getRoutePath('contact', lang);
  const detailHref = getRoutePath(currentProof.targetPage, lang);

  const handleKeyDown = (idx: number, e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      const next = (idx + 1) % PROOF_ITEMS.length;
      setActiveProof(next);
      slotRefs.current[next]?.focus();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      const prev = (idx - 1 + PROOF_ITEMS.length) % PROOF_ITEMS.length;
      setActiveProof(prev);
      slotRefs.current[prev]?.focus();
    }
  };

  return (
    <section
      className="opening-shell"
      id="trang-chu"
      aria-label={lang === 'vi' ? 'Giới thiệu PTTC JSC' : 'PTTC JSC overview'}
    >
      <div className="ts-proofs">
        <h1 className={`title text-swap${swapping ? ' is-swapping' : ''}`} id="hero-headline">
          {headline}
        </h1>

        <div className="hero-intro">
          <p className={`context text-swap${swapping ? ' is-swapping' : ''}`} id="hero-context">
            {context}
          </p>
          <div className="hero-actions">
            <a className="ts-button" href={contactHref}>
              <span>{t(lang, 'cta_primary')}</span>
            </a>
            <a href={detailHref} className="hero-hotline font-medium">
              <span>{t(lang, 'hero_view_page')} →</span>
            </a>
            <a href="tel:+84974609103" className="hero-hotline tabular">
              <span>{t(lang, 'hotline_inline')}</span>
            </a>
          </div>
        </div>

        <div
          className="work"
          role="region"
          aria-label={lang === 'vi' ? 'Trình xem lĩnh vực hoạt động PTTC JSC' : 'PTTC JSC core operations preview'}
        >
          {PROOF_ITEMS.map((item, idx) => {
            const isCurrent = activeIndex === idx;
            return (
              <Button
                key={item.index}
                ref={(el) => {
                  slotRefs.current[idx] = el;
                }}
                type="button"
                className="proof-slot"
                aria-current={isCurrent ? 'true' : 'false'}
                aria-label={item.ariaLabel}
                onClick={() => setActiveProof(idx)}
                onKeyDown={(e) => handleKeyDown(idx, e)}
              >
                <span className="proof-frame">
                  <img
                    src={item.img}
                    alt={item.alt}
                    width={item.width}
                    height={item.height}
                    fetchPriority={idx === 0 ? 'high' : undefined}
                  />
                </span>
                <span className="proof-caption-bar">
                  <span className="proof-label">{t(lang, item.labelKey)}</span>
                  <span className="proof-jump">{t(lang, item.subKey)}</span>
                </span>
              </Button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
