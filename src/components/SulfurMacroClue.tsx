import * as React from 'react';
import { useStore } from '@nanostores/react';
import { $lang } from '../stores/siteStore';
import { t } from '../data/i18n';

export default function SulfurMacroClue() {
  const lang = useStore($lang);
  const rootRef = React.useRef<HTMLDivElement>(null);
  const sceneRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const root = rootRef.current;
    const scene = sceneRef.current;
    if (!root || !scene) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const desktop = window.matchMedia('(min-width: 901px)');
    let raf = 0;

    const update = () => {
      raf = 0;
      if (prefersReducedMotion.matches || !desktop.matches) {
        root.removeAttribute('data-running');
        scene.style.removeProperty('--shift-base');
        return;
      }
      root.setAttribute('data-running', '');
      const rect = root.getBoundingClientRect();
      const top = parseFloat(getComputedStyle(scene).top) || 0;
      const length = rect.height - scene.offsetHeight;
      const raw = length > 1 ? (top - rect.top) / length : 1;
      const clamped = Math.max(0, Math.min(1, raw));
      const eased = clamped * clamped * (3 - 2 * clamped);
      const scale = 1 + 0.58 * (1 - eased) * (1 - eased);
      scene.style.setProperty('--shift-base', `scale(${scale.toFixed(4)})`);
    };

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    prefersReducedMotion.addEventListener('change', schedule);
    desktop.addEventListener('change', schedule);
    update();

    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      prefersReducedMotion.removeEventListener('change', schedule);
      desktop.removeEventListener('change', schedule);
    };
  }, []);

  return (
    <section className="ts-band ts-band--paper" id="can-canh-luu-huynh" aria-labelledby="heading-clue">
      <div className="piece-3-grid">
        <div className="piece-3-side" data-reveal="">
          <h2 className="ts-heading text-[clamp(1.35rem,2.1vw,2rem)]" id="heading-clue">
            {t(lang, 'clue_h2')}
          </h2>
          <p className="ts-lead text-[0.98rem]">{t(lang, 'clue_p')}</p>

          <figure className="m-0 mt-2">
            <img
              src="/assets/sulfur-warehouse.jpg"
              alt="Hàng loạt bao jumbo hóa chất và nguyên liệu được xếp gọn trong nhà kho tiêu chuẩn của PTTC JSC"
              className="w-full h-auto block object-cover aspect-[16/10] border border-steel-200"
              width={1600}
              height={846}
              loading="lazy"
            />
            <figcaption className="mt-2.5 text-sm text-steel-600">{t(lang, 'clue_cap_whole')}</figcaption>
          </figure>
        </div>

        <div className="piece-3-stage">
          <div ref={rootRef} data-taste-shift="reframe" aria-hidden="true">
            <div ref={sceneRef} className="ts-scene">
              <div className="ts-base">
                <img
                  src="/assets/sulfur-granules.jpg"
                  alt=""
                  width={1400}
                  height={1495}
                  loading="lazy"
                />
              </div>
            </div>
          </div>
          <p className="mt-3 text-sm text-steel-600 flex flex-wrap justify-between gap-2">
            <span>{t(lang, 'clue_cap_macro')}</span>
            <span className="tabular text-steel-500">Granular Sulfur · S ≥ 99.5%</span>
          </p>
        </div>
      </div>
    </section>
  );
}
