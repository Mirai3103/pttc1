import * as React from 'react';
import { Button } from '@base-ui/react/button';
import { Tabs } from '@base-ui/react/tabs';
import { t } from '../data/i18n';
import { PARTNERS, type PartnerGroup } from '../data/partners';
import type { Lang } from '../stores/siteStore';
import {
  bandSurface,
  btnOutline,
  logoTileBase,
  logoTileImg,
  sectionHeading,
  tabBtn,
  tabRail,
} from '../styles/ui';

interface PartnersDirectoryProps {
  lang: Lang;
}

type PartnerFilter = 'all' | PartnerGroup;
const MOBILE_INITIAL_LIMIT = 8;

export default function PartnersDirectory({ lang }: PartnersDirectoryProps) {
  const [filter, setFilter] = React.useState<PartnerFilter>('all');
  const [mobileExpanded, setMobileExpanded] = React.useState(false);

  const visiblePartners = React.useMemo(
    () => (filter === 'all' ? PARTNERS : PARTNERS.filter((p) => p.group === filter)),
    [filter]
  );

  const handleFilterChange = (value: string | number | null) => {
    if (value === 'all' || value === 'client' || value === 'partner') {
      setFilter(value);
      setMobileExpanded(false);
    }
  };

  const hasMoreOnMobile = visiblePartners.length > MOBILE_INITIAL_LIMIT;

  return (
    <section className={bandSurface} id="doi-tac-khach-hang" aria-labelledby="heading-partners">
      <Tabs.Root value={filter} onValueChange={handleFilterChange}>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <h2 className={sectionHeading} id="heading-partners">
            {t(lang, 'part_h2')}
          </h2>

          <Tabs.List
            className={`${tabRail} shrink-0`}
            aria-label={lang === 'vi' ? 'Lọc khách hàng và đối tác' : 'Filter clients and principals'}
          >
            <Tabs.Tab value="all" className={tabBtn}>
              {t(lang, 'ptab_all')}
            </Tabs.Tab>
            <Tabs.Tab value="client" className={tabBtn}>
              {t(lang, 'ptab_clients')}
            </Tabs.Tab>
            <Tabs.Tab value="partner" className={tabBtn}>
              {t(lang, 'ptab_principals')}
            </Tabs.Tab>
          </Tabs.List>
        </div>

        <div id="partner-grid" className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-6 gap-3 mt-7">
          {visiblePartners.map((partner, idx) => {
            const hideOnMobile = !mobileExpanded && idx >= MOBILE_INITIAL_LIMIT;
            return (
              <div
                key={`${filter}-${partner.title}`}
                className={`${logoTileBase} ${
                  hideOnMobile ? 'hidden md:flex' : 'flex'
                } in-[.has-motion]:animate-row-fade-in [animation-delay:calc(var(--tile-i,0)*14ms)]`}
                title={partner.title}
                style={{ '--tile-i': idx } as React.CSSProperties}
              >
                <img src={partner.src} alt={partner.alt} className={logoTileImg} loading="lazy" />
              </div>
            );
          })}
        </div>

        {/* Mobile-only expand/collapse button (shows 8 logos initially on < 768px) */}
        {hasMoreOnMobile && (
          <div className="mt-5 md:hidden">
            <Button
              type="button"
              onClick={() => setMobileExpanded((prev) => !prev)}
              className={`${btnOutline} w-full`}
            >
              <span>
                {mobileExpanded
                  ? t(lang, 'partners_show_less')
                  : `${t(lang, 'partners_show_more')} (${visiblePartners.length})`}
              </span>
            </Button>
          </div>
        )}
      </Tabs.Root>
    </section>
  );
}
