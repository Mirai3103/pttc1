import * as React from 'react';
import { useStore } from '@nanostores/react';
import { Button } from '@base-ui/react/button';
import { Dialog } from '@base-ui/react/dialog';
import { $lang } from '../stores/siteStore';
import { t } from '../data/i18n';
import { CERT_IMAGES, type CertImageItem } from '../data/certificates';

interface CountUpProps {
  from: number;
  to: number;
  decimals?: number;
  suffix?: string;
}

function CountUp({ from, to, decimals = 0, suffix = '' }: CountUpProps) {
  const formattedFinal = (decimals ? to.toFixed(decimals) : String(to)) + suffix;
  const [display, setDisplay] = React.useState(formattedFinal);
  const elRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const el = elRef.current;
    if (!el || typeof IntersectionObserver !== 'function') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let rafId = 0;
    const obs = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        obs.disconnect();
        const start = performance.now();
        const duration = 680;
        const step = (now: number) => {
          const p = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - p, 3);
          const val = from + (to - from) * eased;
          if (p < 1) {
            setDisplay((decimals ? val.toFixed(decimals) : String(Math.round(val))) + suffix);
            rafId = requestAnimationFrame(step);
          } else {
            setDisplay(formattedFinal);
          }
        };
        rafId = requestAnimationFrame(step);
      },
      { threshold: 0.4 }
    );

    obs.observe(el);
    return () => {
      obs.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [from, to, decimals, suffix, formattedFinal]);

  return (
    <div ref={elRef} className="text-2xl sm:text-3xl font-semibold tabular text-steel-950">
      {display}
    </div>
  );
}

