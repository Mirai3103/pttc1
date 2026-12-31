import * as React from 'react';
import { Button } from '@base-ui/react/button';
import { Collapsible } from '@base-ui/react/collapsible';
import { Dialog } from '@base-ui/react/dialog';
import { t } from '../data/i18n';
import { CERT_IMAGES, type CertImageItem } from '../data/certificates';
import type { Lang } from '../stores/siteStore';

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
    <section className="ts-band ts-band--paper" id="chung-chi-nang-luc" aria-labelledby="heading-certs">
      <h2 className="ts-heading" id="heading-certs">
        {t(lang, 'cert_h2')}
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 mt-7 items-start">
        {/* Credentials table + collapsible legal history */}
        <div className="lg:col-span-7 bg-white border border-steel-200">
          <div className="px-5 sm:px-6 py-4 border-b border-steel-200 flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-base font-semibold text-steel-950 m-0">{t(lang, 'cert_table_title')}</h3>
            <span className="text-xs text-steel-500 tabular whitespace-nowrap shrink-0">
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

      {/* Concise About strip (no redundant ISO or 99.5% counters) */}
      <div className="mt-10 pt-8 border-t border-steel-200 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
        <div className="lg:col-span-3">
          <img
            src="/assets/pttc-hq-team.jpg"
            alt="Tập thể cán bộ nhân viên PTTC JSC trước trụ sở chính tại Quảng Ngãi"
            className="w-full h-auto block object-cover object-[center_64%] aspect-[4/3] border border-steel-200"
            width={1200}
            height={1600}
            loading="lazy"
          />
        </div>
        <div className="lg:col-span-9 space-y-2.5">
          <h3 className="text-lg sm:text-xl font-semibold text-steel-950 m-0">{t(lang, 'about_h3')}</h3>
          <p className="m-0 text-base text-steel-700 leading-relaxed max-w-2xl">{t(lang, 'about_p')}</p>
          <p className="m-0 text-sm text-steel-500">{t(lang, 'about_leader')}</p>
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
