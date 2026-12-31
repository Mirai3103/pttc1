import * as React from 'react';
import { Button } from '@base-ui/react/button';
import { Collapsible } from '@base-ui/react/collapsible';
import { Dialog } from '@base-ui/react/dialog';
import { t } from '../data/i18n';
import { CERT_IMAGES, type CertImageItem } from '../data/certificates';
import type { Lang } from '../stores/siteStore';
import { bandPaper, sectionHeading } from '../styles/ui';

interface CertificatesSectionProps {
  lang: Lang;
}

export default function CertificatesSection({ lang }: CertificatesSectionProps) {
  const [activeCert, setActiveCert] = React.useState<CertImageItem | null>(null);
  const [historyOpen, setHistoryOpen] = React.useState(false);

  const featuredCert = CERT_IMAGES[0];
  const secondaryCerts = CERT_IMAGES.slice(1);
  const modalTitle = activeCert ? (lang === 'vi' ? activeCert.titleVi : activeCert.titleEn) : '';

  return (
    <section className={bandPaper} id="chung-chi-nang-luc" aria-labelledby="heading-certs">
      <h2 className={sectionHeading} id="heading-certs">
        {t(lang, 'cert_h2')}
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 mt-7 items-start">
        {/* Credentials table + collapsible legal history */}
        <div className="lg:col-span-7 bg-surface border border-steel-200">
          <div className="px-5 sm:px-6 py-4 border-b border-steel-200 flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-base font-semibold text-steel-950 m-0">{t(lang, 'cert_table_title')}</h3>
            <span className="text-xs text-steel-500 tabular-nums whitespace-nowrap shrink-0">
              {t(lang, 'tax_code_lbl')}
            </span>
          </div>

          <div className="divide-y divide-steel-200 text-sm">
            <div className="px-5 sm:px-6 py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-2 items-baseline">
              <div className="sm:col-span-4 font-semibold text-steel-950">ISO 9001:2015</div>
              <div className="sm:col-span-8 text-steel-700">{t(lang, 'cert_r1')}</div>
            </div>
            <div className="px-5 sm:px-6 py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-2 items-baseline">
              <div className="sm:col-span-4 font-semibold text-steel-950">ISO 14001:2015</div>
              <div className="sm:col-span-8 text-steel-700">{t(lang, 'cert_r2')}</div>
            </div>
            <div className="px-5 sm:px-6 py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-2 items-baseline">
              <div className="sm:col-span-4 font-semibold text-steel-950">{t(lang, 'cert_r3_k')}</div>
              <div className="sm:col-span-8 text-steel-700">{t(lang, 'cert_r3_v')}</div>
            </div>
            <div className="px-5 sm:px-6 py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-2 items-baseline">
              <div className="sm:col-span-4 font-semibold text-steel-950">{t(lang, 'cert_r4_k')}</div>
              <div className="sm:col-span-8 text-steel-700">{t(lang, 'cert_r4_v')}</div>
            </div>
            <div className="px-5 sm:px-6 py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-2 items-baseline">
              <div className="sm:col-span-4 font-semibold text-steel-950">{t(lang, 'cert_r5_k')}</div>
              <div className="sm:col-span-8 text-steel-700">{t(lang, 'cert_r5_v')}</div>
            </div>

            {/* Folded Corporate History using Base UI Collapsible */}
            <div className="bg-steel-50/70">
              <Collapsible.Root open={historyOpen} onOpenChange={setHistoryOpen}>
                <Collapsible.Trigger className="w-full px-5 sm:px-6 py-3.5 min-h-[46px] flex items-center justify-between gap-2 bg-transparent border-0 text-left text-sm font-semibold text-pttc cursor-pointer hover:bg-steel-100/70 focus-visible:outline-2 focus-visible:outline-pttc">
                  <span>{t(lang, 'cert_history_toggle')}</span>
                  <span aria-hidden="true" className="text-base leading-none">
                    {historyOpen ? '−' : '+'}
                  </span>
                </Collapsible.Trigger>
                <Collapsible.Panel className="overflow-hidden">
                  <div className="px-5 sm:px-6 pb-4 text-sm text-steel-700 leading-relaxed">
                    {t(lang, 'cert_r6_v')}
                  </div>
                </Collapsible.Panel>
              </Collapsible.Root>
            </div>
          </div>
        </div>

        {/* Visual evidence scans (Lightbox via Base UI Dialog) */}
        <div className="lg:col-span-5 space-y-4">
          <Button
            type="button"
            id="cert-iso-btn"
            className="block w-full text-left p-0 border border-steel-200 bg-surface cursor-pointer group focus-visible:outline-2 focus-visible:outline-pttc"
            onClick={() => setActiveCert(featuredCert)}
          >
            <img
              src={featuredCert.src}
              alt={lang === 'vi' ? featuredCert.viAlt : featuredCert.enAlt}
              className="w-full h-auto block object-cover"
              width={featuredCert.width}
              height={featuredCert.height}
              loading="lazy"
            />
            <span className="flex flex-col gap-1 px-4 py-3 border-t border-steel-200">
              <span className="flex items-center justify-between text-sm font-medium text-steel-800 group-hover:text-pttc">
                <span>{t(lang, featuredCert.labelKey)}</span>
                <span aria-hidden="true">↗</span>
              </span>
              {(featuredCert.validityVi || featuredCert.validityEn) && (
                <span className="text-xs text-steel-600 tabular-nums">
                  {lang === 'vi' ? featuredCert.validityVi : featuredCert.validityEn}
                </span>
              )}
            </span>
          </Button>

          <div className="grid grid-cols-2 gap-4">
            {secondaryCerts.map((cert) => (
              <Button
                key={cert.id}
                type="button"
                className="block w-full text-left p-0 border border-steel-200 bg-surface cursor-pointer group focus-visible:outline-2 focus-visible:outline-pttc"
                onClick={() => setActiveCert(cert)}
              >
                <img
                  src={cert.src}
                  alt={lang === 'vi' ? cert.viAlt : cert.enAlt}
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

      {/* Base UI Dialog Lightbox for Certificates & Field Photos */}
      <Dialog.Root
        open={Boolean(activeCert)}
        onOpenChange={(open) => {
          if (!open) setActiveCert(null);
        }}
      >
        <Dialog.Portal>
          <Dialog.Backdrop className="fixed inset-0 z-90 bg-steel-950/82 transition-opacity duration-220 data-[starting-style]:opacity-0 data-[ending-style]:opacity-0" />
          <Dialog.Popup className="fixed top-1/2 left-1/2 z-91 -translate-x-1/2 -translate-y-1/2 w-[min(94vw,1080px)] max-h-[92vh] overflow-auto p-0 border-0 bg-shadow-ground text-surface shadow-modal transition-[opacity,transform] duration-240 ease-editorial data-[starting-style]:opacity-0 data-[starting-style]:translate-y-[calc(-50%+10px)] data-[starting-style]:scale-[0.97] data-[ending-style]:opacity-0 data-[ending-style]:translate-y-[calc(-50%+10px)] data-[ending-style]:scale-[0.97]">
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-white/15">
              <Dialog.Title className="m-0 text-sm sm:text-base font-medium text-white">
                {modalTitle}
              </Dialog.Title>
              <Dialog.Close className="min-w-[44px] min-h-[44px] px-3.5 bg-white/10 hover:bg-white/20 text-white border-0 rounded-[2px] cursor-pointer text-sm font-medium focus-visible:outline-2 focus-visible:outline-white">
                {t(lang, 'modal_close')}
              </Dialog.Close>
            </div>
            <div className="p-4 sm:p-6 bg-shadow-deep flex items-center justify-center">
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