export default function CertificatesSection() {
  const lang = useStore($lang);
  const [activeCert, setActiveCert] = React.useState<CertImageItem | null>(null);

  const featuredCert = CERT_IMAGES[0];
  const secondaryCerts = CERT_IMAGES.slice(1);

  const modalTitle = activeCert ? (lang === 'vi' ? activeCert.titleVi : activeCert.titleEn) : '';

  return (
    <section className="ts-band ts-band--paper" id="chung-chi-nang-luc" aria-labelledby="heading-certs">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
        <div className="lg:col-span-7" data-reveal="">
          <h2 className="ts-heading" id="heading-certs">
            {t(lang, 'cert_h2')}
          </h2>
        </div>
        <div className="lg:col-span-5">
          <p className="ts-lead text-[0.98rem]">{t(lang, 'cert_lead')}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 mt-10 items-start">
        <div className="lg:col-span-7 bg-white border border-steel-200">
          <div className="px-6 py-4 border-b border-steel-200 flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-base font-semibold text-steel-950 m-0">{t(lang, 'cert_table_title')}</h3>
            <span className="text-xs text-steel-500 tabular whitespace-nowrap shrink-0">
              {t(lang, 'tax_code_lbl')}
            </span>
          </div>

          <div className="divide-y divide-steel-200 text-sm">
            <div className="px-6 py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 items-baseline">
              <div className="sm:col-span-4 font-semibold text-steel-950">ISO 9001:2015</div>
              <div className="sm:col-span-8 text-steel-700">{t(lang, 'cert_r1')}</div>
            </div>
            <div className="px-6 py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 items-baseline">
              <div className="sm:col-span-4 font-semibold text-steel-950">ISO 14001:2015</div>
              <div className="sm:col-span-8 text-steel-700">{t(lang, 'cert_r2')}</div>
            </div>
            <div className="px-6 py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 items-baseline">
              <div className="sm:col-span-4 font-semibold text-steel-950">{t(lang, 'cert_r3_k')}</div>
              <div className="sm:col-span-8 text-steel-700">{t(lang, 'cert_r3_v')}</div>
            </div>
            <div className="px-6 py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 items-baseline">
              <div className="sm:col-span-4 font-semibold text-steel-950">{t(lang, 'cert_r4_k')}</div>
              <div className="sm:col-span-8 text-steel-700">{t(lang, 'cert_r4_v')}</div>
            </div>
            <div className="px-6 py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 items-baseline">
              <div className="sm:col-span-4 font-semibold text-steel-950">{t(lang, 'cert_r5_k')}</div>
              <div className="sm:col-span-8 text-steel-700">{t(lang, 'cert_r5_v')}</div>
            </div>
            <div className="px-6 py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 items-baseline bg-steel-50/70">
              <div className="sm:col-span-4 font-semibold text-steel-950">{t(lang, 'cert_r6_k')}</div>
              <div className="sm:col-span-8 text-steel-700">{t(lang, 'cert_r6_v')}</div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <Button
            type="button"
            id="cert-iso-btn"
            className="block w-full text-left p-0 border border-steel-200 bg-white cursor-pointer group focus-visible:outline-2 focus-visible:outline-pttc"
            onClick={() => setActiveCert(featuredCert)}
          >
            <img
              src={featuredCert.src}
              alt={featuredCert.alt}
              className="w-full h-auto block object-cover"
              width={featuredCert.width}
              height={featuredCert.height}
              loading="lazy"
            />
            <span className="flex items-center justify-between min-h-[44px] px-4 py-2.5 text-sm text-steel-700 border-t border-steel-200 group-hover:text-pttc">
              <span>{t(lang, featuredCert.labelKey)}</span>
              <span aria-hidden="true">↗</span>
            </span>
          </Button>

          <div className="grid grid-cols-2 gap-4">
            {secondaryCerts.map((cert) => (
              <Button
                key={cert.id}
                type="button"
                className="block w-full text-left p-0 border border-steel-200 bg-white cursor-pointer group focus-visible:outline-2 focus-visible:outline-pttc"
                onClick={() => setActiveCert(cert)}
              >
                <img
                  src={cert.src}
                  alt={cert.alt}
                  className="w-full h-auto block object-cover aspect-[4/3]"
                  width={cert.width}
                  height={cert.height}
                  loading="lazy"
                />
                <span className="flex items-center min-h-[44px] px-3 py-2 text-xs text-steel-600 border-t border-steel-200 group-hover:text-pttc">
                  {t(lang, cert.labelKey)}
                </span>
              </Button>
            ))}
          </div>
        </div>
      </div>

      {/* About PTTC JSC Team & Leadership strip */}
      <div className="mt-12 pt-10 border-t border-steel-200 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-4">
          <img
            src="/assets/pttc-hq-team.jpg"
            alt="Tập thể cán bộ nhân viên PTTC JSC trước trụ sở chính tại Quảng Ngãi"
            className="w-full h-auto block object-cover object-[center_64%] aspect-[4/4] border border-steel-200"
            width={1200}
            height={1600}
            loading="lazy"
          />
        </div>
        <div className="lg:col-span-8 space-y-4">
          <h3 className="text-xl sm:text-2xl font-medium text-steel-950 m-0">{t(lang, 'about_h3')}</h3>
          <p className="ts-lead text-[0.98rem] max-w-none">{t(lang, 'about_p')}</p>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(8.5rem,1fr))] gap-4 pt-2" data-reveal="">
            <div>
              <CountUp from={2000} to={2014} />
              <div className="text-xs sm:text-sm text-steel-600 mt-0.5">{t(lang, 'stat_yr')}</div>
            </div>
            <div>
              <CountUp from={0} to={3} />
              <div className="text-xs sm:text-sm text-steel-600 mt-0.5">{t(lang, 'stat_wh')}</div>
            </div>
            <div>
              <CountUp from={0} to={2} suffix=" ISO" />
              <div className="text-xs sm:text-sm text-steel-600 mt-0.5">9001:2015 &amp; 14001:2015</div>
            </div>
            <div>
              <CountUp from={90} to={99.5} decimals={1} suffix="%" />
              <div className="text-xs sm:text-sm text-steel-600 mt-0.5">{t(lang, 'stat_sf')}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Base UI Dialog Lightbox for Certificates & Field Photos */}
      <Dialog.Root
        open={Boolean(activeCert)}
        onOpenChange={(open) => {
          if (!open) setActiveCert(null);
        }}
      >
        <Dialog.Portal>
          <Dialog.Backdrop className="cert-modal-backdrop" />
          <Dialog.Popup className="cert-modal-popup">
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-white/15">
              <Dialog.Title className="m-0 text-sm sm:text-base font-medium text-white">
                {modalTitle}
              </Dialog.Title>
              <Dialog.Close className="min-w-[44px] min-h-[44px] px-3.5 bg-white/10 hover:bg-white/20 text-white border-0 rounded-[2px] cursor-pointer text-sm font-medium focus-visible:outline-2 focus-visible:outline-white">
                {t(lang, 'modal_close')}
              </Dialog.Close>
            </div>
            <div className="p-4 sm:p-6 bg-[#0B1016] flex items-center justify-center">
              {activeCert && (
                <img
                  src={activeCert.src}
                  alt={modalTitle}
                  className="max-w-full max-h-[76vh] w-auto h-auto object-contain block"
                />
              )}
            </div>
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  );
}
