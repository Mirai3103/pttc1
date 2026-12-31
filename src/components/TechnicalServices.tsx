import * as React from 'react';
import { Collapsible } from '@base-ui/react/collapsible';
import { Toggle } from '@base-ui/react/toggle';
import { ToggleGroup } from '@base-ui/react/toggle-group';
import { toggleRfqItem, type Lang } from '../stores/siteStore';
import { useHydratedRfqItems } from '../hooks/useRfqState';
import {
  EQUIP_GENERAL_RFQ_ID,
  EQUIP_LINES,
  SERVICE_GENERAL_RFQ_ID,
  SERVICE_LINES,
  type ServiceLineItem,
} from '../data/rfqCatalog';
import { t } from '../data/i18n';
import { getRoutePath } from '../data/routes';
import {
  bandSurface,
  btnPrimary,
  btnPrimaryCompactBase,
  mediaSwap,
  rfqPickBtn,
  svcPhotoToggle,
} from '../styles/ui';

interface TechnicalServicesProps {
  lang: Lang;
}

const CLEANING_VIEWS = {
  deck: {
    src: '/assets/chemical-cleaning.jpg',
    viAlt: 'Làm sạch áp lực cao ngoài trời tại nhà máy lọc dầu',
    enAlt: 'High-pressure industrial cleaning on an outdoor refinery unit deck',
  },
  vessel: {
    src: '/assets/cleaning-vessel.jpg',
    viAlt: 'Nhân sự mặc bảo hộ kiểm tra làm sạch bên trong thiết bị tháp công nghiệp',
    enAlt: 'PPE-equipped technician inspecting and cleaning inside an industrial vessel',
  },
} as const;

const EQUIP_VIEWS = {
  bundle: {
    src: '/assets/heat-exchanger-bundle.jpg',
    viAlt: 'Bó ống trao đổi nhiệt tại phân xưởng lọc dầu',
    enAlt: 'Heat exchanger tube bundle at an oil refinery unit',
  },
  api: {
    src: '/assets/api-heat-exchanger.png',
    viAlt: 'Thiết bị trao đổi nhiệt dạng ống chùm API Heat Transfer',
    enAlt: 'API Heat Transfer shell-and-tube industrial heat exchanger',
  },
} as const;

type CleaningView = keyof typeof CLEANING_VIEWS;
type EquipView = keyof typeof EQUIP_VIEWS;

const linePickBtnClass =
  'inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 py-1.5 rounded-[2px] border-[1.5px] border-control-border bg-surface text-ink font-sans text-xs sm:text-sm font-medium cursor-pointer whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-pttc hover:text-pttc data-[pressed]:bg-pttc data-[pressed]:border-pttc data-[pressed]:text-surface aria-pressed:bg-pttc aria-pressed:border-pttc aria-pressed:text-surface focus-visible:outline-2 focus-visible:outline-pttc focus-visible:outline-offset-2';

