import * as React from 'react';
import { useStore } from '@nanostores/react';
import { Button } from '@base-ui/react/button';
import { $lang, addRfqItemAndJump } from '../stores/siteStore';
import { t } from '../data/i18n';

const SULFUR_RFQ_LABEL = 'Lưu huỳnh hạt BSR 99.5% (Độc quyền phân phối)';

export default function SulfurFlagship() {
  const lang = useStore($lang);

  return (
    <section className="ts-band ts-band--surface" id="luu-huynh-bsr" aria-labelledby="heading-sulfur">
      <div className="piece-2-grid">
        <figure className="piece-2-media m-0" data-reveal="media">
          <img
            src="/assets/sulfur-truck.jpg"
            alt="Xe đầu kéo chở bao jumbo Lưu huỳnh hạt BSR 99.5% do PTTC JSC phân phối độc quyền"
            className="w-full h-auto block object-cover aspect-[16/9] max-h-[54svh] border border-steel-200"
            width={1600}
            height={901}
          />
          <figcaption className="mt-3 text-sm text-steel-600 flex flex-wrap justify-between gap-2">
            <span>{t(lang, 'sulfur_cap')}</span>
            <span className="tabular text-steel-500">BSR · Granular Sulfur 99.5%</span>
          </figcaption>
        </figure>

        <aside
          className="piece-2-meta border-t border-steel-200 pt-5 lg:border-t-0 lg:border-l lg:pl-7 lg:pt-0"
          data-reveal=""
          style={{ '--reveal-delay': '110ms' } as React.CSSProperties}
        >
          <dl className="m-0 space-y-4 text-sm">
            <div>
              <dt className="text-steel-500">{t(lang, 'spec_origin_k')}</dt>
              <dd className="m-0 mt-1 font-medium text-steel-950">{t(lang, 'spec_origin_v')}</dd>
            </div>
            <div>
              <dt className="text-steel-500">{t(lang, 'spec_purity_k')}</dt>
              <dd className="m-0 mt-1 text-2xl font-semibold tabular text-sulfur-ink">99.5%</dd>
            </div>
            <div>
              <dt className="text-steel-500">{t(lang, 'spec_apps_k')}</dt>
              <dd className="m-0 mt-1 text-steel-800 leading-relaxed">{t(lang, 'spec_apps_v')}</dd>
            </div>
            <div>
              <dt className="text-steel-500">{t(lang, 'spec_direct_k')}</dt>
              <dd className="m-0 mt-1 font-semibold tabular text-steel-950">
                <a href="tel:+84974609103" className="text-pttc hover:underline whitespace-nowrap">
                  {t(lang, 'phone_sales_num')}
                </a>{' '}
                <span>{t(lang, 'sales_rep')}</span>
              </dd>
            </div>
          </dl>
        </aside>

        <div
          className="piece-2-head"
          data-reveal=""
          style={{ '--reveal-delay': '70ms' } as React.CSSProperties}
        >
          <h2 className="ts-heading" id="heading-sulfur">
            {t(lang, 'sulfur_h2')}
          </h2>
          <div className="mt-5 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <p className="ts-lead">{t(lang, 'sulfur_lead')}</p>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Button
                type="button"
                className="ts-button"
                onClick={() => addRfqItemAndJump(SULFUR_RFQ_LABEL, 'sulfur')}
              >
                <span>{t(lang, 'sulfur_cta')}</span>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
