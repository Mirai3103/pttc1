import * as React from 'react';
import { Tabs } from '@base-ui/react/tabs';
import { t } from '../data/i18n';
import { WAREHOUSE_HUBS, type HubId } from '../data/hubs';
import type { Lang } from '../stores/siteStore';
import { bandSurface, mediaSwap, sectionHeading, sectionLead } from '../styles/ui';

interface LogisticsHubsProps {
  lang: Lang;
}

const corridorNodeRingBase =
  'fill-pttc transition-[r,opacity] duration-300 ease-editorial';

export default function LogisticsHubs({ lang }: LogisticsHubsProps) {
  const [activeHubId, setActiveHubId] = React.useState<HubId>('dongdinh');

  const activeHub = WAREHOUSE_HUBS.find((h) => h.id === activeHubId) ?? WAREHOUSE_HUBS[0];

  const handleHubChange = (value: string | number | null) => {
    if (value === 'dongdinh' || value === 'tinhphong' || value === 'thanhhoa') {
      setActiveHubId(value);
    }
  };

  return (
    <section className={bandSurface} id="kho-bai-logistics" aria-labelledby="heading-logistics">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <h2 className={sectionHeading} id="heading-logistics">
          {t(lang, 'log_h2')}
        </h2>
        <p className={`${sectionLead} text-[0.98rem]`}>{t(lang, 'log_lead')}</p>
      </div>

      {/* Base UI Tabs for 3-Hub Logistics Switcher */}
      <Tabs.Root value={activeHubId} onValueChange={handleHubChange}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 mt-8 items-start">
          <div className="lg:col-span-5 space-y-3">
            <Tabs.List
              className="space-y-3 flex flex-col"
              aria-label={lang === 'vi' ? 'Hệ thống kho bãi PTTC JSC' : 'PTTC JSC warehouse hubs'}
            >
              {WAREHOUSE_HUBS.map((hub) => {
                const isSelected = hub.id === activeHubId;
                return (
                  <Tabs.Tab
                    key={hub.id}
                    value={hub.id}
                    className={`w-full text-left p-4 sm:p-5 border rounded-[2px] cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-pttc ${
                      isSelected
                        ? 'border-pttc bg-pttc-light/45'
                        : 'border-steel-200 bg-surface hover:border-steel-300'
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-semibold text-steel-950 text-base">{t(lang, hub.titleKey)}</span>
                      <span className={`text-xs font-medium ${isSelected ? 'text-pttc' : 'text-steel-500'}`}>
                        {t(lang, hub.tagKey)}
                      </span>
                    </div>
                    <p className="m-0 mt-1.5 text-sm text-steel-700 leading-relaxed">
                      {t(lang, hub.addrKey)}
                    </p>
                  </Tabs.Tab>
                );
              })}
            </Tabs.List>

            {/* Corridor schematic */}
            <div className="mt-4 p-4 sm:p-5 bg-steel-50 border border-steel-200">
              <div className="text-xs font-medium text-steel-500 mb-3">{t(lang, 'corridor_label')}</div>
              <svg
                viewBox="0 0 460 92"
                className="w-full h-auto block"
                role="img"
                aria-label={
                  lang === 'vi'
                    ? 'Sơ đồ tuyến vận chuyển PTTC JSC kết nối Kho Đồng Dinh, KCN Tịnh Phong, Lọc dầu Bình Sơn và Kho Thanh Hóa'
                    : 'PTTC JSC supply corridor connecting Dong Dinh Warehouse, Tinh Phong IZ, BSR Dung Quat Refinery, and Thanh Hoa Warehouse'
                }
              >
                <line x1="36" y1="36" x2="424" y2="36" className="stroke-track" strokeWidth="2" />
                <line
                  id="corridor-active-line"
                  className="stroke-pttc transition-[x2] duration-[420ms] ease-editorial"
                  x1="36"
                  y1="36"
                  x2={activeHub.corridorX}
                  y2="36"
                  strokeWidth="2.5"
                />

                {/* Stop 1 */}
                <circle
                  cx="36"
                  cy="36"
                  r="14"
                  className={`${corridorNodeRingBase} ${activeHubId === 'dongdinh' ? 'opacity-25' : 'opacity-0'}`}
                />
                <circle cx="36" cy="36" r="6" className="fill-pttc" />
                <text x="36" y="62" textAnchor="middle" className="fill-ink font-sans text-[11px] font-semibold">
                  {t(lang, 'svg_s1_t')}
                </text>
                <text x="36" y="78" textAnchor="middle" className="fill-steel-500 font-sans text-[10px]">
                  {t(lang, 'svg_s1_s')}
                </text>

                {/* Stop 2 */}
                <circle
                  cx="155"
                  cy="36"
                  r="14"
                  className={`${corridorNodeRingBase} ${activeHubId === 'tinhphong' ? 'opacity-25' : 'opacity-0'}`}
                />
                <circle cx="155" cy="36" r="6" className="fill-pttc" />
                <text x="155" y="62" textAnchor="middle" className="fill-ink font-sans text-[11px] font-semibold">
                  {t(lang, 'svg_s2_t')}
                </text>
                <text x="155" y="78" textAnchor="middle" className="fill-steel-500 font-sans text-[10px]">
                  {t(lang, 'svg_s2_s')}
                </text>

                {/* Stop 3 */}
                <circle cx="285" cy="36" r="6" className="fill-sulfur" />
                <text x="285" y="62" textAnchor="middle" className="fill-ink font-sans text-[11px] font-semibold">
                  {t(lang, 'svg_s3_t')}
                </text>
                <text x="285" y="78" textAnchor="middle" className="fill-sulfur-ink font-sans text-[10px]">
                  {t(lang, 'svg_s3_s')}
                </text>

                {/* Stop 4 */}
                <circle
                  cx="424"
                  cy="36"
                  r="14"
                  className={`${corridorNodeRingBase} ${activeHubId === 'thanhhoa' ? 'opacity-25' : 'opacity-0'}`}
                />
                <circle cx="424" cy="36" r="6" className="fill-pttc" />
                <text x="424" y="62" textAnchor="middle" className="fill-ink font-sans text-[11px] font-semibold">
                  {t(lang, 'svg_s4_t')}
                </text>
                <text x="424" y="78" textAnchor="middle" className="fill-steel-500 font-sans text-[10px]">
                  {t(lang, 'svg_s4_s')}
                </text>
              </svg>
            </div>
          </div>

          {/* Right: Active Hub Photo */}
          <div className="lg:col-span-7">
            <figure className="m-0 bg-steel-100 border border-steel-200 overflow-hidden">
              <img
                id="hub-photo"
                src={activeHub.img}
                alt={lang === 'vi' ? activeHub.viAlt : activeHub.enAlt}
                className={`w-full h-auto block object-cover aspect-[16/10] max-h-[420px] ${mediaSwap}`}
                width={1600}
                height={1200}
              />
              <figcaption
                id="hub-caption"
                className="p-4 bg-surface border-t border-steel-200 text-sm text-steel-700"
              >
                {lang === 'vi' ? activeHub.viCaption : activeHub.enCaption}
              </figcaption>
            </figure>
          </div>
        </div>
      </Tabs.Root>
    </section>
  );
}
