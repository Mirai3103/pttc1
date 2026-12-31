import * as React from 'react';
import { Button } from '@base-ui/react/button';
import { Field } from '@base-ui/react/field';
import { Form } from '@base-ui/react/form';
import { Toggle } from '@base-ui/react/toggle';
import { ToggleGroup } from '@base-ui/react/toggle-group';
import {
  clearRfqItems,
  readSessionFormDraft,
  removeRfqItem,
  setRfqCategories,
  writeSessionFormDraft,
  type Lang,
  type RfqCategory,
} from '../stores/siteStore';
import { useHydratedRfqCategories, useHydratedRfqItems } from '../hooks/useRfqState';
import { getRfqItemLabel } from '../data/rfqCatalog';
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

const categoryChipClass =
  'inline-flex items-center gap-1.5 min-h-[44px] px-3 py-2 border-[1.5px] border-control-border rounded-[2px] bg-surface text-steel-800 font-sans text-xs sm:text-sm font-medium text-left cursor-pointer transition-colors duration-150 hover:border-pttc hover:text-pttc data-[pressed]:bg-pttc data-[pressed]:border-pttc data-[pressed]:text-surface aria-pressed:bg-pttc aria-pressed:border-pttc aria-pressed:text-surface focus-visible:outline-2 focus-visible:outline-pttc focus-visible:outline-offset-2';

