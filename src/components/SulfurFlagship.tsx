import * as React from 'react';
import { Button } from '@base-ui/react/button';
import { Toggle } from '@base-ui/react/toggle';
import { ToggleGroup } from '@base-ui/react/toggle-group';
import { addRfqItemAndJump, hydrateRfqStore, type Lang } from '../stores/siteStore';
import { SULFUR_RFQ_ID } from '../data/rfqCatalog';
import { t, type I18nKey } from '../data/i18n';
import { bandSurface, btnOutline, btnPrimary, mediaSwap, svcPhotoToggle } from '../styles/ui';

interface SulfurFlagshipProps {
  lang: Lang;
}

const SULFUR_VIEWS = {
  truck: {
    src: '/assets/sulfur-truck.jpg',
    width: 1600,
    height: 901,
    viAlt: 'Xe đầu kéo chở bao jumbo Lưu huỳnh hạt BSR do PTTC JSC phân phối độc quyền',
    enAlt: 'PTTC JSC flatbed truck loaded with exclusive BSR Granular Sulfur jumbo bags',
    labelKey: 'sulfur_view_truck' as I18nKey,
    capKey: 'sulfur_cap_truck' as I18nKey,
  },
  warehouse: {
    src: '/assets/sulfur-warehouse.jpg',
    width: 1600,
    height: 846,
    viAlt: 'Bao jumbo lưu huỳnh xếp gọn trong nhà kho kín của PTTC JSC',
    enAlt: 'BSR Granular Sulfur jumbo bags stacked inside PTTC JSC covered warehouse',
    labelKey: 'sulfur_view_warehouse' as I18nKey,
    capKey: 'sulfur_cap_warehouse' as I18nKey,
  },
  macro: {
    src: '/assets/sulfur-granules.jpg',
    width: 1400,
    height: 1495,
    viAlt: 'Cận cảnh hạt lưu huỳnh thương phẩm sản xuất tại Nhà máy Lọc dầu Bình Sơn',
    enAlt: 'Close-up of commercial Granular Sulfur produced at Binh Son Refinery',
    labelKey: 'sulfur_view_macro' as I18nKey,
    capKey: 'sulfur_cap_macro' as I18nKey,
  },
} as const;

type SulfurView = keyof typeof SULFUR_VIEWS;

