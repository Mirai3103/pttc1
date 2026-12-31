import { t, type I18nKey } from '../data/i18n';
import { PARTNERS } from '../data/partners';
import { getRoutePath, type PageKey } from '../data/routes';
import type { Lang } from '../stores/siteStore';
import {
  bandPaper,
  bandSurface,
  btnOutline,
  btnPrimary,
  logoTileBase,
  logoTileImg,
  sectionHeading,
} from '../styles/ui';

interface HomeOverviewProps {
  lang: Lang;
}

interface HomeGroupCard {
  page: PageKey;
  titleKey: I18nKey;
  factKey: I18nKey;
  descKey: I18nKey;
  linkKey: I18nKey;
  img: string;
  viAlt: string;
  enAlt: string;
}

const HOME_GROUPS: HomeGroupCard[] = [
  {
    page: 'sulfur',
    titleKey: 'home_g1_title',
    factKey: 'home_g1_fact',
    descKey: 'home_g1_desc',
    linkKey: 'home_g1_link',
    img: '/assets/sulfur-truck.jpg',
    viAlt: 'Bao jumbo Lưu huỳnh hạt BSR tại bãi xuất hàng PTTC JSC',
    enAlt: 'BSR Granular Sulfur jumbo bags loaded for dispatch at PTTC JSC',
  },
  {
    page: 'chemicals',
    titleKey: 'home_g2_title',
    factKey: 'home_g2_fact',
    descKey: 'home_g2_desc',
    linkKey: 'home_g2_link',
    img: '/assets/refinery-columns.jpg',
    viAlt: 'Hệ thống tháp công nghệ xử lý hóa chất tại nhà máy lọc dầu',
    enAlt: 'Refinery process columns and piping supplied with specialty chemicals',
  },
  {
    page: 'services',
    titleKey: 'home_g3_title',
    factKey: 'home_g3_fact',
    descKey: 'home_g3_desc',
    linkKey: 'home_g3_link',
    img: '/assets/chemical-cleaning.jpg',
    viAlt: 'Đội kỹ thuật PTTC JSC làm sạch thiết bị công nghệ nhà máy lọc dầu',
    enAlt: 'PTTC JSC field team performing industrial cleaning at an oil refinery',
  },
  {
    page: 'capabilities',
    titleKey: 'home_g4_title',
    factKey: 'home_g4_fact',
    descKey: 'home_g4_desc',
    linkKey: 'home_g4_link',
    img: '/assets/logistics-fleet.jpg',
    viAlt: 'Hệ thống kho bãi và đội xe vận tải hóa chất chuyên dụng PTTC JSC',
    enAlt: 'PTTC JSC HSE warehouse and dedicated chemical transport fleet',
  },
];

// Curated top 12 logos (6 key clients + 6 global principals); mobile shows first 8
const FEATURED_PARTNERS = [
  ...PARTNERS.filter((p) => p.group === 'client').slice(0, 6),
  ...PARTNERS.filter((p) => p.group === 'partner').slice(0, 6),
];

