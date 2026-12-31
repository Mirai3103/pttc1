import { atom } from 'nanostores';

export type Lang = 'vi' | 'en';
export type RfqCategory = 'sulfur' | 'process' | 'basic' | 'equip' | 'service' | 'logistics';

export const $lang = atom<Lang>('vi');
export const $selectedRfqItems = atom<string[]>([]);
export const $rfqCategory = atom<RfqCategory>('sulfur');
export const $activeProof = atom<number>(0);

export function setLanguage(lang: Lang) {
  $lang.set(lang);
  if (typeof document !== 'undefined') {
    document.documentElement.lang = lang;
  }
}

export function toggleRfqItem(name: string) {
  const current = $selectedRfqItems.get();
  if (current.includes(name)) {
    $selectedRfqItems.set(current.filter((item) => item !== name));
  } else {
    $selectedRfqItems.set([...current, name]);
  }
}

export function addRfqItemAndJump(name: string, category?: RfqCategory) {
  const current = $selectedRfqItems.get();
  if (!current.includes(name)) {
    $selectedRfqItems.set([...current, name]);
  }
  if (category) {
    $rfqCategory.set(category);
  }
  if (typeof document !== 'undefined') {
    const target = document.getElementById('lien-he');
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (target) {
      const header = document.getElementById('sticky-header');
      const offset = header ? header.offsetHeight + 6 : 70;
      const destY = Math.max(0, target.getBoundingClientRect().top + window.scrollY - offset);
      window.scrollTo({
        top: destY,
        behavior: prefersReduced ? 'auto' : 'smooth',
      });
    }
    const nameInput = document.getElementById('rfq-name');
    if (nameInput instanceof HTMLElement) {
      nameInput.focus({ preventScroll: true });
    }
  }
}

export function removeRfqItem(name: string) {
  $selectedRfqItems.set($selectedRfqItems.get().filter((item) => item !== name));
}

export function clearRfqItems() {
  $selectedRfqItems.set([]);
}

export function setActiveProof(index: number) {
  $activeProof.set(index);
}
