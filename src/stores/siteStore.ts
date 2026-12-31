import { atom } from 'nanostores';
import { getRoutePath } from '../data/routes';
import {
  deriveRfqCategories,
  getRfqItemCategory,
  normalizeRfqItemId,
} from '../data/rfqCatalog';

export type Lang = 'vi' | 'en';
export type RfqCategory = 'sulfur' | 'process' | 'basic' | 'equip' | 'service' | 'logistics';

export interface RfqFormDraft {
  name: string;
  company: string;
  phone: string;
  email: string;
  location: string;
  notes: string;
}

export const EMPTY_RFQ_FORM_DRAFT: RfqFormDraft = {
  name: '',
  company: '',
  phone: '',
  email: '',
  location: '',
  notes: '',
};

const ITEMS_STORAGE_KEY = 'pttc_rfq_items_v1';
const CATEGORIES_STORAGE_KEY = 'pttc_rfq_categories_v2';
const LEGACY_CATEGORY_STORAGE_KEY = 'pttc_rfq_category_v1';
const FORM_SESSION_KEY = 'pttc_rfq_form_session_v1';
const VALID_CATEGORIES: RfqCategory[] = ['sulfur', 'process', 'basic', 'equip', 'service', 'logistics'];

export const $lang = atom<Lang>('vi');
export const $selectedRfqItems = atom<string[]>([]);
export const $rfqCategories = atom<RfqCategory[]>([]);
export const $activeProof = atom<number>(0);

let hasHydratedStorage = false;
let storageListenerBound = false;

function uniqueCategories(cats: RfqCategory[]): RfqCategory[] {
  const seen = new Set<RfqCategory>();
  const out: RfqCategory[] = [];
  for (const cat of cats) {
    if (VALID_CATEGORIES.includes(cat) && !seen.has(cat)) {
      seen.add(cat);
      out.push(cat);
    }
  }
  return out;
}

function uniqueNormalizedItems(items: string[]): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const raw of items) {
    const id = normalizeRfqItemId(raw);
    if (id && !seen.has(id)) {
      seen.add(id);
      out.push(id);
    }
  }
  return out;
}

function persistItems(items: string[]) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(ITEMS_STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage quota / private mode errors
  }
}

function persistCategories(categories: RfqCategory[]) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(CATEGORIES_STORAGE_KEY, JSON.stringify(categories));
    window.localStorage.removeItem(LEGACY_CATEGORY_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}

function readStoredItems(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(ITEMS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return uniqueNormalizedItems(
        parsed.filter((v): v is string => typeof v === 'string' && v.trim().length > 0)
      );
    }
  } catch {
    // Ignore malformed storage values
  }
  return [];
}

function readStoredCategories(): RfqCategory[] | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(CATEGORIES_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return uniqueCategories(
        parsed.filter((v): v is RfqCategory => typeof v === 'string' && VALID_CATEGORIES.includes(v as RfqCategory))
      );
    }
  } catch {
    // Ignore storage errors
  }
  return null;
}

export function readSessionFormDraft(): RfqFormDraft {
  if (typeof window === 'undefined') return EMPTY_RFQ_FORM_DRAFT;
  try {
    const raw = window.sessionStorage.getItem(FORM_SESSION_KEY);
    if (!raw) return EMPTY_RFQ_FORM_DRAFT;
    const parsed = JSON.parse(raw) as Partial<RfqFormDraft>;
    return {
      name: typeof parsed.name === 'string' ? parsed.name : '',
      company: typeof parsed.company === 'string' ? parsed.company : '',
      phone: typeof parsed.phone === 'string' ? parsed.phone : '',
      email: typeof parsed.email === 'string' ? parsed.email : '',
      location: typeof parsed.location === 'string' ? parsed.location : '',
      notes: typeof parsed.notes === 'string' ? parsed.notes : '',
    };
  } catch {
    return EMPTY_RFQ_FORM_DRAFT;
  }
}

