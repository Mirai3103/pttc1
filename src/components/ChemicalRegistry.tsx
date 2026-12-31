import * as React from 'react';
import { Button } from '@base-ui/react/button';
import { Field } from '@base-ui/react/field';
import { Input } from '@base-ui/react/input';
import { Tabs } from '@base-ui/react/tabs';
import { Toggle } from '@base-ui/react/toggle';
import { removeRfqItem, toggleRfqItem, type Lang } from '../stores/siteStore';
import { useHydratedRfqItems } from '../hooks/useRfqState';
import { getChemicalRfqId, getRfqItemLabel } from '../data/rfqCatalog';
import { t } from '../data/i18n';
import { CHEMICAL_CATEGORIES, CHEMICAL_MAP, type ChemicalGroupId } from '../data/chemicals';
import { getRoutePath } from '../data/routes';
import {
  bandSurface,
  btnPrimary,
  btnPrimaryCompactBase,
  fieldInput,
  mediaSwap,
  rfqChipBtn,
  rfqPickBtn,
  tabBtn,
  tabRail,
} from '../styles/ui';

interface ChemicalRegistryProps {
  lang: Lang;
}

/**
 * Normalizes formulas (e.g. H₂SO₄ -> h2so4) via Unicode NFKC and lowercasing,
 * plus an accent-folded version so unaccented Vietnamese queries also match.
 */
function normalizeFormula(text: string): string {
  return text.normalize('NFKC').toLowerCase();
}

function foldAccents(text: string): string {
  return text
    .normalize('NFKC')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'd')
    .toLowerCase();
}

function isChemicalGroupId(val: string | null | undefined): val is ChemicalGroupId {
  return Boolean(val && val in CHEMICAL_MAP);
}

