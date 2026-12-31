import * as React from 'react';
import { Collapsible } from '@base-ui/react/collapsible';
import { Toggle } from '@base-ui/react/toggle';
import { ToggleGroup } from '@base-ui/react/toggle-group';
import { toggleRfqItem, type Lang } from '../stores/siteStore';
import { useHydratedRfqItems } from '../hooks/useRfqState';
import { t } from '../data/i18n';
import { getRoutePath } from '../data/routes';
import { bandSurface, btnPrimary, mediaSwap, rfqPickBtn, svcPhotoToggle } from '../styles/ui';

interface TechnicalServicesProps {
  lang: Lang;
}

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

export default function TechnicalServices({ lang }: TechnicalServicesProps) {
  const selectedItems = useHydratedRfqItems();

  const [cleanView, setCleanView] = React.useState<CleaningView>('deck');
  const [equipView, setEquipView] = React.useState<EquipView>('bundle');
  const [serviceListOpen, setServiceListOpen] = React.useState(false);
  const [equipListOpen, setEquipListOpen] = React.useState(false);

  const isServicePicked = selectedItems.includes(SERVICE_RFQ);
  const isEquipPicked = selectedItems.includes(EQUIP_RFQ);
  const activeCleanPhoto = CLEANING_VIEWS[cleanView];
  const activeEquipPhoto = EQUIP_VIEWS[equipView];
  const contactHref = getRoutePath('contact', lang);

  return (
    <section className={bandSurface} id="dich-vu-ky-thuat" aria-label={t(lang, 'nav_services')}>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
        {/* Left: Technical & Cleaning Services */}
        <article className="bg-surface border border-steel-200 flex flex-col">
          <div className="relative bg-steel-100 overflow-hidden border-b border-steel-200">
            <img
              id="svc-cleaning-img"
              src={activeCleanPhoto.src}
              alt={activeCleanPhoto.alt}
              className={`w-full h-[220px] sm:h-[260px] lg:h-[280px] block object-cover ${mediaSwap}`}
              width={1200}
              height={797}
            />
          </div>

          <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-steel-200">
                <h2 className="text-xl sm:text-2xl font-medium text-steel-950 m-0">
                  {t(lang, 'svc_left_h3')}
                </h2>
                <ToggleGroup
                  value={[cleanView]}
                  onValueChange={(next) => {
                    if (next.length > 0) setCleanView(next[0] as CleaningView);
                  }}
                  className="inline-flex border border-control-border rounded-[2px] overflow-hidden"
                  aria-label={lang === 'vi' ? 'Chuyển ảnh hiện trường dịch vụ' : 'Switch service photo'}
                >
                  <Toggle value="deck" className={svcPhotoToggle}>
                    {t(lang, 'svc_view_1')}
                  </Toggle>
                  <Toggle value="vessel" className={svcPhotoToggle}>
                    {t(lang, 'svc_view_2')}
                  </Toggle>
                </ToggleGroup>
              </div>

              <p className="m-0 text-sm sm:text-[0.95rem] text-steel-700 leading-relaxed">
                {t(lang, 'svc_left_summary')}
              </p>

              {/* Folded bullet list using Base UI Collapsible */}
              <Collapsible.Root open={serviceListOpen} onOpenChange={setServiceListOpen}>
                <Collapsible.Trigger className="inline-flex items-center gap-2 min-h-[44px] px-3.5 py-2 bg-steel-50 hover:bg-steel-100 border border-steel-200 rounded-[2px] text-sm font-medium text-pttc cursor-pointer focus-visible:outline-2 focus-visible:outline-pttc">
                  <span>{serviceListOpen ? t(lang, 'svc_collapse_list') : t(lang, 'svc_expand_list')}</span>
                  <span aria-hidden="true">{serviceListOpen ? '−' : '+'}</span>
                </Collapsible.Trigger>
                <Collapsible.Panel className="overflow-hidden">
                  <ul className="mt-4 space-y-2.5 text-sm text-steel-700 list-none p-0 m-0">
                    <li className="flex gap-2.5">
                      <span className="text-pttc font-semibold shrink-0">—</span>
                      <span>{t(lang, 'svc_l1')}</span>
                    </li>
                    <li className="flex gap-2.5">
                      <span className="text-pttc font-semibold shrink-0">—</span>
                      <span>{t(lang, 'svc_l2')}</span>
                    </li>
                    <li className="flex gap-2.5">
                      <span className="text-pttc font-semibold shrink-0">—</span>
                      <span>{t(lang, 'svc_l3')}</span>
                    </li>
                    <li className="flex gap-2.5">
                      <span className="text-pttc font-semibold shrink-0">—</span>
                      <span>{t(lang, 'svc_l4')}</span>
                    </li>
                  </ul>
                </Collapsible.Panel>
              </Collapsible.Root>
            </div>

            <div className="pt-4 border-t border-steel-100 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs sm:text-sm text-steel-500">{t(lang, 'svc_left_note')}</span>
              <Toggle
                pressed={isServicePicked}
                onPressedChange={() => toggleRfqItem(SERVICE_RFQ)}
                className={rfqPickBtn}
              >
                {isServicePicked ? t(lang, 'added_rfq_short') : t(lang, 'add_rfq_short')}
              </Toggle>
            </div>
          </div>
        </article>

        {/* Right: Industrial Equipment & Genuine Spare Parts */}
        <article className="bg-surface border border-steel-200 flex flex-col">
          <div className="relative bg-steel-100 overflow-hidden border-b border-steel-200">
            <img
              id="svc-equip-img"
              src={activeEquipPhoto.src}
              alt={activeEquipPhoto.alt}
              className={`w-full h-[220px] sm:h-[260px] lg:h-[280px] block object-cover ${mediaSwap}`}
              width={1000}
              height={620}
            />
          </div>

          <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-steel-200">
                <h2 className="text-xl sm:text-2xl font-medium text-steel-950 m-0">
                  {t(lang, 'svc_right_h3')}
                </h2>
                <ToggleGroup
                  value={[equipView]}
                  onValueChange={(next) => {
                    if (next.length > 0) setEquipView(next[0] as EquipView);
                  }}
                  className="inline-flex border border-control-border rounded-[2px] overflow-hidden"
                  aria-label={lang === 'vi' ? 'Chuyển ảnh vật tư thiết bị' : 'Switch equipment photo'}
                >
                  <Toggle value="bundle" className={svcPhotoToggle}>
                    {t(lang, 'eq_view_1')}
                  </Toggle>
                  <Toggle value="api" className={svcPhotoToggle}>
                    {t(lang, 'eq_view_2')}
                  </Toggle>
                </ToggleGroup>
              </div>

              <p className="m-0 text-sm sm:text-[0.95rem] text-steel-700 leading-relaxed">
                {t(lang, 'svc_right_summary')}
              </p>

              {/* Folded bullet list using Base UI Collapsible */}
              <Collapsible.Root open={equipListOpen} onOpenChange={setEquipListOpen}>
                <Collapsible.Trigger className="inline-flex items-center gap-2 min-h-[44px] px-3.5 py-2 bg-steel-50 hover:bg-steel-100 border border-steel-200 rounded-[2px] text-sm font-medium text-pttc cursor-pointer focus-visible:outline-2 focus-visible:outline-pttc">
                  <span>{equipListOpen ? t(lang, 'svc_collapse_list') : t(lang, 'svc_expand_list')}</span>
                  <span aria-hidden="true">{equipListOpen ? '−' : '+'}</span>
                </Collapsible.Trigger>
                <Collapsible.Panel className="overflow-hidden">
                  <ul className="mt-4 space-y-2.5 text-sm text-steel-700 list-none p-0 m-0">
                    <li className="flex gap-2.5">
                      <span className="text-pttc font-semibold shrink-0">—</span>
                      <span>{t(lang, 'svc_r1')}</span>
                    </li>
                    <li className="flex gap-2.5">
                      <span className="text-pttc font-semibold shrink-0">—</span>
                      <span>{t(lang, 'svc_r2')}</span>
                    </li>
                    <li className="flex gap-2.5">
                      <span className="text-pttc font-semibold shrink-0">—</span>
                      <span>{t(lang, 'svc_r3')}</span>
                    </li>
                    <li className="flex gap-2.5">
                      <span className="text-pttc font-semibold shrink-0">—</span>
                      <span>{t(lang, 'svc_r4')}</span>
                    </li>
                  </ul>
                </Collapsible.Panel>
              </Collapsible.Root>
            </div>

            <div className="pt-4 border-t border-steel-100 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs sm:text-sm text-steel-500">{t(lang, 'svc_right_note')}</span>
              <Toggle
                pressed={isEquipPicked}
                onPressedChange={() => toggleRfqItem(EQUIP_RFQ)}
                className={rfqPickBtn}
              >
                {isEquipPicked ? t(lang, 'added_rfq_short') : t(lang, 'add_rfq_short')}
              </Toggle>
            </div>
          </div>
        </article>
      </div>

      {/* Bottom quick link to Quotation page when user has selected services/equipment */}
      <div className="mt-8 p-5 bg-steel-50 border border-steel-200 flex flex-wrap items-center justify-between gap-4">
        <div className="text-sm text-steel-700">
          {selectedItems.length > 0
            ? lang === 'vi'
              ? `Đang có ${selectedItems.length} hạng mục trong danh sách báo giá.`
              : `${selectedItems.length} item(s) saved in your quotation list.`
            : lang === 'vi'
              ? 'Cần báo giá phụ tùng theo mã thiết bị hoặc khảo sát hiện trường?'
              : 'Need spare parts pricing by part number or an on-site survey?'}
        </div>
        <a href={contactHref} className={btnPrimary}>
          <span>{t(lang, 'rfq_go_quote')}</span>
        </a>
      </div>
    </section>
  );
}
