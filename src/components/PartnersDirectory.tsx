import * as React from 'react';
import { useStore } from '@nanostores/react';
import { Tabs } from '@base-ui/react/tabs';
import { $lang } from '../stores/siteStore';
import { t } from '../data/i18n';
import { PARTNERS, type PartnerGroup } from '../data/partners';

type PartnerFilter = 'all' | PartnerGroup;

export default function PartnersDirectory() {
  const lang = useStore($lang);
  const [filter, setFilter] = React.useState<PartnerFilter>('all');

  const visiblePartners = React.useMemo(
    () => (filter === 'all' ? PARTNERS : PARTNERS.filter((p) => p.group === filter)),
    [filter]
  );

  const handleFilterChange = (value: string | number | null) => {
    if (value === 'all' || value === 'client' || value === 'partner') {
      setFilter(value);
    }
  };

  return (
    <section className="ts-band ts-band--surface" id="doi-tac-khach-hang" aria-labelledby="heading-partners">
      <Tabs.Root value={filter} onValueChange={handleFilterChange}>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl" data-reveal="">
            <h2 className="ts-heading" id="heading-partners">
              {t(lang, 'part_h2')}
            </h2>
            <p className="ts-lead mt-4">{t(lang, 'part_lead')}</p>
          </div>

          <Tabs.List className="tab-rail shrink-0" aria-label="Lọc danh sách khách hàng và đối tác">
            <Tabs.Tab value="all" className="tab-btn">
              {t(lang, 'ptab_all')}
            </Tabs.Tab>
            <Tabs.Tab value="client" className="tab-btn">
              {t(lang, 'ptab_clients')}
            </Tabs.Tab>
            <Tabs.Tab value="partner" className="tab-btn">
              {t(lang, 'ptab_principals')}
            </Tabs.Tab>
          </Tabs.List>
        </div>

        <div id="partner-grid" className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-6 gap-3 mt-8">
          {visiblePartners.map((partner, idx) => (
            <div
              key={`${filter}-${partner.title}`}
              className="logo-tile is-filtering"
              title={partner.title}
              style={{ '--tile-i': idx } as React.CSSProperties}
            >
              <img src={partner.src} alt={partner.alt} loading="lazy" />
            </div>
          ))}
        </div>
      </Tabs.Root>
    </section>
  );
}