function readGroupFromUrl(): ChemicalGroupId | null {
  if (typeof window === 'undefined') return null;
  const params = new URLSearchParams(window.location.search);
  const queryGroup = params.get('group')?.trim().toLowerCase();
  if (isChemicalGroupId(queryGroup)) return queryGroup;
  const hashGroup = window.location.hash.replace(/^#/, '').trim().toLowerCase();
  if (isChemicalGroupId(hashGroup)) return hashGroup;
  return null;
}

export default function ChemicalRegistry({ lang }: ChemicalRegistryProps) {
  const selectedItemIds = useHydratedRfqItems();
  const [activeTab, setActiveTab] = React.useState<ChemicalGroupId>('process');
  const [query, setQuery] = React.useState('');

  React.useEffect(() => {
    const syncFromUrl = () => {
      const fromUrl = readGroupFromUrl();
      if (fromUrl) {
        setActiveTab(fromUrl);
        setQuery('');
      }
    };
    syncFromUrl();
    window.addEventListener('hashchange', syncFromUrl);
    window.addEventListener('popstate', syncFromUrl);
    return () => {
      window.removeEventListener('hashchange', syncFromUrl);
      window.removeEventListener('popstate', syncFromUrl);
    };
  }, []);

  const trimmedQuery = query.trim();
  const normalizedQuery = normalizeFormula(trimmedQuery);
  const foldedQuery = foldAccents(trimmedQuery);
  const activeCategory = CHEMICAL_MAP[activeTab];
  const contactHref = getRoutePath('contact', lang);

  const rows = React.useMemo(() => {
    if (normalizedQuery) {
      return CHEMICAL_CATEGORIES.flatMap((cat) =>
        cat.items
          .filter((item) => {
            const haystack = `${item.name} ${item.vi} ${item.en}`;
            return (
              normalizeFormula(haystack).includes(normalizedQuery) ||
              foldAccents(haystack).includes(foldedQuery)
            );
          })
          .map((item) => ({ ...item, group: cat.id }))
      );
    }
    return activeCategory.items.map((item) => ({ ...item, group: activeCategory.id }));
  }, [normalizedQuery, foldedQuery, activeCategory]);

  const summaryText = trimmedQuery
    ? lang === 'vi'
      ? `Kết quả cho “${trimmedQuery}” trên 5 nhóm`
      : `Matches for “${trimmedQuery}” across 5 groups`
    : lang === 'vi'
      ? activeCategory.viSummary
      : activeCategory.enSummary;

  const countText =
    lang === 'vi'
      ? `${rows.length} hạng mục`
      : `${rows.length} ${rows.length === 1 ? 'item' : 'items'}`;
  const removeVerb = lang === 'vi' ? 'Bỏ chọn' : 'Remove';

  const selectedChips = React.useMemo(
    () => selectedItemIds.map((id) => ({ id, label: getRfqItemLabel(id, lang) })),
    [selectedItemIds, lang]
  );

  const handleTabChange = (value: string | number | null) => {
    if (value && typeof value === 'string' && isChemicalGroupId(value)) {
      setActiveTab(value);
      setQuery('');
      if (typeof window !== 'undefined') {
        const url = new URL(window.location.href);
        url.searchParams.set('group', value);
        url.hash = '';
        window.history.replaceState(null, '', `${url.pathname}${url.search}`);
      }
    }
  };

  return (
    <section
      className={`${bandSurface} ${selectedItemIds.length > 0 ? 'pb-24 lg:pb-band-y' : ''}`}
      id="danh-muc-hoa-chat"
      aria-label={t(lang, 'nav_chem')}
    >
      {/* Top toolbar: search + concise buyer COA/packaging line */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-end">
        <div className="lg:col-span-6">
          <Field.Root className="w-full">
            <Field.Label
              htmlFor="chem-search"
              className="block text-sm font-medium text-steel-700 mb-1.5"
            >
              {t(lang, 'chem_search_label')}
            </Field.Label>
            <Input
              type="search"
              id="chem-search"
              className={fieldInput}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t(lang, 'chem_search_ph')}
              autoComplete="off"
            />
          </Field.Root>
        </div>

        <div className="lg:col-span-6 lg:text-right text-sm text-steel-600">
          {t(lang, 'chem_docs_note')}
        </div>
      </div>

      {/* Base UI Tabs for the 5 Chemical Categories */}
      <Tabs.Root value={activeTab} onValueChange={handleTabChange}>
        <Tabs.List className={`${tabRail} mt-6`} aria-label={lang === 'vi' ? 'Nhóm sản phẩm hóa chất' : 'Chemical groups'}>
          {CHEMICAL_CATEGORIES.map((cat) => (
            <Tabs.Tab key={cat.id} value={cat.id} className={tabBtn}>
              {t(lang, cat.tabKey)}
            </Tabs.Tab>
          ))}
        </Tabs.List>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 mt-7 items-start">
          {/* Live Chemical Table (7 cols) */}
          <div className="lg:col-span-7">
            <div
              id="chem-list-meta"
              className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-steel-900 text-sm"
            >
              <span id="chem-category-summary" className="font-medium text-steel-950">
                {summaryText}
              </span>
              <span id="chem-count-readout" className="tabular-nums text-steel-600">
                {countText}
              </span>
            </div>

            <div id="chem-list-container" role="region" aria-live="polite">
              {rows.length === 0 ? (
                <div className="py-8 text-sm text-steel-600">
                  {lang === 'vi'
                    ? 'Không tìm thấy trong bảng tóm tắt — vui lòng nhập tên hóa chất hoặc mã CAS trực tiếp tại trang Yêu cầu báo giá.'
                    : 'No match in this summary table — enter your chemical name or CAS directly on the quote request page.'}
                </div>
              ) : (
                rows.map((item, idx) => {
                  const rfqId = getChemicalRfqId(item.name);
                  const picked = selectedItemIds.includes(rfqId);
                  const desc = lang === 'vi' ? item.vi : item.en;
                  const btnText = picked
                    ? t(lang, 'added_rfq_short')
                    : t(lang, 'add_rfq_short');

                  return (
                    <div
                      key={`${item.group}-${item.name}-${trimmedQuery}`}
                      className="grid grid-cols-1 min-[681px]:grid-cols-[minmax(0,1.35fr)_minmax(0,1.6fr)_auto] gap-2 min-[681px]:gap-x-5 min-[681px]:gap-y-3 items-center py-[0.85rem] border-b border-steel-150 in-[.has-motion]:animate-row-fade-in [animation-delay:calc(var(--row-i,0)*24ms)]"
                      style={{ '--row-i': idx } as React.CSSProperties}
                    >
                      <div className="font-medium text-steel-950 text-[0.95rem]">{item.name}</div>
                      <div className="text-sm text-steel-600 leading-snug">{desc}</div>
                      <div className="justify-self-start sm:justify-self-end">
                        <Toggle
                          pressed={picked}
                          onPressedChange={() => toggleRfqItem(rfqId)}
                          aria-label={`${picked ? removeVerb : t(lang, 'add_rfq_short')} ${item.name}`}
                          className={rfqPickBtn}
                        >
                          {btnText}
                        </Toggle>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Sticky RFQ Basket + Clean Group Photo */}
          <aside className="lg:col-span-5 lg:sticky lg:top-24 space-y-4">
            <div className="p-5 bg-steel-50 border border-steel-200 flex flex-col gap-3">
              <div className="flex items-center justify-between text-sm">
                <span className="font-semibold text-steel-950">{t(lang, 'rfq_basket_title')}</span>
                <span id="basket-count-text" className="tabular-nums font-semibold text-signal">
                  {selectedChips.length}
                </span>
              </div>
              <div id="basket-chips" className="flex flex-wrap gap-2 text-xs text-steel-600">
                {selectedChips.length === 0 ? (
                  <span>{t(lang, 'rfq_basket_empty')}</span>
                ) : (
                  selectedChips.map((chip) => (
                    <Button
                      key={chip.id}
                      type="button"
                      className={rfqChipBtn}
                      aria-label={`${removeVerb} ${chip.label}`}
                      onClick={() => removeRfqItem(chip.id)}
                    >
                      <span>{chip.label}</span>
                      <span aria-hidden="true" className="font-bold text-base leading-none">
                        ×
                      </span>
                    </Button>
                  ))
                )}
              </div>
              <a href={contactHref} className={`${btnPrimary} w-full mt-1`}>
                <span>{t(lang, 'rfq_go_quote')}</span>
              </a>
            </div>

            <div className="bg-steel-100 border border-steel-200 overflow-hidden">
              <img
                id="chem-preview-img"
                src={activeCategory.img}
                alt={summaryText}
                className={`w-full h-auto block object-cover aspect-[16/10] max-h-[260px] ${mediaSwap}`}
                width={1600}
                height={1064}
                loading="lazy"
              />
            </div>
          </aside>
        </div>
      </Tabs.Root>

      {/* Mobile sticky bottom bar when at least 1 item is selected */}
      {selectedItemIds.length > 0 && (
        <div
          id="mobile-rfq-bar"
          className="fixed inset-x-0 bottom-0 z-40 lg:hidden bg-surface/98 backdrop-blur-[8px] border-t border-steel-200 shadow-header px-side py-3 flex items-center justify-between gap-3"
          role="region"
          aria-label={t(lang, 'rfq_basket_title')}
        >
          <div className="text-sm font-semibold text-steel-950 tabular-nums leading-tight">
            {lang === 'vi'
              ? `Đã chọn ${selectedItemIds.length} hạng mục`
              : `${selectedItemIds.length} ${selectedItemIds.length === 1 ? 'item' : 'items'} selected`}
          </div>
          <a href={contactHref} className={`${btnPrimaryCompactBase} inline-flex shrink-0`}>
            <span>{t(lang, 'rfq_go_quote')}</span>
          </a>
        </div>
      )}
    </section>
  );
}
