import * as React from 'react';
import { useStore } from '@nanostores/react';
import { Button } from '@base-ui/react/button';
import { Field } from '@base-ui/react/field';
import { Input } from '@base-ui/react/input';
import { Tabs } from '@base-ui/react/tabs';
import { Toggle } from '@base-ui/react/toggle';
import { $lang, $selectedRfqItems, removeRfqItem, toggleRfqItem } from '../stores/siteStore';
import { t } from '../data/i18n';
import { CHEMICAL_CATEGORIES, CHEMICAL_MAP, type ChemicalGroupId } from '../data/chemicals';

export default function ChemicalRegistry() {
  const lang = useStore($lang);
  const selectedItems = useStore($selectedRfqItems);
  const [activeTab, setActiveTab] = React.useState<ChemicalGroupId>('process');
  const [query, setQuery] = React.useState('');

  const trimmedQuery = query.trim();
  const normalizedQuery = trimmedQuery.toLowerCase();
  const activeCategory = CHEMICAL_MAP[activeTab];

  const rows = React.useMemo(() => {
    if (normalizedQuery) {
      return CHEMICAL_CATEGORIES.flatMap((cat) =>
        cat.items
          .filter((item) => `${item.name} ${item.vi} ${item.en}`.toLowerCase().includes(normalizedQuery))
          .map((item) => ({ ...item, group: cat.id }))
      );
    }
    return activeCategory.items.map((item) => ({ ...item, group: activeCategory.id }));
  }, [normalizedQuery, activeCategory]);

  const summaryText = trimmedQuery
    ? lang === 'vi'
      ? `Kết quả tìm kiếm cho “${trimmedQuery}” trên toàn bộ 5 nhóm`
      : `Search matches for “${trimmedQuery}” across all 5 groups`
    : lang === 'vi'
      ? activeCategory.viSummary
      : activeCategory.enSummary;

  const countText = lang === 'vi' ? `${rows.length} hạng mục` : `${rows.length} items`;
  const removeVerb = lang === 'vi' ? 'Bỏ chọn' : 'Remove';

  const handleTabChange = (value: string | number | null) => {
    if (value && typeof value === 'string' && value in CHEMICAL_MAP) {
      setActiveTab(value as ChemicalGroupId);
      setQuery('');
    }
  };

  return (
    <section className="ts-band ts-band--surface" id="danh-muc-hoa-chat" aria-labelledby="heading-chem">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div className="lg:col-span-7" data-reveal="">
          <h2 className="ts-heading" id="heading-chem">
            {t(lang, 'chem_h2')}
          </h2>
          <p className="ts-lead mt-4">{t(lang, 'chem_lead')}</p>
        </div>

        <div className="lg:col-span-5 lg:justify-self-end w-full max-w-md">
          <Field.Root className="w-full">
            <Field.Label
              htmlFor="chem-search"
              className="block text-sm font-medium text-steel-700 mb-2"
            >
              {t(lang, 'chem_search_label')}
            </Field.Label>
            <Input
              type="search"
              id="chem-search"
              className="field-input"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t(lang, 'chem_search_ph')}
              autoComplete="off"
            />
          </Field.Root>
        </div>
      </div>

      {/* Base UI Tabs for the 5 Chemical Categories */}
      <Tabs.Root value={activeTab} onValueChange={handleTabChange}>
        <Tabs.List className="tab-rail mt-8" aria-label="Nhóm sản phẩm hóa chất">
          {CHEMICAL_CATEGORIES.map((cat) => (
            <Tabs.Tab key={cat.id} value={cat.id} className="tab-btn">
              {t(lang, cat.tabKey)}
            </Tabs.Tab>
          ))}
        </Tabs.List>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mt-8 items-start">
          {/* Live Chemical List (7 cols) */}
          <div className="lg:col-span-7">
            <div
              id="chem-list-meta"
              className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-steel-900 text-sm"
            >
              <span id="chem-category-summary" className="font-medium text-steel-950">
                {summaryText}
              </span>
              <span id="chem-count-readout" className="tabular text-steel-600">
                {countText}
              </span>
            </div>

            <div id="chem-list-container" role="region" aria-live="polite">
              {rows.length === 0 ? (
                <div className="py-8 text-sm text-steel-600">
                  {lang === 'vi'
                    ? 'Không tìm thấy mặt hàng trùng khớp trong danh mục tóm tắt. Vui lòng nhập trực tiếp tên hoặc mã CAS vào biểu mẫu yêu cầu báo giá — PTTC JSC cung ứng theo đặt hàng kỹ thuật.'
                    : 'No exact match in this summary index. Enter your specific chemical name or CAS in the quotation form below for direct sourcing.'}
                </div>
              ) : (
                rows.map((item, idx) => {
                  const picked = selectedItems.includes(item.name);
                  const desc = lang === 'vi' ? item.vi : item.en;
                  const btnText = picked
                    ? lang === 'vi'
                      ? '✓ Đã chọn'
                      : '✓ Selected'
                    : lang === 'vi'
                      ? '+ Thêm báo giá'
                      : '+ Add to quote';

                  return (
                    <div
                      key={`${item.group}-${item.name}-${trimmedQuery}`}
                      className="chem-row"
                      style={{ '--row-i': idx } as React.CSSProperties}
                    >
                      <div className="font-medium text-steel-950 text-[0.95rem]">{item.name}</div>
                      <div className="text-sm text-steel-600 leading-snug">{desc}</div>
                      <div className="justify-self-start sm:justify-self-end">
                        <Toggle
                          pressed={picked}
                          onPressedChange={() => toggleRfqItem(item.name)}
                          className="rfq-pick-btn"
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

          {/* Contextual Evidence Visual & Unified Orange RFQ Basket (5 cols) */}
          <aside className="lg:col-span-5 lg:sticky lg:top-24 space-y-4">
            <figure className="m-0 bg-steel-50 border border-steel-200">
              <img
                id="chem-preview-img"
                src={activeCategory.img}
                alt="Hệ thống tháp công nghệ xử lý hydrocarbon tại nhà máy lọc hóa dầu"
                className="w-full h-auto block object-cover aspect-[4/3] media-swap"
                width={1600}
                height={1064}
                loading="lazy"
              />
              <figcaption className="p-4 text-sm text-steel-700 leading-relaxed" id="chem-preview-caption">
                {lang === 'vi' ? activeCategory.viCaption : activeCategory.enCaption}
              </figcaption>
            </figure>

            <div className="p-5 bg-steel-50 border border-steel-200 flex flex-col gap-3">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium text-steel-950">{t(lang, 'rfq_basket_title')}</span>
                <span id="basket-count-text" className="tabular font-semibold text-signal">
                  {selectedItems.length}
                </span>
              </div>
              <div id="basket-chips" className="flex flex-wrap gap-2 text-xs text-steel-600">
                {selectedItems.length === 0 ? (
                  <span>{t(lang, 'rfq_basket_empty')}</span>
                ) : (
                  selectedItems.map((name) => (
                    <Button
                      key={name}
                      type="button"
                      className="rfq-chip-btn"
                      aria-label={`${removeVerb} ${name}`}
                      onClick={() => removeRfqItem(name)}
                    >
                      <span>{name}</span>
                      <span aria-hidden="true" className="font-bold text-base leading-none">
                        ×
                      </span>
                    </Button>
                  ))
                )}
              </div>
              <a href="#lien-he" className="ts-button w-full mt-1">
                <span>{t(lang, 'cta_primary')}</span>
              </a>
            </div>
          </aside>
        </div>
      </Tabs.Root>
    </section>
  );
}
