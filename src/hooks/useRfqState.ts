import * as React from 'react';
import { useStore } from '@nanostores/react';
import {
  $rfqCategories,
  $selectedRfqItems,
  hydrateRfqStore,
  type RfqCategory,
} from '../stores/siteStore';

/**
 * Hydration-safe hook for persisted RFQ items across multiple Astro React islands.
 * Guarantees SSR and first client render match (empty array), even if an earlier
 * island already hydrated the shared nanostore from localStorage.
 */
export function useHydratedRfqItems(): string[] {
  const items = useStore($selectedRfqItems);
  const [hydrated, setHydrated] = React.useState(false);

  React.useEffect(() => {
    hydrateRfqStore();
    setHydrated(true);
  }, []);

  return hydrated ? items : [];
}

/**
 * Hydration-safe hook for persisted/derived RFQ categories across multiple Astro React islands.
 * Defaults to an empty array (never implicitly selects Sulfur).
 */
export function useHydratedRfqCategories(): RfqCategory[] {
  const categories = useStore($rfqCategories);
  const [hydrated, setHydrated] = React.useState(false);

  React.useEffect(() => {
    hydrateRfqStore();
    setHydrated(true);
  }, []);

  return hydrated ? categories : [];
}