export default function HomeOverview({ lang }: HomeOverviewProps) {
  const contactHref = getRoutePath('contact', lang);
  const capabilitiesHref = getRoutePath('capabilities', lang);

  return (
    <>
      {/* Band 1: 4 Core Supply Lines */}
      <section className={bandSurface} aria-labelledby="home-groups-heading">
        <h2 className={sectionHeading} id="home-groups-heading" data-reveal="">
          {t(lang, 'home_groups_h2')}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-7">
          {HOME_GROUPS.map((group) => {
            const href = getRoutePath(group.page, lang);
            return (
              <a
                key={group.page}
                href={href}
                className="group bg-surface border border-steel-200 hover:border-pttc transition-colors no-underline text-inherit flex flex-col"
                data-reveal="media"
              >
                <div className="bg-steel-100 overflow-hidden border-b border-steel-200">
                  <img
                    src={group.img}
                    alt={lang === 'vi' ? group.viAlt : group.enAlt}
                    className="w-full h-auto block object-cover aspect-[16/10] transition-transform duration-300 group-hover:scale-[1.02]"
                    width={1200}
                    height={750}
                    loading="lazy"
                  />
                </div>
                <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3">
                  <div className="space-y-2">
                    <div className="text-xs font-medium text-pttc tabular-nums">{t(lang, group.factKey)}</div>
                    <h3 className="text-base sm:text-lg font-semibold text-steel-950 m-0 leading-snug group-hover:text-pttc transition-colors">
                      {t(lang, group.titleKey)}
                    </h3>
                    <p className="m-0 text-sm text-steel-600 leading-relaxed">{t(lang, group.descKey)}</p>
                  </div>
                  <div className="text-sm font-semibold text-steel-950 group-hover:text-pttc inline-flex items-center gap-1.5 min-h-[44px]">
                    <span>{t(lang, group.linkKey)}</span>
                    <span aria-hidden="true">→</span>
                  </div>
                </div>
              </a>
            );
          })}
        </div>
      </section>

      {/* Band 2: About PTTC JSC + Key Facts + Curated Client & Principal Logos */}
      <section className={bandPaper} aria-labelledby="home-about-heading">
        <div
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center pb-8 border-b border-steel-200"
          data-reveal=""
        >
          <div className="lg:col-span-5">
            <img
              src="/assets/pttc-hq-team.jpg"
              alt={
                lang === 'vi'
                  ? 'Tập thể cán bộ nhân viên PTTC JSC trước trụ sở chính tại Quảng Ngãi'
                  : 'PTTC JSC team in front of company headquarters in Quang Ngai'
              }
              className="w-full h-auto block object-cover object-[center_62%] aspect-[5/4] border border-steel-200"
              width={1200}
              height={1600}
              loading="lazy"
            />
          </div>
          <div className="lg:col-span-7 space-y-3">
            <h2 className={sectionHeading} id="home-about-heading">
              {t(lang, 'about_h3')}
            </h2>
            <p className="m-0 text-base sm:text-lg text-steel-700 leading-relaxed max-w-xl">
              {t(lang, 'about_p')}
            </p>
            <p className="m-0 text-sm text-steel-500">{t(lang, 'about_leader')}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 py-8 border-b border-steel-200" data-reveal="">
          <div>
            <div className="text-2xl sm:text-3xl font-semibold tabular-nums text-steel-950">
              {t(lang, 'home_stat_yr_v')}
            </div>
            <div className="text-xs sm:text-sm text-steel-600 mt-1">{t(lang, 'home_stat_yr_l')}</div>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-semibold tabular-nums text-steel-950">
              {t(lang, 'home_stat_wh_v')}
            </div>
            <div className="text-xs sm:text-sm text-steel-600 mt-1">{t(lang, 'home_stat_wh_l')}</div>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-semibold tabular-nums text-steel-950">
              {t(lang, 'home_stat_part_v')}
            </div>
            <div className="text-xs sm:text-sm text-steel-600 mt-1">{t(lang, 'home_stat_part_l')}</div>
          </div>
          <div>
            <div className="text-xl sm:text-2xl font-semibold tabular-nums text-steel-950">
              {t(lang, 'home_stat_iso_v')}
            </div>
            <div className="text-xs sm:text-sm text-steel-600 mt-1">{t(lang, 'home_stat_iso_l')}</div>
          </div>
        </div>

        <div className="pt-8">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2 className={sectionHeading} id="home-proof-heading">
              {t(lang, 'home_partners_h2')}
            </h2>
            <a
              href={`${capabilitiesHref}#doi-tac-khach-hang`}
              className="inline-flex items-center min-h-[44px] text-sm font-semibold text-pttc hover:underline no-underline"
            >
              {t(lang, 'home_partners_all')} →
            </a>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-3 mt-5">
            {FEATURED_PARTNERS.map((partner, idx) => (
              <div
                key={partner.title}
                className={`${logoTileBase} ${idx >= 8 ? 'hidden sm:flex' : 'flex'}`}
                title={partner.title}
              >
                <img src={partner.src} alt={partner.alt} className={logoTileImg} loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Band 3: Direct Quotation CTA */}
      <section className={bandSurface} aria-labelledby="home-cta-heading">
        <div className="bg-steel-50 border border-steel-200 p-6 sm:p-9 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h2 className={sectionHeading} id="home-cta-heading">
              {t(lang, 'home_cta_h2')}
            </h2>
            <p className="m-0 text-sm sm:text-base text-steel-600">{t(lang, 'home_cta_desc')}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a href={contactHref} className={btnPrimary}>
              <span>{t(lang, 'cta_primary')}</span>
            </a>
            <a href="tel:+84974609103" className={btnOutline}>
              <span className="tabular-nums">{t(lang, 'f_call')}</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