export function writeSessionFormDraft(draft: RfqFormDraft) {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.setItem(FORM_SESSION_KEY, JSON.stringify(draft));
  } catch {
    // Ignore private mode / quota errors
  }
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
    $selectedRfqItems.set(savedItems);
    if (savedItems.length > 0) {
      persistItems(savedItems);
    }

    const derived = deriveRfqCategories(savedItems);
    const savedCategories = readStoredCategories();
    if (savedCategories !== null) {
      // Ensure any categories derived from currently selected items are always included
      $rfqCategories.set(uniqueCategories([...derived, ...savedCategories]));
    } else {
      $rfqCategories.set(derived);
    }
  }

  if (!storageListenerBound) {
    storageListenerBound = true;
    window.addEventListener('storage', (e) => {
      if (e.key === ITEMS_STORAGE_KEY) {
        const nextItems = readStoredItems();
        $selectedRfqItems.set(nextItems);
        const derived = deriveRfqCategories(nextItems);
        const saved = readStoredCategories() ?? [];
        $rfqCategories.set(uniqueCategories([...derived, ...saved]));
      } else if (e.key === CATEGORIES_STORAGE_KEY) {
        const nextCats = readStoredCategories();
        if (nextCats !== null) $rfqCategories.set(nextCats);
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

export function setRfqCategories(categories: RfqCategory[]) {
  const next = uniqueCategories(categories);
  $rfqCategories.set(next);
  persistCategories(next);
}

export function toggleRfqCategory(category: RfqCategory) {
  const current = $rfqCategories.get();
  const next = current.includes(category)
    ? current.filter((c) => c !== category)
    : [...current, category];
  setRfqCategories(next);
}

function syncCategoriesAfterItemMutation(prevItems: string[], nextItems: string[], explicitCategory?: RfqCategory) {
  const prevDerived = new Set(deriveRfqCategories(prevItems));
  const nextDerived = deriveRfqCategories(nextItems);
  const nextDerivedSet = new Set(nextDerived);

  // Preserve categories that the user manually selected outside of previous auto-derived items
  const manualCategories = $rfqCategories.get().filter((cat) => !prevDerived.has(cat));
  const combined = uniqueCategories([
    ...nextDerived,
    ...(explicitCategory ? [explicitCategory] : []),
    ...manualCategories.filter((cat) => !nextDerivedSet.has(cat)),
  ]);

  $rfqCategories.set(combined);
  persistCategories(combined);
}

export function toggleRfqItem(idOrName: string) {
  const id = normalizeRfqItemId(idOrName);
  const current = $selectedRfqItems.get();
  const next = current.includes(id)
    ? current.filter((item) => item !== id)
    : [...current, id];
  $selectedRfqItems.set(next);
  persistItems(next);
  syncCategoriesAfterItemMutation(current, next);
}

export function addRfqItemAndJump(idOrName: string, category?: RfqCategory, lang?: Lang) {
  const id = normalizeRfqItemId(idOrName);
  const current = $selectedRfqItems.get();
  const next = current.includes(id) ? current : [...current, id];
  $selectedRfqItems.set(next);
  persistItems(next);
  syncCategoriesAfterItemMutation(current, next, category ?? getRfqItemCategory(id) ?? undefined);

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

export function removeRfqItem(idOrName: string) {
  const id = normalizeRfqItemId(idOrName);
  const current = $selectedRfqItems.get();
  const next = current.filter((item) => item !== id);
  $selectedRfqItems.set(next);
  persistItems(next);
  syncCategoriesAfterItemMutation(current, next);
}

export function clearRfqItems() {
  const current = $selectedRfqItems.get();
  $selectedRfqItems.set([]);
  persistItems([]);
  syncCategoriesAfterItemMutation(current, []);
}

export function setActiveProof(index: number) {
  $activeProof.set(index);
}