export default function TechnicalServices({ lang }: TechnicalServicesProps) {
  const selectedItems = useHydratedRfqItems();

  const [cleanView, setCleanView] = React.useState<CleaningView>('deck');
  const [equipView, setEquipView] = React.useState<EquipView>('bundle');
  const [serviceListOpen, setServiceListOpen] = React.useState(false);
  const [equipListOpen, setEquipListOpen] = React.useState(false);
  const [focusedKey, setFocusedKey] = React.useState<string | null>(null);

  React.useEffect(() => {
    const syncFocusFromUrl = () => {
      const params = new URLSearchParams(window.location.search);
      const raw = (params.get('focus') ?? window.location.hash.replace(/^#/, '')).trim().toLowerCase();
      if (!raw) return;

      if (raw === 'cleaning' || raw === 'catalyst' || raw === 'belzona' || raw === 'water' || raw === 'services') {
        setServiceListOpen(true);
        setFocusedKey(raw);
      } else if (
        raw === 'equipment' ||
        raw === 'heat-exchanger' ||
        raw === 'valves-pumps' ||
        raw === 'mech-elec' ||
        raw === 'lab-raw'
      ) {
        setEquipListOpen(true);
        setFocusedKey(raw);
      }
    };

    syncFocusFromUrl();
    window.addEventListener('hashchange', syncFocusFromUrl);
    window.addEventListener('popstate', syncFocusFromUrl);
    return () => {
      window.removeEventListener('hashchange', syncFocusFromUrl);
      window.removeEventListener('popstate', syncFocusFromUrl);
    };
  }, []);

  const isServiceGeneralPicked = selectedItems.includes(SERVICE_GENERAL_RFQ_ID);
  const isEquipGeneralPicked = selectedItems.includes(EQUIP_GENERAL_RFQ_ID);
  const activeCleanPhoto = CLEANING_VIEWS[cleanView];
  const activeEquipPhoto = EQUIP_VIEWS[equipView];
  const contactHref = getRoutePath('contact', lang);

  const renderLineRow = (line: ServiceLineItem) => {
    const picked = selectedItems.includes(line.id);
    const title = lang === 'vi' ? line.viTitle : line.enTitle;
    const desc = lang === 'vi' ? line.viDesc : line.enDesc;
    const addLabel = line.side === 'service' ? t(lang, 'add_service_short') : t(lang, 'add_equip_short');
    const isHighlighted = focusedKey === line.focusKey;

    return (
      <li
        key={line.id}
        id={`item-${line.focusKey}`}
        className={`flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-3 border-b border-steel-150 last:border-b-0 ${
          isHighlighted ? 'bg-pttc-light/40 -mx-2 px-2 rounded-[2px]' : ''
        }`}
      >
        <div className="min-w-0 text-sm text-steel-700 leading-snug">
          <div className="font-semibold text-steel-950">{title}</div>
          <div className="mt-0.5 text-steel-600">{desc}</div>
        </div>
        <Toggle
          pressed={picked}
          onPressedChange={() => toggleRfqItem(line.id)}
          aria-label={`${picked ? t(lang, 'added_rfq_short') : addLabel}: ${title}`}
          className={linePickBtnClass}
        >
          {picked ? t(lang, 'added_rfq_short') : addLabel}
        </Toggle>
      </li>
    );
  };

  return (
    <section
      className={`${bandSurface} ${selectedItems.length > 0 ? 'pb-24 lg:pb-band-y' : ''}`}
      id="dich-vu-ky-thuat"
      aria-label={t(lang, 'nav_services')}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
        {/* Left: Technical & Cleaning Services */}
        <article
          id="card-services"
          className="bg-surface border border-steel-200 flex flex-col"
        >
          <div className="relative bg-steel-100 overflow-hidden border-b border-steel-200">
            <img
              id="svc-cleaning-img"
              src={activeCleanPhoto.src}
              alt={lang === 'vi' ? activeCleanPhoto.viAlt : activeCleanPhoto.enAlt}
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

              {/* Folded per-line selectable list using Base UI Collapsible */}
              <Collapsible.Root open={serviceListOpen} onOpenChange={setServiceListOpen}>
                <Collapsible.Trigger className="inline-flex items-center gap-2 min-h-[44px] px-3.5 py-2 bg-steel-50 hover:bg-steel-100 border border-steel-200 rounded-[2px] text-sm font-medium text-pttc cursor-pointer focus-visible:outline-2 focus-visible:outline-pttc">
                  <span>{serviceListOpen ? t(lang, 'svc_collapse_list') : t(lang, 'svc_expand_list')}</span>
                  <span aria-hidden="true">{serviceListOpen ? '−' : '+'}</span>
                </Collapsible.Trigger>
                <Collapsible.Panel className="overflow-hidden">
                  <ul className="mt-3 list-none p-0 m-0 border-t border-steel-200">
                    {SERVICE_LINES.map(renderLineRow)}
                  </ul>
                </Collapsible.Panel>
              </Collapsible.Root>
            </div>

            <div className="pt-4 border-t border-steel-100 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs sm:text-sm text-steel-500">{t(lang, 'svc_left_note')}</span>
              <Toggle
                pressed={isServiceGeneralPicked}
                onPressedChange={() => toggleRfqItem(SERVICE_GENERAL_RFQ_ID)}
                aria-label={`${isServiceGeneralPicked ? t(lang, 'added_rfq_short') : t(lang, 'add_service_short')}: ${t(lang, 'svc_left_h3')}`}
                className={rfqPickBtn}
              >
                {isServiceGeneralPicked ? t(lang, 'added_rfq_short') : t(lang, 'add_service_short')}
              </Toggle>
            </div>
          </div>
        </article>

        {/* Right: Industrial Equipment & Genuine Spare Parts */}
        <article
          id="card-equipment"
          className="bg-surface border border-steel-200 flex flex-col"
        >
          <div className="relative bg-steel-100 overflow-hidden border-b border-steel-200">
            <img
              id="svc-equip-img"
              src={activeEquipPhoto.src}
              alt={lang === 'vi' ? activeEquipPhoto.viAlt : activeEquipPhoto.enAlt}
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

              {/* Folded per-line selectable list using Base UI Collapsible */}
              <Collapsible.Root open={equipListOpen} onOpenChange={setEquipListOpen}>
                <Collapsible.Trigger className="inline-flex items-center gap-2 min-h-[44px] px-3.5 py-2 bg-steel-50 hover:bg-steel-100 border border-steel-200 rounded-[2px] text-sm font-medium text-pttc cursor-pointer focus-visible:outline-2 focus-visible:outline-pttc">
                  <span>{equipListOpen ? t(lang, 'svc_collapse_list') : t(lang, 'svc_expand_list')}</span>
                  <span aria-hidden="true">{equipListOpen ? '−' : '+'}</span>
                </Collapsible.Trigger>
                <Collapsible.Panel className="overflow-hidden">
                  <ul className="mt-3 list-none p-0 m-0 border-t border-steel-200">
                    {EQUIP_LINES.map(renderLineRow)}
                  </ul>
                </Collapsible.Panel>
              </Collapsible.Root>
            </div>

            <div className="pt-4 border-t border-steel-100 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs sm:text-sm text-steel-500">{t(lang, 'svc_right_note')}</span>
              <Toggle
                pressed={isEquipGeneralPicked}
                onPressedChange={() => toggleRfqItem(EQUIP_GENERAL_RFQ_ID)}
                aria-label={`${isEquipGeneralPicked ? t(lang, 'added_rfq_short') : t(lang, 'add_equip_short')}: ${t(lang, 'svc_right_h3')}`}
                className={rfqPickBtn}
              >
                {isEquipGeneralPicked ? t(lang, 'added_rfq_short') : t(lang, 'add_equip_short')}
              </Toggle>
            </div>
          </div>
        </article>
      </div>

      {/* Bottom quick link to Quotation page */}
      <div className="mt-8 p-5 bg-steel-50 border border-steel-200 flex flex-wrap items-center justify-between gap-4">
        <div className="text-sm text-steel-700">
          {selectedItems.length > 0
            ? lang === 'vi'
              ? `Đang có ${selectedItems.length} hạng mục trong danh sách báo giá.`
              : `${selectedItems.length} ${selectedItems.length === 1 ? 'item' : 'items'} saved in your quote request.`
            : lang === 'vi'
              ? 'Cần báo giá phụ tùng theo mã thiết bị hoặc khảo sát hiện trường?'
              : 'Need spare parts pricing by part number or an on-site survey?'}
        </div>
        <a href={contactHref} className={btnPrimary}>
          <span>{t(lang, 'rfq_go_quote')}</span>
        </a>
      </div>

      {/* Mobile sticky bottom bar when at least 1 item is selected */}
      {selectedItems.length > 0 && (
        <div
          id="mobile-svc-rfq-bar"
          className="fixed inset-x-0 bottom-0 z-40 lg:hidden bg-surface/98 backdrop-blur-[8px] border-t border-steel-200 shadow-header px-side py-3 flex items-center justify-between gap-3"
          role="region"
          aria-label={t(lang, 'rfq_basket_title')}
        >
          <div className="text-sm font-semibold text-steel-950 tabular-nums leading-tight">
            {lang === 'vi'
              ? `Đã chọn ${selectedItems.length} hạng mục`
              : `${selectedItems.length} ${selectedItems.length === 1 ? 'item' : 'items'} selected`}
          </div>
          <a href={contactHref} className={`${btnPrimaryCompactBase} inline-flex shrink-0`}>
            <span>{t(lang, 'rfq_go_quote')}</span>
          </a>
        </div>
      )}
    </section>
  );
}
