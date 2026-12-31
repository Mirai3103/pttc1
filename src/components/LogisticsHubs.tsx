import * as React from 'react';
import { useStore } from '@nanostores/react';
import { Tabs } from '@base-ui/react/tabs';
import { $lang } from '../stores/siteStore';
import { t } from '../data/i18n';
import { WAREHOUSE_HUBS, type HubId } from '../data/hubs';

export default function LogisticsHubs() {
  const lang = useStore($lang);
  const [activeHubId, setActiveHubId] = React.useState<HubId>('dongdinh');

  const activeHub = WAREHOUSE_HUBS.find((h) => h.id === activeHubId) ?? WAREHOUSE_HUBS[0];

  const handleHubChange = (value: string | number | null) => {
    if (value === 'dongdinh' || value === 'tinhphong' || value === 'thanhhoa') {
      setActiveHubId(value);
    }
  };

  return (
    <section className="ts-band ts-band--surface" id="kho-bai-logistics" aria-labelledby="heading-logistics">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
        <div className="lg:col-span-8" data-reveal="">
          <h2 className="ts-heading" id="heading-logistics">
            {t(lang, 'log_h2')}
          </h2>
        </div>
        <div className="lg:col-span-4">
          <p className="ts-lead text-[0.98rem]">{t(lang, 'log_lead')}</p>
        </div>
      </div>

      {/* Base UI Tabs for 3-Hub Logistics Switcher */}
      <Tabs.Root value={activeHubId} onValueChange={handleHubChange}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 mt-10 items-start">
          <div className="lg:col-span-5 space-y-3">
            <Tabs.List className="space-y-3 flex flex-col" aria-label="Hệ thống kho bãi PTTC JSC">
              {WAREHOUSE_HUBS.map((hub) => {
                const isSelected = hub.id === activeHubId;
                return (
                  <Tabs.Tab
                    key={hub.id}
                    value={hub.id}
                    className={`hub-btn w-full text-left p-5 border rounded-[2px] cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-pttc ${
                      isSelected
                        ? 'border-pttc bg-pttc-light/45'
                        : 'border-steel-200 bg-white hover:border-steel-300'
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

            {/* Minimalist architectural corridor schematic (bilingual SVG text nodes) */}
            <div className="mt-4 p-5 bg-steel-50 border border-steel-200">
              <div className="text-xs font-medium text-steel-500 mb-3">{t(lang, 'corridor_label')}</div>
              <svg
                viewBox="0 0 460 92"
                className="w-full h-auto block"
                role="img"
                aria-label="Sơ đồ tuyến vận chuyển PTTC JSC kết nối Kho Đồng Dinh, KCN Tịnh Phong, Lọc dầu Bình Sơn và Kho Thanh Hóa"
              >
                <line x1="36" y1="36" x2="424" y2="36" stroke="#B7C4D3" strokeWidth="2" />
                <line
                  id="corridor-active-line"
                  className="corridor-active-line"
                  x1="36"
                  y1="36"
                  x2={activeHub.corridorX}
                  y2="36"
                  stroke="#155B98"
                  strokeWidth="2.5"
                />

                {/* Stop 1 */}
                <circle
                  cx="36"
                  cy="36"
                  r="14"
                  fill="#155B98"
                  className={`corridor-node-ring${activeHubId === 'dongdinh' ? ' is-active' : ''}`}
                />
                <circle cx="36" cy="36" r="6" fill="#155B98" />
                <text
                  x="36"
                  y="62"
                  textAnchor="middle"
                  fill="#101720"
                  fontSize="11"
                  fontWeight="600"
                  fontFamily="Be Vietnam Pro, sans-serif"
                >
                  {t(lang, 'svg_s1_t')}
                </text>
                <text
                  x="36"
                  y="78"
                  textAnchor="middle"
                  fill="#526274"
                  fontSize="10"
                  fontFamily="Be Vietnam Pro, sans-serif"
                >
                  {t(lang, 'svg_s1_s')}
                </text>

                {/* Stop 2 */}
                <circle
                  cx="155"
                  cy="36"
                  r="14"
                  fill="#155B98"
                  className={`corridor-node-ring${activeHubId === 'tinhphong' ? ' is-active' : ''}`}
                />
                <circle cx="155" cy="36" r="6" fill="#155B98" />
                <text
                  x="155"
                  y="62"
                  textAnchor="middle"
                  fill="#101720"
                  fontSize="11"
                  fontWeight="600"
                  fontFamily="Be Vietnam Pro, sans-serif"
                >
                  {t(lang, 'svg_s2_t')}
                </text>
                <text
                  x="155"
                  y="78"
                  textAnchor="middle"
                  fill="#526274"
                  fontSize="10"
                  fontFamily="Be Vietnam Pro, sans-serif"
                >
                  {t(lang, 'svg_s2_s')}
                </text>

                {/* Stop 3 */}
                <circle cx="285" cy="36" r="6" fill="#C28A0A" />
                <text
                  x="285"
                  y="62"
                  textAnchor="middle"
                  fill="#101720"
                  fontSize="11"
                  fontWeight="600"
                  fontFamily="Be Vietnam Pro, sans-serif"
                >
                  {t(lang, 'svg_s3_t')}
                </text>
                <text
                  x="285"
                  y="78"
                  textAnchor="middle"
                  fill="#6B4C03"
                  fontSize="10"
                  fontFamily="Be Vietnam Pro, sans-serif"
                >
                  {t(lang, 'svg_s3_s')}
                </text>

                {/* Stop 4 */}
                <circle
                  cx="424"
                  cy="36"
                  r="14"
                  fill="#155B98"
                  className={`corridor-node-ring${activeHubId === 'thanhhoa' ? ' is-active' : ''}`}
                />
                <circle cx="424" cy="36" r="6" fill="#155B98" />
                <text
                  x="424"
                  y="62"
                  textAnchor="middle"
                  fill="#101720"
                  fontSize="11"
                  fontWeight="600"
                  fontFamily="Be Vietnam Pro, sans-serif"
                >
                  {t(lang, 'svg_s4_t')}
                </text>
                <text
                  x="424"
                  y="78"
                  textAnchor="middle"
                  fill="#526274"
                  fontSize="10"
                  fontFamily="Be Vietnam Pro, sans-serif"
                >
                  {t(lang, 'svg_s4_s')}
                </text>
              </svg>
            </div>
          </div>

          {/* Right: Active Hub Photo + Operational Logistics Checklist */}
          <div
            className="lg:col-span-7 space-y-5"
            data-reveal="media"
            style={{ '--reveal-delay': '80ms' } as React.CSSProperties}
          >
            <figure className="m-0 bg-steel-100 border border-steel-200 overflow-hidden">
              <img
                id="hub-photo"
                src={activeHub.img}
                alt={activeHub.alt}
                className="w-full h-auto block object-cover aspect-[16/10] media-swap"
                width={1600}
                height={1200}
                loading="lazy"
              />
              <figcaption
                id="hub-caption"
                className="p-4 bg-white border-t border-steel-200 text-sm text-steel-700 text-swap"
              >
                {lang === 'vi' ? activeHub.viCaption : activeHub.enCaption}
              </figcaption>
            </figure>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
              <div className="p-4 bg-steel-50 border border-steel-200">
                <div className="text-sm font-semibold text-steel-950">{t(lang, 'log_c1_t')}</div>
                <p className="m-0 mt-1 text-sm text-steel-600 leading-relaxed">{t(lang, 'log_c1_p')}</p>
              </div>
              <div className="p-4 bg-steel-50 border border-steel-200">
                <div className="text-sm font-semibold text-steel-950">{t(lang, 'log_c2_t')}</div>
                <p className="m-0 mt-1 text-sm text-steel-600 leading-relaxed">{t(lang, 'log_c2_p')}</p>
              </div>
              <div className="p-4 bg-steel-50 border border-steel-200">
                <div className="text-sm font-semibold text-steel-950">{t(lang, 'log_c3_t')}</div>
                <p className="m-0 mt-1 text-sm text-steel-600 leading-relaxed">{t(lang, 'log_c3_p')}</p>
              </div>
            </div>
          </div>
        </div>
      </Tabs.Root>
    </section>
  );
}