export default function SulfurFlagship({ lang }: SulfurFlagshipProps) {
  const [view, setView] = React.useState<SulfurView>('truck');

  React.useEffect(() => {
    hydrateRfqStore();
  }, []);

  const activePhoto = SULFUR_VIEWS[view];

  return (
    <section className={bandSurface} id="luu-huynh-bsr" aria-label={t(lang, 'nav_sulfur')}>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Left (7 cols): Single consolidated media stage with 3-view switcher */}
        <div className="lg:col-span-7 space-y-4 min-w-0">
          <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-3">
            <p className="m-0 text-base text-steel-700 leading-relaxed max-w-xl">{t(lang, 'sulfur_p')}</p>
            <ToggleGroup
              value={[view]}
              onValueChange={(next) => {
                if (next.length > 0) setView(next[0] as SulfurView);
              }}
              className="grid grid-cols-3 sm:inline-flex w-full sm:w-auto max-w-full border border-control-border rounded-[2px] overflow-hidden divide-x divide-steel-200"
              aria-label={lang === 'vi' ? 'Chọn góc ảnh Lưu huỳnh BSR' : 'Switch BSR Sulfur photo'}
            >
              {(Object.keys(SULFUR_VIEWS) as SulfurView[]).map((key) => (
                <Toggle
                  key={key}
                  value={key}
                  className={`${svcPhotoToggle} whitespace-normal text-center leading-snug text-xs sm:text-[0.84rem] px-2 sm:px-[0.95rem]`}
                >
                  {t(lang, SULFUR_VIEWS[key].labelKey)}
                </Toggle>
              ))}
            </ToggleGroup>
          </div>

          <figure className="m-0 bg-steel-100 border border-steel-200 overflow-hidden">
            <img
              src={activePhoto.src}
              alt={lang === 'vi' ? activePhoto.viAlt : activePhoto.enAlt}
              className={`w-full h-auto block object-cover aspect-[16/10] max-h-[44svh] ${mediaSwap}`}
              width={activePhoto.width}
              height={activePhoto.height}
            />
            <figcaption className="px-4 py-3 bg-surface border-t border-steel-200 text-sm text-steel-600">
              {t(lang, activePhoto.capKey)}
            </figcaption>
          </figure>

          {/* Compact thumbnail strip for instant visual comparison of all 3 photos */}
          <div className="grid grid-cols-3 gap-3">
            {(Object.keys(SULFUR_VIEWS) as SulfurView[]).map((key) => {
              const photo = SULFUR_VIEWS[key];
              const isSelected = key === view;
              return (
                <Button
                  key={key}
                  type="button"
                  onClick={() => setView(key)}
                  aria-pressed={isSelected}
                  aria-label={t(lang, photo.labelKey)}
                  className={`p-0 bg-surface border cursor-pointer overflow-hidden text-left transition-colors focus-visible:outline-2 focus-visible:outline-pttc ${
                    isSelected ? 'border-pttc ring-1 ring-pttc' : 'border-steel-200 hover:border-steel-300'
                  }`}
                >
                  <img
                    src={photo.src}
                    alt={lang === 'vi' ? photo.viAlt : photo.enAlt}
                    className="w-full h-20 sm:h-24 object-cover block"
                    loading="lazy"
                  />
                </Button>
              );
            })}
          </div>
        </div>

        {/* Right (5 cols): Buyer specifications, packaging, COA/MSDS, delivery & direct CTA */}
        <aside className="lg:col-span-5 bg-steel-50 border border-steel-200 p-6 sm:p-7 space-y-6">
          <dl className="m-0 divide-y divide-steel-200 text-sm">
            <div className="pb-3.5">
              <dt className="text-steel-500">{t(lang, 'spec_origin_k')}</dt>
              <dd className="m-0 mt-1 font-semibold text-steel-950">{t(lang, 'spec_origin_v')}</dd>
            </div>
            <div className="py-3.5">
              <dt className="text-steel-500">{t(lang, 'spec_purity_k')}</dt>
              <dd className="m-0 mt-1 text-2xl font-semibold tabular-nums text-sulfur-ink">≥ 99.5%</dd>
            </div>
            <div className="py-3.5">
              <dt className="text-steel-500">{t(lang, 'spec_pack_k')}</dt>
              <dd className="m-0 mt-1 text-steel-800">{t(lang, 'spec_pack_v')}</dd>
            </div>
            <div className="py-3.5">
              <dt className="text-steel-500">{t(lang, 'spec_docs_k')}</dt>
              <dd className="m-0 mt-1 text-steel-800">{t(lang, 'spec_docs_v')}</dd>
            </div>
            <div className="py-3.5">
              <dt className="text-steel-500">{t(lang, 'spec_apps_k')}</dt>
              <dd className="m-0 mt-1 text-steel-800 leading-relaxed">{t(lang, 'spec_apps_v')}</dd>
            </div>
            <div className="py-3.5">
              <dt className="text-steel-500">{t(lang, 'spec_delivery_k')}</dt>
              <dd className="m-0 mt-1 text-steel-800">{t(lang, 'spec_delivery_v')}</dd>
            </div>
            <div className="pt-3.5">
              <dt className="text-steel-500">{t(lang, 'spec_direct_k')}</dt>
              <dd className="m-0 mt-1 font-semibold tabular-nums text-steel-950">
                <a href="tel:+84974609103" className="text-pttc hover:underline whitespace-nowrap">
                  {t(lang, 'phone_sales_num')}
                </a>{' '}
                <span>{t(lang, 'sales_rep')}</span>
              </dd>
            </div>
          </dl>

          <div className="flex flex-wrap gap-3 pt-1">
            <Button
              type="button"
              className={`${btnPrimary} w-full sm:w-auto flex-1`}
              onClick={() => addRfqItemAndJump(SULFUR_RFQ_ID, 'sulfur', lang)}
            >
              <span>{t(lang, 'sulfur_cta')}</span>
            </Button>
            <a href="tel:+84974609103" className={`${btnOutline} w-full sm:w-auto`}>
              <span className="tabular-nums">{t(lang, 'f_call')}</span>
            </a>
          </div>
        </aside>
      </div>
    </section>
  );
}
