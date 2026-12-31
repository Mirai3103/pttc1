import * as React from 'react';
import { Button } from '@base-ui/react/button';
import { Field } from '@base-ui/react/field';
import { Form } from '@base-ui/react/form';
import { Select } from '@base-ui/react/select';
import {
  clearRfqItems,
  removeRfqItem,
  setRfqCategory,
  type Lang,
  type RfqCategory,
} from '../stores/siteStore';
import { useHydratedRfqCategory, useHydratedRfqItems } from '../hooks/useRfqState';
import { t, type I18nKey } from '../data/i18n';
import { getRoutePath } from '../data/routes';
import {
  bandPaper,
  btnOutline,
  btnPrimary,
  fieldInput,
  rfqChipBtn,
  sectionHeading,
} from '../styles/ui';

interface ContactRfqSectionProps {
  lang: Lang;
}

const CATEGORY_OPTIONS: { value: RfqCategory; labelKey: I18nKey }[] = [
  { value: 'sulfur', labelKey: 'opt_sulfur' },
  { value: 'process', labelKey: 'opt_process' },
  { value: 'basic', labelKey: 'opt_basic' },
  { value: 'equip', labelKey: 'opt_equip' },
  { value: 'service', labelKey: 'opt_service' },
  { value: 'logistics', labelKey: 'opt_logistics' },
];

