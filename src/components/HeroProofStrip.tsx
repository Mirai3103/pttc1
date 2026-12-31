import * as React from 'react';
import { useStore } from '@nanostores/react';
import { Button } from '@base-ui/react/button';
import { $activeProof, setActiveProof, type Lang } from '../stores/siteStore';
import { t } from '../data/i18n';
import { PROOF_ITEMS } from '../data/proofs';
import { getRoutePath } from '../data/routes';
import { btnPrimary } from '../styles/ui';

interface HeroProofStripProps {
  lang: Lang;
}

const heroLinkClass =
  'inline-flex items-center min-h-[44px] text-shadow-link text-[0.9375rem] no-underline hover:text-white hover:underline';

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
  const detailLabel = lang === 'vi' ? currentProof.viLinkLabel : currentProof.enLinkLabel;
  const contactHref = getRoutePath('contact', lang);
  const detailHref = `${getRoutePath(currentProof.targetPage, lang)}${currentProof.targetQuery ?? ''}`;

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

  const textSwapState = swapping ? 'opacity-0 translate-y-1.5' : 'opacity-100 translate-y-0';

  return (
    <section
      className="bg-shadow-ground text-shadow-ink relative"
      id="trang-chu"
      aria-label={lang === 'vi' ? 'Giới thiệu PTTC JSC' : 'PTTC JSC overview'}
    >
      <div className="box-border grid isolate px-side pt-[1.25rem] pb-6 min-[761px]:pt-[clamp(1.25rem,2.4svh,2rem)] min-[761px]:pb-[clamp(1.25rem,2.6svh,2rem)] gap-y-[clamp(1.1rem,2.2svh,1.65rem)] gap-x-[clamp(1.5rem,3.5vw,3.5rem)] items-end grid-cols-1 min-[961px]:grid-cols-[minmax(0,6.2fr)_minmax(0,5.8fr)]">
        <h1
          id="hero-headline"
          className={`m-0 min-w-0 font-sans font-semibold text-[clamp(1.45rem,6.2vw,2.2rem)] min-[761px]:text-[clamp(1.65rem,2.6vw,2.55rem)] tracking-[-0.022em] leading-[1.15] text-balance text-white self-end break-words transition-[opacity,transform] duration-240 ease-editorial ${textSwapState}`}
        >
          {headline}
        </h1>

        <div className="m-0 min-w-0 flex flex-col items-start gap-3.5 self-end">
          <p
            id="hero-context"
            className={`m-0 text-[clamp(0.9375rem,1.08vw,1.0625rem)] max-w-[52ch] leading-[1.55] text-shadow-muted transition-[opacity,transform] duration-240 ease-editorial ${textSwapState}`}
          >
            {context}
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5">
            <a className={btnPrimary} href={contactHref}>
              <span>{t(lang, 'cta_primary')}</span>
            </a>
            <a href={detailHref} className={`${heroLinkClass} font-medium`}>
              <span>{detailLabel} →</span>
            </a>
            <a href="tel:+84974609103" className={`${heroLinkClass} tabular-nums`}>
              <span>{t(lang, 'hotline_inline')}</span>
            </a>
          </div>
        </div>

        <div
          className="m-0 min-w-0 min-h-0 min-[961px]:col-span-2 grid grid-cols-4 gap-[0.55rem] items-stretch min-[761px]:flex min-[761px]:items-end min-[761px]:justify-center min-[761px]:gap-[clamp(0.6rem,1.1vw,1.1rem)]"
          role="region"
          aria-label={lang === 'vi' ? 'Trình xem lĩnh vực hoạt động PTTC JSC' : 'PTTC JSC core operations preview'}
        >
          {PROOF_ITEMS.map((item, idx) => {
            const isCurrent = activeIndex === idx;
            const ariaLabel = lang === 'vi' ? item.viAriaLabel : item.enAriaLabel;
            const imgAlt = lang === 'vi' ? item.viAlt : item.enAlt;
            const shortLabel = lang === 'vi' ? item.viShortLabel : item.enShortLabel;

            return (
              <Button
                key={item.index}
                ref={(el) => {
                  slotRefs.current[idx] = el;
                }}
                type="button"
                className={`group min-w-0 min-h-[44px] flex flex-col items-stretch bg-transparent border-0 p-0 text-left text-inherit cursor-pointer transition-[flex,opacity] duration-[420ms] ease-editorial focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-4 ${
                  isCurrent
                    ? 'col-span-full -order-1 min-[761px]:order-none min-[761px]:flex-[3.15] opacity-100'
                    : 'col-span-1 min-[761px]:flex-1 opacity-82 hover:opacity-100 focus-visible:opacity-100'
                }`}
                aria-current={isCurrent ? 'true' : 'false'}
                aria-label={ariaLabel}
                onClick={() => setActiveProof(idx)}
                onKeyDown={(e) => handleKeyDown(idx, e)}
              >
                <span
                  className={`relative w-full overflow-hidden bg-shadow-frame transition-[aspect-ratio,max-height] duration-[360ms] ease-editorial ${
                    isCurrent
                      ? 'aspect-[16/10] max-h-[clamp(210px,42svh,380px)]'
                      : 'aspect-[4/3] max-h-[clamp(90px,18svh,165px)]'
                  }`}
                >
                  <img
                    src={item.img}
                    alt={imgAlt}
                    width={item.width}
                    height={item.height}
                    fetchPriority={idx === 0 ? 'high' : undefined}
                    className="block w-full h-full object-cover object-center transition-transform duration-[520ms] ease-editorial group-hover:scale-[1.025]"
                  />
                </span>
                <span
                  className={`flex items-baseline justify-between gap-2 border-t-2 ${
                    isCurrent
                      ? 'pt-[0.55rem] mt-[0.5rem] min-h-8 border-signal-bright'
                      : 'pt-[0.4rem] mt-[0.4rem] min-h-8 border-white/18 group-hover:border-white/55'
                  }`}
                >
                  {isCurrent ? (
                    <>
                      <span className="text-[0.9375rem] font-medium text-white leading-[1.3]">
                        {t(lang, item.labelKey)}
                      </span>
                      <span className="text-[0.8125rem] text-shadow-subtle shrink-0">
                        {t(lang, item.subKey)}
                      </span>
                    </>
                  ) : (
                    <span className="text-[0.72rem] min-[761px]:text-[0.8125rem] font-medium text-shadow-subtle group-hover:text-white leading-[1.3] line-clamp-2">
                      {shortLabel}
                    </span>
                  )}
                </span>
              </Button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
