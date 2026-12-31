import * as React from 'react';
import { useStore } from '@nanostores/react';
import { Button } from '@base-ui/react/button';
import { Field } from '@base-ui/react/field';
import { Form } from '@base-ui/react/form';
import { Select } from '@base-ui/react/select';
import {
  $activeProof,
  $lang,
  $rfqCategory,
  $selectedRfqItems,
  clearRfqItems,
  removeRfqItem,
  type RfqCategory,
} from '../stores/siteStore';
import { t, type I18nKey } from '../data/i18n';
import { PROOF_ITEMS } from '../data/proofs';

const CATEGORY_OPTIONS: { value: RfqCategory; labelKey: I18nKey }[] = [
  { value: 'sulfur', labelKey: 'opt_sulfur' },
  { value: 'process', labelKey: 'opt_process' },
  { value: 'basic', labelKey: 'opt_basic' },
  { value: 'equip', labelKey: 'opt_equip' },
  { value: 'service', labelKey: 'opt_service' },
  { value: 'logistics', labelKey: 'opt_logistics' },
];

export default function ContactRfqSection() {
  const lang = useStore($lang);
  const activeProofIdx = useStore($activeProof);
  const selectedItems = useStore($selectedRfqItems);
  const category = useStore($rfqCategory);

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

  const activeProof = PROOF_ITEMS[activeProofIdx] ?? PROOF_ITEMS[0];
  const bookendCaption = lang === 'vi' ? activeProof.viCap : activeProof.enCap;
  const removeVerb = lang === 'vi' ? 'Bỏ chọn' : 'Remove';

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
            cleanNotes ? `Yêu cầu kỹ thuật bổ sung:\n${cleanNotes}` : null,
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
            cleanNotes ? `Additional technical requirements:\n${cleanNotes}` : null,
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
    <section className="ts-band ts-band--paper" id="lien-he" aria-labelledby="heading-contact">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left column (5 cols): Bookend visual + direct verified office contacts */}
        <div className="lg:col-span-5 space-y-6">
          <figure className="m-0 bg-white border border-steel-200">
            <img
              id="bookend-img"
              src={activeProof.img}
              alt="Tổ hợp lọc hóa dầu — đối tượng phục vụ trọng tâm của PTTC JSC"
              className="w-full h-auto block object-cover aspect-[16/10]"
              width={1600}
              height={900}
              loading="lazy"
            />
            <figcaption id="bookend-caption" className="px-4 py-3 text-sm text-steel-700 border-t border-steel-200">
              {bookendCaption}
            </figcaption>
          </figure>

          <div className="bg-white border border-steel-200 p-6 space-y-4 text-sm">
            <h3 className="text-base font-semibold text-steel-950 m-0">{t(lang, 'contact_dir_title')}</h3>
            <dl className="m-0 space-y-3.5">
              <div>
                <dt className="text-steel-500">{t(lang, 'c_hq_k')}</dt>
                <dd className="m-0 mt-0.5 text-steel-950 font-medium">{t(lang, 'c_hq_v')}</dd>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <dt className="text-steel-500">{t(lang, 'c_sales_k')}</dt>
                  <dd className="m-0 mt-0.5 font-semibold tabular">
                    <a href="tel:+84974609103" className="text-pttc hover:underline whitespace-nowrap">
                      {t(lang, 'phone_sales_num')}
                    </a>{' '}
                    <span>{t(lang, 'sales_rep')}</span>
                  </dd>
                </div>
                <div>
                  <dt className="text-steel-500">{t(lang, 'c_office_k')}</dt>
                  <dd className="m-0 mt-0.5 font-semibold tabular">
                    <a href="tel:+842553719179" className="text-steel-950 hover:text-pttc whitespace-nowrap">
                      {t(lang, 'phone_office_1')}
                    </a>{' '}
                    ·{' '}
                    <a href="tel:+84903540179" className="text-steel-950 hover:text-pttc whitespace-nowrap">
                      {t(lang, 'phone_office_2')}
                    </a>
                  </dd>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <dt className="text-steel-500">Email</dt>
                  <dd className="m-0 mt-0.5 font-medium">
                    <a href="mailto:admin@pttc.com.vn" className="text-pttc hover:underline">
                      admin@pttc.com.vn
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-steel-500">{t(lang, 'c_hours_k')}</dt>
                  <dd className="m-0 mt-0.5 text-steel-800 tabular">{t(lang, 'c_hours_v')}</dd>
                </div>
              </div>
              <div className="pt-3 border-t border-steel-200">
                <dt className="text-steel-500">{t(lang, 'c_wh_k')}</dt>
                <dd className="m-0 mt-1 text-steel-700 leading-relaxed space-y-1">
                  <div>{t(lang, 'c_wh_1')}</div>
                  <div>{t(lang, 'c_wh_2')}</div>
                  <div>{t(lang, 'c_wh_3')}</div>
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Right column (7 cols): Base UI Form + Field + Select B2B RFQ Draft Composer */}
        <div className="lg:col-span-7 bg-white border border-steel-200 p-6 sm:p-9">
          <h2 className="ts-heading text-[clamp(1.65rem,2.6vw,2.45rem)]" id="heading-contact">
            {t(lang, 'rfq_h2')}
          </h2>
          <p className="mt-3 text-sm sm:text-[0.96875rem] text-steel-600 leading-relaxed">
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
                  className="field-input"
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
                  className="field-input"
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
                  className="field-input tabular"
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
                  className="field-input"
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
                    if (val) $rfqCategory.set(val as RfqCategory);
                  }}
                >
                  <Select.Label className="block text-sm font-medium text-steel-800 mb-1.5 cursor-default">
                    {t(lang, 'f_group')}
                  </Select.Label>
                  <Select.Trigger
                    id="rfq-group"
                    className="field-input flex items-center justify-between gap-2 text-left cursor-pointer"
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
                      <Select.Popup className="select-popup">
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
                  className="field-input"
                  placeholder={t(lang, 'f_location_ph')}
                />
              </Field.Root>
            </div>

            {/* Selected items carried from Section 4 & 5 */}
            <Field.Root name="items">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                <Field.Label htmlFor="rfq-items" className="block text-sm font-medium text-steel-800">
                  {t(lang, 'f_items')}
                </Field.Label>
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

              {selectedItems.length > 0 && (
                <div id="rfq-selected-pills" className="flex flex-wrap gap-2 mb-2">
                  {selectedItems.map((item) => (
                    <Button
                      key={item}
                      type="button"
                      className="rfq-chip-btn"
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
                className="field-input py-3"
                placeholder={t(lang, 'f_items_ph')}
              />
            </Field.Root>

            {errorMsg && (
              <div id="rfq-error" className="p-3.5 bg-red-50 border border-red-300 text-red-900 text-sm" role="alert">
                {errorMsg}
              </div>
            )}

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button type="submit" className="ts-button">
                <span>{t(lang, 'f_submit')}</span>
              </Button>
              <a href="tel:+84974609103" className="ts-button ts-button--outline">
                <span className="tabular">{t(lang, 'f_call')}</span>
              </a>
            </div>
          </Form>

          {/* Transparent Draft Output */}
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
                className="m-0 p-3.5 bg-white border border-steel-200 text-xs sm:text-sm text-steel-800 whitespace-pre-wrap font-sans leading-relaxed"
              >
                {draftText}
              </pre>
              <div className="flex flex-wrap items-center gap-3">
                <a id="rfq-mailto-btn" href={mailtoHref} className="ts-button">
                  <span>{t(lang, 'draft_email')}</span>
                </a>
                <Button type="button" id="rfq-copy-btn" onClick={handleCopy} className="ts-button ts-button--outline">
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
      </div>
    </section>
  );
}