export default function ContactRfqSection({ lang }: ContactRfqSectionProps) {
  const selectedItems = useHydratedRfqItems();
  const category = useHydratedRfqCategory();

  const [name, setName] = React.useState('');
  const [company, setCompany] = React.useState('');
  const [phone, setPhone] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [location, setLocation] = React.useState('');
  const [notes, setNotes] = React.useState('');

  const [errorMsg, setErrorMsg] = React.useState('');
  const [draftText, setDraftText] = React.useState('');
  const [mailtoHref, setMailtoHref] = React.useState('mailto:admin@pttc.com.vn');
  const [copyStatus, setCopyStatus] = React.useState('');

  const removeVerb = lang === 'vi' ? 'Bỏ chọn' : 'Remove';
  const chemicalsHref = getRoutePath('chemicals', lang);
  const capabilitiesHref = getRoutePath('capabilities', lang);

  const selectItems = React.useMemo(
    () => CATEGORY_OPTIONS.map((opt) => ({ value: opt.value, label: t(lang, opt.labelKey) })),
    [lang]
  );

  const handleSubmit: React.ComponentProps<typeof Form>['onSubmit'] = (event) => {
    event.preventDefault();
    const cleanName = name.trim();
    const cleanCompany = company.trim();
    const cleanPhone = phone.trim();
    const cleanEmail = email.trim();
    const cleanLocation = location.trim();
    const cleanNotes = notes.trim();

    const missing: string[] = [];
    if (!cleanName) missing.push(lang === 'vi' ? 'Họ và tên' : 'Full name');
    if (!cleanCompany) missing.push(lang === 'vi' ? 'Doanh nghiệp / Nhà máy' : 'Company / Plant');
    if (!cleanPhone) missing.push(lang === 'vi' ? 'Số điện thoại' : 'Phone number');

    if (missing.length > 0) {
      setErrorMsg(
        lang === 'vi'
          ? `Vui lòng bổ sung: ${missing.join(', ')}.`
          : `Please complete: ${missing.join(', ')}.`
      );
      setDraftText('');
      return;
    }

    setErrorMsg('');

    const currentOption = selectItems.find((o) => o.value === category);
    const groupLabel = currentOption ? currentOption.label : '';

    const lines = (
      lang === 'vi'
        ? [
            'Kính gửi: Công ty Cổ phần Công nghệ Hóa dầu Việt Nam (PTTC JSC)',
            `Người liên hệ: ${cleanName}`,
            `Đơn vị / Nhà máy: ${cleanCompany}`,
            `Điện thoại / Zalo: ${cleanPhone}`,
            cleanEmail ? `Email: ${cleanEmail}` : null,
            `Nhóm hạng mục: ${groupLabel}`,
            cleanLocation ? `Địa điểm giao / Khối lượng dự kiến: ${cleanLocation}` : null,
            selectedItems.length > 0 ? `Danh mục đã chọn:\n- ${selectedItems.join('\n- ')}` : null,
            cleanNotes ? `Yêu cầu kỹ thuật / COA, MSDS:\n${cleanNotes}` : null,
          ]
        : [
            'To: Vietnam Petrochemical Technology Joint Stock Company (PTTC JSC)',
            `Contact person: ${cleanName}`,
            `Company / Plant: ${cleanCompany}`,
            `Phone / Zalo: ${cleanPhone}`,
            cleanEmail ? `Work email: ${cleanEmail}` : null,
            `Inquiry category: ${groupLabel}`,
            cleanLocation ? `Delivery location / Estimated volume: ${cleanLocation}` : null,
            selectedItems.length > 0 ? `Selected items:\n- ${selectedItems.join('\n- ')}` : null,
            cleanNotes ? `Technical / COA & MSDS requirements:\n${cleanNotes}` : null,
          ]
    )
      .filter((line): line is string => Boolean(line))
      .join('\n');

    const subject = `[RFQ] ${cleanCompany} — ${groupLabel}`;
    setDraftText(lines);
    setMailtoHref(`mailto:admin@pttc.com.vn?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines)}`);
    setCopyStatus('');
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(draftText);
      setCopyStatus(
        lang === 'vi'
          ? 'Đã sao chép — bạn có thể dán vào Zalo 0974.609.103.'
          : 'Copied — ready to paste into Zalo (+84 974 609 103) or email.'
      );
    } catch {
      setCopyStatus(
        lang === 'vi'
          ? 'Trình duyệt chặn tự động sao chép — vui lòng bôi đen nội dung phía trên để chép.'
          : 'Clipboard blocked — please select and copy the draft text above.'
      );
    }
  };

  return (
    <section className={bandPaper} id="lien-he" aria-labelledby="heading-contact">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Form FIRST (7 cols on desktop, top on mobile) */}
        <div className="lg:col-span-7 bg-surface border border-steel-200 p-6 sm:p-8">
          <h2 className={sectionHeading} id="heading-contact">
            {t(lang, 'rfq_h2')}
          </h2>
          <p className="mt-2.5 text-sm sm:text-[0.95rem] text-steel-600 leading-relaxed">
            {t(lang, 'rfq_desc')}
          </p>

          <Form id="rfq-form" className="mt-6 space-y-5" onSubmit={handleSubmit} noValidate>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field.Root name="name">
                <Field.Label htmlFor="rfq-name" className="block text-sm font-medium text-steel-800 mb-1.5">
                  {t(lang, 'f_name')}
                </Field.Label>
                <Field.Control
                  id="rfq-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={fieldInput}
                  placeholder={t(lang, 'f_name_ph')}
                />
              </Field.Root>

              <Field.Root name="company">
                <Field.Label htmlFor="rfq-company" className="block text-sm font-medium text-steel-800 mb-1.5">
                  {t(lang, 'f_company')}
                </Field.Label>
                <Field.Control
                  id="rfq-company"
                  type="text"
                  required
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className={fieldInput}
                  placeholder={t(lang, 'f_company_ph')}
                />
              </Field.Root>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field.Root name="phone">
                <Field.Label htmlFor="rfq-phone" className="block text-sm font-medium text-steel-800 mb-1.5">
                  {t(lang, 'f_phone')}
                </Field.Label>
                <Field.Control
                  id="rfq-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className={`${fieldInput} tabular-nums`}
                  placeholder={t(lang, 'f_phone_ph')}
                />
              </Field.Root>

              <Field.Root name="email">
                <Field.Label htmlFor="rfq-email" className="block text-sm font-medium text-steel-800 mb-1.5">
                  {t(lang, 'f_email')}
                </Field.Label>
                <Field.Control
                  id="rfq-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={fieldInput}
                  placeholder={t(lang, 'f_email_ph')}
                />
              </Field.Root>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field.Root name="group">
                <Select.Root
                  items={selectItems}
                  value={category}
                  onValueChange={(val) => {
                    if (val) setRfqCategory(val as RfqCategory);
                  }}
                >
                  <Select.Label className="block text-sm font-medium text-steel-800 mb-1.5 cursor-default">
                    {t(lang, 'f_group')}
                  </Select.Label>
                  <Select.Trigger
                    id="rfq-group"
                    className={`${fieldInput} flex items-center justify-between gap-2 text-left cursor-pointer`}
                  >
                    <Select.Value className="truncate" />
                    <Select.Icon className="shrink-0 text-steel-600">
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                        <path
                          d="M3.5 5.25L7 8.75L10.5 5.25"
                          stroke="currentColor"
                          strokeWidth="1.75"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </Select.Icon>
                  </Select.Trigger>
                  <Select.Portal>
                    <Select.Positioner className="outline-none z-50" sideOffset={4}>
                      <Select.Popup className="min-w-[var(--anchor-width)] origin-[var(--transform-origin)] bg-surface border-[1.5px] border-control-border rounded-[2px] text-ink shadow-select transition-[opacity,transform] duration-140 data-[starting-style]:opacity-0 data-[starting-style]:scale-[0.98] data-[ending-style]:opacity-0 data-[ending-style]:scale-[0.98]">
                        <Select.List className="py-1 overflow-y-auto max-h-[var(--available-height)]">
                          {selectItems.map((item) => (
                            <Select.Item
                              key={item.value}
                              value={item.value}
                              className="grid grid-cols-[1.25rem_1fr] items-center gap-2 px-3 py-2.5 text-sm cursor-pointer select-none outline-none data-[highlighted]:bg-steel-950 data-[highlighted]:text-white"
                            >
                              <Select.ItemIndicator className="col-start-1 text-xs font-bold">
                                ✓
                              </Select.ItemIndicator>
                              <Select.ItemText className="col-start-2">{item.label}</Select.ItemText>
                            </Select.Item>
                          ))}
                        </Select.List>
                      </Select.Popup>
                    </Select.Positioner>
                  </Select.Portal>
                </Select.Root>
              </Field.Root>

              <Field.Root name="location">
                <Field.Label htmlFor="rfq-location" className="block text-sm font-medium text-steel-800 mb-1.5">
                  {t(lang, 'f_location')}
                </Field.Label>
                <Field.Control
                  id="rfq-location"
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className={fieldInput}
                  placeholder={t(lang, 'f_location_ph')}
                />
              </Field.Root>
            </div>

            {/* Selected items persisted across pages via localStorage */}
            <Field.Root name="items">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                <Field.Label htmlFor="rfq-items" className="block text-sm font-medium text-steel-800">
                  {t(lang, 'f_items')}
                </Field.Label>
                <div className="flex items-center gap-3">
                  <a
                    href={chemicalsHref}
                    className="inline-flex items-center min-h-[44px] text-xs font-medium text-pttc hover:underline no-underline"
                  >
                    {t(lang, 'f_browse_chem')}
                  </a>
                  {selectedItems.length > 0 && (
                    <Button
                      type="button"
                      id="clear-rfq-items"
                      onClick={clearRfqItems}
                      className="inline-flex items-center min-h-[44px] px-2 text-xs font-medium text-steel-600 hover:text-signal bg-transparent border-0 cursor-pointer"
                    >
                      {t(lang, 'f_clear')}
                    </Button>
                  )}
                </div>
              </div>

              {selectedItems.length > 0 && (
                <div id="rfq-selected-pills" className="flex flex-wrap gap-2 mb-2.5">
                  {selectedItems.map((item) => (
                    <Button
                      key={item}
                      type="button"
                      className={rfqChipBtn}
                      aria-label={`${removeVerb} ${item}`}
                      onClick={() => removeRfqItem(item)}
                    >
                      <span>{item}</span>
                      <span aria-hidden="true" className="font-bold text-base leading-none">
                        ×
                      </span>
                    </Button>
                  ))}
                </div>
              )}

              <textarea
                id="rfq-items"
                name="items"
                rows={4}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className={`${fieldInput} py-3`}
                placeholder={t(lang, 'f_items_ph')}
              />
            </Field.Root>

            {errorMsg && (
              <div id="rfq-error" className="p-3.5 bg-red-50 border border-red-300 text-red-900 text-sm" role="alert">
                {errorMsg}
              </div>
            )}

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button type="submit" className={btnPrimary}>
                <span>{t(lang, 'f_submit')}</span>
              </Button>
              <a href="tel:+84974609103" className={btnOutline}>
                <span className="tabular-nums">{t(lang, 'f_call')}</span>
              </a>
            </div>
          </Form>

          {/* Draft Output */}
          {draftText && (
            <div
              id="rfq-draft-box"
              className="mt-6 p-5 bg-steel-50 border border-pttc/40 space-y-4"
              aria-live="polite"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <strong className="text-sm text-steel-950">{t(lang, 'draft_ready')}</strong>
                <span className="text-xs text-steel-500">admin@pttc.com.vn</span>
              </div>
              <pre
                id="rfq-draft-preview"
                className="m-0 p-3.5 bg-surface border border-steel-200 text-xs sm:text-sm text-steel-800 whitespace-pre-wrap font-sans leading-relaxed"
              >
                {draftText}
              </pre>
              <div className="flex flex-wrap items-center gap-3">
                <a id="rfq-mailto-btn" href={mailtoHref} className={btnPrimary}>
                  <span>{t(lang, 'draft_email')}</span>
                </a>
                <Button type="button" id="rfq-copy-btn" onClick={handleCopy} className={btnOutline}>
                  <span>{t(lang, 'draft_copy')}</span>
                </Button>
                {copyStatus && (
                  <span id="rfq-copy-status" className="text-xs text-pttc font-medium" aria-live="polite">
                    {copyStatus}
                  </span>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Direct verified contacts (5 cols on desktop, below form on mobile) */}
        <aside className="lg:col-span-5 bg-surface border border-steel-200 p-6 sm:p-7 space-y-5 text-sm">
          <h3 className="text-base font-semibold text-steel-950 m-0">{t(lang, 'contact_dir_title')}</h3>
          <dl className="m-0 divide-y divide-steel-200">
            <div className="pb-3.5">
              <dt className="text-steel-500">{t(lang, 'c_sales_k')}</dt>
              <dd className="m-0 mt-1 text-base font-semibold tabular-nums">
                <a href="tel:+84974609103" className="text-pttc hover:underline whitespace-nowrap">
                  {t(lang, 'phone_sales_num')}
                </a>{' '}
                <span className="text-sm font-normal text-steel-700">{t(lang, 'sales_rep')}</span>
              </dd>
            </div>
            <div className="py-3.5">
              <dt className="text-steel-500">Email</dt>
              <dd className="m-0 mt-1 font-medium">
                <a href="mailto:admin@pttc.com.vn" className="text-pttc hover:underline">
                  admin@pttc.com.vn
                </a>
              </dd>
            </div>
            <div className="py-3.5">
              <dt className="text-steel-500">{t(lang, 'c_office_k')}</dt>
              <dd className="m-0 mt-1 font-semibold tabular-nums">
                <a href="tel:+842553719179" className="text-steel-950 hover:text-pttc whitespace-nowrap">
                  {t(lang, 'phone_office_1')}
                </a>{' '}
                ·{' '}
                <a href="tel:+84903540179" className="text-steel-950 hover:text-pttc whitespace-nowrap">
                  {t(lang, 'phone_office_2')}
                </a>
              </dd>
            </div>
            <div className="py-3.5">
              <dt className="text-steel-500">{t(lang, 'c_hq_k')}</dt>
              <dd className="m-0 mt-1 text-steel-950 font-medium">{t(lang, 'c_hq_v')}</dd>
            </div>
            <div className="pt-3.5">
              <dt className="text-steel-500">{t(lang, 'c_hours_k')}</dt>
              <dd className="m-0 mt-1 text-steel-800 tabular-nums">{t(lang, 'c_hours_v')}</dd>
            </div>
          </dl>

          <div className="pt-3 border-t border-steel-200">
            <a
              href={`${capabilitiesHref}#kho-bai-logistics`}
              className="inline-flex items-center min-h-[44px] text-sm font-medium text-pttc hover:underline no-underline"
            >
              {t(lang, 'c_wh_link')}
            </a>
          </div>
        </aside>
      </div>
    </section>
  );
}