export default function ContactRfqSection({ lang }: ContactRfqSectionProps) {
  const selectedItemIds = useHydratedRfqItems();
  const categories = useHydratedRfqCategories();

  const [name, setName] = React.useState('');
  const [company, setCompany] = React.useState('');
  const [phone, setPhone] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [location, setLocation] = React.useState('');
  const [notes, setNotes] = React.useState('');
  const [formHydrated, setFormHydrated] = React.useState(false);

  const [errorMsg, setErrorMsg] = React.useState('');
  const [draftText, setDraftText] = React.useState('');
  const [mailtoHref, setMailtoHref] = React.useState('mailto:admin@pttc.com.vn');
  const [copyStatus, setCopyStatus] = React.useState('');

  React.useEffect(() => {
    const saved = readSessionFormDraft();
    setName(saved.name);
    setCompany(saved.company);
    setPhone(saved.phone);
    setEmail(saved.email);
    setLocation(saved.location);
    setNotes(saved.notes);
    setFormHydrated(true);
  }, []);

  React.useEffect(() => {
    if (!formHydrated) return;
    writeSessionFormDraft({ name, company, phone, email, location, notes });
  }, [formHydrated, name, company, phone, email, location, notes]);

  const removeVerb = lang === 'vi' ? 'Bỏ chọn' : 'Remove';
  const chemicalsHref = getRoutePath('chemicals', lang);
  const servicesHref = getRoutePath('services', lang);
  const capabilitiesHref = getRoutePath('capabilities', lang);

  const categoryItems = React.useMemo(
    () => CATEGORY_OPTIONS.map((opt) => ({ value: opt.value, label: t(lang, opt.labelKey) })),
    [lang]
  );

  const selectedLabels = React.useMemo(
    () => selectedItemIds.map((id) => ({ id, label: getRfqItemLabel(id, lang) })),
    [selectedItemIds, lang]
  );

  const handleCategoryChange = (nextValues: string[]) => {
    setRfqCategories(nextValues as RfqCategory[]);
  };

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

    const activeCategoryLabels = categoryItems
      .filter((opt) => categories.includes(opt.value))
      .map((opt) => opt.label);

    const groupSummary =
      activeCategoryLabels.length > 0
        ? activeCategoryLabels.join('; ')
        : lang === 'vi'
          ? 'Yêu cầu báo giá chung'
          : 'General inquiry';

    const categoryLine =
      activeCategoryLabels.length > 0
        ? lang === 'vi'
          ? `Nhóm hạng mục: ${activeCategoryLabels.join('; ')}`
          : `${activeCategoryLabels.length > 1 ? 'Inquiry categories' : 'Inquiry category'}: ${activeCategoryLabels.join('; ')}`
        : null;

    const itemLines = selectedLabels.map((item) => item.label);

    const lines = (
      lang === 'vi'
        ? [
            'Kính gửi: Công ty Cổ phần Công nghệ Hóa dầu Việt Nam (PTTC JSC)',
            `Người liên hệ: ${cleanName}`,
            `Đơn vị / Nhà máy: ${cleanCompany}`,
            `Điện thoại / Zalo: ${cleanPhone}`,
            cleanEmail ? `Email: ${cleanEmail}` : null,
            categoryLine,
            cleanLocation ? `Địa điểm giao / Khối lượng dự kiến: ${cleanLocation}` : null,
            itemLines.length > 0 ? `Danh mục đã chọn:\n- ${itemLines.join('\n- ')}` : null,
            cleanNotes ? `Yêu cầu kỹ thuật / COA, MSDS:\n${cleanNotes}` : null,
          ]
        : [
            'To: Vietnam Petrochemical Technology Joint Stock Company (PTTC JSC)',
            `Contact person: ${cleanName}`,
            `Company / Plant: ${cleanCompany}`,
            `Phone / Zalo: ${cleanPhone}`,
            cleanEmail ? `Work email: ${cleanEmail}` : null,
            categoryLine,
            cleanLocation ? `Delivery location / Estimated volume: ${cleanLocation}` : null,
            itemLines.length > 0 ? `Selected items:\n- ${itemLines.join('\n- ')}` : null,
            cleanNotes ? `Technical / COA & MSDS requirements:\n${cleanNotes}` : null,
          ]
    )
      .filter((line): line is string => Boolean(line))
      .join('\n');

    const subject = `[RFQ] ${cleanCompany} — ${groupSummary}`;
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

            {/* Multi-select Inquiry Categories (auto-derived from cart, never defaults to Sulfur) */}
            <fieldset className="m-0 p-0 border-0 space-y-2">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <legend className="text-sm font-medium text-steel-800 p-0">
                  {t(lang, 'f_group')}
                </legend>
                <span className="text-xs text-steel-500">
                  {t(lang, 'f_group_hint')}
                </span>
              </div>
              <ToggleGroup
                id="rfq-groups"
                multiple
                value={categories}
                onValueChange={handleCategoryChange}
                className="flex flex-wrap gap-2"
                aria-label={t(lang, 'f_group')}
              >
                {categoryItems.map((item) => {
                  const isActive = categories.includes(item.value);
                  return (
                    <Toggle key={item.value} value={item.value} className={categoryChipClass}>
                      <span aria-hidden="true" className="text-xs font-bold">
                        {isActive ? '✓' : '+'}
                      </span>
                      <span>{item.label}</span>
                    </Toggle>
                  );
                })}
              </ToggleGroup>
            </fieldset>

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

            {/* Selected items persisted across pages via localStorage */}
            <Field.Root name="items">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                <Field.Label htmlFor="rfq-items" className="block text-sm font-medium text-steel-800">
                  {t(lang, 'f_items')}
                </Field.Label>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <a
                    href={chemicalsHref}
                    className="inline-flex items-center min-h-[44px] text-xs font-medium text-pttc hover:underline no-underline"
                  >
                    {t(lang, 'f_browse_chem')}
                  </a>
                  <a
                    href={servicesHref}
                    className="inline-flex items-center min-h-[44px] text-xs font-medium text-pttc hover:underline no-underline"
                  >
                    {t(lang, 'f_browse_svc')}
                  </a>
                  {selectedLabels.length > 0 && (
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

              {selectedLabels.length > 0 && (
                <div id="rfq-selected-pills" className="flex flex-wrap gap-2 mb-2.5">
                  {selectedLabels.map((item) => (
                    <Button
                      key={item.id}
                      type="button"
                      className={rfqChipBtn}
                      aria-label={`${removeVerb} ${item.label}`}
                      onClick={() => removeRfqItem(item.id)}
                    >
                      <span>{item.label}</span>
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
              <dd className="m-0 mt-1 font-medium">
                <a
                  href="https://www.google.com/maps/search/?api=1&query=L%C3%B4%20E5.10%20Ng%E1%BB%8Dc%20B%E1%BA%A3o%20Vi%C3%AAn%2C%20P.%20Ngh%C4%A9a%20L%E1%BB%99%2C%20TP.%20Qu%E1%BA%A3ng%20Ng%C3%A3i"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-steel-950 hover:text-pttc hover:underline"
                  title={lang === 'vi' ? 'Mở trên Google Maps' : 'Open in Google Maps'}
                >
                  {t(lang, 'c_hq_v')} <span aria-hidden="true">↗</span>
                </a>
              </dd>
            </div>
            <div className="py-3.5">
              <dt className="text-steel-500">{t(lang, 'c_hours_k')}</dt>
              <dd className="m-0 mt-1 text-steel-800 tabular-nums">{t(lang, 'c_hours_v')}</dd>
            </div>
            <div className="pt-3.5">
              <dt className="text-steel-500">{t(lang, 'c_fb_k')}</dt>
              <dd className="m-0 mt-1 font-medium">
                <a
                  href="https://www.facebook.com/people/Viet-Nam-Petrochemical-Technology-JSC/100063621908124/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-pttc hover:underline"
                >
                  <span>{t(lang, 'c_fb_v')}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </dd>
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
