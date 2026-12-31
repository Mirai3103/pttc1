import { atom } from 'nanostores';
import { getRoutePath } from '../data/routes';

export type Lang = 'vi' | 'en';
export type RfqCategory = 'sulfur' | 'process' | 'basic' | 'equip' | 'service' | 'logistics';

const ITEMS_STORAGE_KEY = 'pttc_rfq_items_v1';
const CATEGORY_STORAGE_KEY = 'pttc_rfq_category_v1';
const VALID_CATEGORIES: RfqCategory[] = ['sulfur', 'process', 'basic', 'equip', 'service', 'logistics'];

export const $lang = atom<Lang>('vi');
export const $selectedRfqItems = atom<string[]>([]);
export const $rfqCategory = atom<RfqCategory>('sulfur');
export const $activeProof = atom<number>(0);

let hasHydratedStorage = false;
let storageListenerBound = false;

function persistItems(items: string[]) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(ITEMS_STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage quota / private mode errors
  }
}

function persistCategory(category: RfqCategory) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(CATEGORY_STORAGE_KEY, category);
  } catch {
    // Ignore storage quota / private mode errors
  }
}

function readStoredItems(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(ITEMS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.filter((v): v is string => typeof v === 'string' && v.trim().length > 0);
    }
  } catch {
    // Ignore malformed storage values
  }
  return [];
}

function readStoredCategory(): RfqCategory | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(CATEGORY_STORAGE_KEY);
    if (raw && VALID_CATEGORIES.includes(raw as RfqCategory)) {
      return raw as RfqCategory;
    }
  } catch {
    // Ignore storage errors
  }
  return null;
}

/**
 * Call inside useEffect on the client to restore persisted RFQ selections
 * without causing SSR/hydration mismatches.
 */
export function hydrateRfqStore() {
  if (typeof window === 'undefined') return;
  if (!hasHydratedStorage) {
    hasHydratedStorage = true;
    const savedItems = readStoredItems();
    if (savedItems.length > 0) {
      $selectedRfqItems.set(savedItems);
    }
    const savedCategory = readStoredCategory();
    if (savedCategory) {
      $rfqCategory.set(savedCategory);
    }
  }

  if (!storageListenerBound) {
    storageListenerBound = true;
    window.addEventListener('storage', (e) => {
      if (e.key === ITEMS_STORAGE_KEY) {
        $selectedRfqItems.set(readStoredItems());
      } else if (e.key === CATEGORY_STORAGE_KEY) {
        const nextCat = readStoredCategory();
        if (nextCat) $rfqCategory.set(nextCat);
      }
    });
  }
}

export function setLanguage(lang: Lang) {
  $lang.set(lang);
  if (typeof document !== 'undefined') {
    document.documentElement.lang = lang;
  }
}

export function setRfqCategory(category: RfqCategory) {
  $rfqCategory.set(category);
  persistCategory(category);
}

export function toggleRfqItem(name: string) {
  const current = $selectedRfqItems.get();
  const next = current.includes(name)
    ? current.filter((item) => item !== name)
    : [...current, name];
  $selectedRfqItems.set(next);
  persistItems(next);
}

export function addRfqItemAndJump(name: string, category?: RfqCategory, lang?: Lang) {
  const current = $selectedRfqItems.get();
  if (!current.includes(name)) {
    const next = [...current, name];
    $selectedRfqItems.set(next);
    persistItems(next);
  }
  if (category) {
    $rfqCategory.set(category);
    persistCategory(category);
  }
  if (typeof window === 'undefined') return;

  const target = document.getElementById('lien-he');
  if (target) {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const header = document.getElementById('sticky-header');
    const offset = header ? header.offsetHeight + 6 : 70;
    const destY = Math.max(0, target.getBoundingClientRect().top + window.scrollY - offset);
    window.scrollTo({
      top: destY,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
    const nameInput = document.getElementById('rfq-name');
    if (nameInput instanceof HTMLElement) {
      nameInput.focus({ preventScroll: true });
    }
    return;
  }

  const resolvedLang = lang ?? $lang.get();
  window.location.href = getRoutePath('contact', resolvedLang);
}

export function removeRfqItem(name: string) {
  const next = $selectedRfqItems.get().filter((item) => item !== name);
  $selectedRfqItems.set(next);
  persistItems(next);
}

export function clearRfqItems() {
  $selectedRfqItems.set([]);
  persistItems([]);
}

export function setActiveProof(index: number) {
  $activeProof.set(index);
}
