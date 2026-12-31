import * as React from 'react';
import { useStore } from '@nanostores/react';
import { Toggle } from '@base-ui/react/toggle';
import { ToggleGroup } from '@base-ui/react/toggle-group';
import { $lang, $selectedRfqItems, toggleRfqItem } from '../stores/siteStore';
import { t } from '../data/i18n';

const SERVICE_RFQ = 'Dịch vụ làm sạch hóa chất / Nạp xúc tác / Chống ăn mòn Belzona';
const EQUIP_RFQ = 'Vật tư thiết bị & Phụ tùng (Trao đổi nhiệt, Van, Bơm, Ổ trục)';

const CLEANING_VIEWS = {
  deck: {
    src: '/assets/chemical-cleaning.jpg',
    alt: 'Làm sạch áp lực cao ngoài trời tại nhà máy lọc dầu',
  },
  vessel: {
    src: '/assets/cleaning-vessel.jpg',
    alt: 'Nhân sự mặc bảo hộ kiểm tra làm sạch bên trong thiết bị tháp công nghiệp',
  },
} as const;

const EQUIP_VIEWS = {
  bundle: {
    src: '/assets/heat-exchanger-bundle.jpg',
    alt: 'Bó ống trao đổi nhiệt tại phân xưởng lọc dầu',
  },
  api: {
    src: '/assets/api-heat-exchanger.png',
    alt: 'Thiết bị trao đổi nhiệt dạng ống chùm API Heat Transfer',
  },
} as const;

type CleaningView = keyof typeof CLEANING_VIEWS;
type EquipView = keyof typeof EQUIP_VIEWS;

export default function TechnicalServices() {
  const lang = useStore($lang);
  const selectedItems = useStore($selectedRfqItems);

  const [cleanView, setCleanView] = React.useState<CleaningView>('deck');
  const [equipView, setEquipView] = React.useState<EquipView>('bundle');

  const isServicePicked = selectedItems.includes(SERVICE_RFQ);
  const isEquipPicked = selectedItems.includes(EQUIP_RFQ);

  const activeCleanPhoto = CLEANING_VIEWS[cleanView];
  const activeEquipPhoto = EQUIP_VIEWS[equipView];

  return (
    <section className="ts-band ts-band--paper" id="dich-vu-ky-thuat" aria-labelledby="heading-services">
      <div className="max-w-3xl" data-reveal="">
        <h2 className="ts-heading" id="heading-services">
          {t(lang, 'svc_h2')}
        </h2>
        <p className="ts-lead mt-4">{t(lang, 'svc_lead')}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 mt-10">
        {/* Left Side: Technical & Cleaning Services */}
        <article className="bg-white border border-steel-200 flex flex-col" data-reveal="media">
          <div className="relative bg-steel-100 overflow-hidden">
            <img
              id="svc-cleaning-img"
              src={activeCleanPhoto.src}
              alt={activeCleanPhoto.alt}
              className="w-full h-auto block object-cover aspect-[16/10] media-swap"
              width={1200}
              height={797}
              loading="lazy"
            />
          </div>

          <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-steel-200">
                <h3 className="text-xl sm:text-2xl font-medium text-steel-950 m-0">
                  {t(lang, 'svc_left_h3')}
                </h3>
                <ToggleGroup
                  value={[cleanView]}
                  onValueChange={(next) => {
                    if (next.length > 0) setCleanView(next[0] as CleaningView);
                  }}
                  className="inline-flex border border-[#8A94A3] rounded-[2px] overflow-hidden"
                  aria-label="Chuyển ảnh hiện trường dịch vụ"
                >
                  <Toggle value="deck" className="svc-photo-toggle">
                    {t(lang, 'svc_view_1')}
                  </Toggle>
                  <Toggle value="vessel" className="svc-photo-toggle">
                    {t(lang, 'svc_view_2')}
                  </Toggle>
                </ToggleGroup>
              </div>

              <ul className="mt-5 space-y-3 text-[0.95rem] text-steel-700 list-none p-0 m-0">
                <li className="flex gap-3">
                  <span className="text-pttc font-semibold shrink-0">—</span>
                  <span>{t(lang, 'svc_l1')}</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-pttc font-semibold shrink-0">—</span>
                  <span>{t(lang, 'svc_l2')}</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-pttc font-semibold shrink-0">—</span>
                  <span>{t(lang, 'svc_l3')}</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-pttc font-semibold shrink-0">—</span>
                  <span>{t(lang, 'svc_l4')}</span>
                </li>
              </ul>
            </div>

            <div className="pt-4 border-t border-steel-100 flex flex-wrap items-center justify-between gap-3">
              <span className="text-sm text-steel-500">{t(lang, 'svc_left_note')}</span>
              <Toggle
                pressed={isServicePicked}
                onPressedChange={() => toggleRfqItem(SERVICE_RFQ)}
                className="rfq-pick-btn"
              >
                {isServicePicked ? t(lang, 'added_rfq_short') : t(lang, 'add_rfq_short')}
              </Toggle>
            </div>
          </div>
        </article>

        {/* Right Side: Industrial Equipment & Genuine Spare Parts */}
        <article
          className="bg-white border border-steel-200 flex flex-col"
          data-reveal="media"
          style={{ '--reveal-delay': '100ms' } as React.CSSProperties}
        >
          <div className="relative bg-steel-100 overflow-hidden">
            <img
              id="svc-equip-img"
              src={activeEquipPhoto.src}
              alt={activeEquipPhoto.alt}
              className="w-full h-auto block object-cover aspect-[16/10] media-swap"
              width={1000}
              height={620}
              loading="lazy"
            />
          </div>

          <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-steel-200">
                <h3 className="text-xl sm:text-2xl font-medium text-steel-950 m-0">
                  {t(lang, 'svc_right_h3')}
                </h3>
                <ToggleGroup
                  value={[equipView]}
                  onValueChange={(next) => {
                    if (next.length > 0) setEquipView(next[0] as EquipView);
                  }}
                  className="inline-flex border border-[#8A94A3] rounded-[2px] overflow-hidden"
                  aria-label="Chuyển ảnh vật tư thiết bị"
                >
                  <Toggle value="bundle" className="svc-photo-toggle">
                    {t(lang, 'eq_view_1')}
                  </Toggle>
                  <Toggle value="api" className="svc-photo-toggle">
                    {t(lang, 'eq_view_2')}
                  </Toggle>
                </ToggleGroup>
              </div>

              <ul className="mt-5 space-y-3 text-[0.95rem] text-steel-700 list-none p-0 m-0">
                <li className="flex gap-3">
                  <span className="text-pttc font-semibold shrink-0">—</span>
                  <span>{t(lang, 'svc_r1')}</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-pttc font-semibold shrink-0">—</span>
                  <span>{t(lang, 'svc_r2')}</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-pttc font-semibold shrink-0">—</span>
                  <span>{t(lang, 'svc_r3')}</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-pttc font-semibold shrink-0">—</span>
                  <span>{t(lang, 'svc_r4')}</span>
                </li>
              </ul>
            </div>

            <div className="pt-4 border-t border-steel-100 flex flex-wrap items-center justify-between gap-3">
              <span className="text-sm text-steel-500">{t(lang, 'svc_right_note')}</span>
              <Toggle
                pressed={isEquipPicked}
                onPressedChange={() => toggleRfqItem(EQUIP_RFQ)}
                className="rfq-pick-btn"
              >
                {isEquipPicked ? t(lang, 'added_rfq_short') : t(lang, 'add_rfq_short')}
              </Toggle>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
