/**
 * Shared Tailwind utility compositions for reusable interactive primitives and bands.
 * All color, spacing, shadow, and motion tokens are declared in src/styles/global.css (@theme).
 */

const btnShared =
  'items-center justify-center gap-2 relative isolate box-border max-w-full min-w-[2.75rem] appearance-none rounded-[2px] no-underline font-sans font-semibold leading-tight tracking-normal text-center cursor-pointer touch-manipulation transition-[background-color,color,border-color,transform] duration-200 active:translate-y-px focus-visible:outline-2 focus-visible:outline-surface focus-visible:outline-offset-[3px] focus-visible:ring-[5px] focus-visible:ring-ink';

export const btnPrimary = `inline-flex ${btnShared} min-h-[46px] px-[1.35em] py-[0.7em] border-0 bg-signal text-surface text-[0.96875rem] whitespace-normal break-words hover:bg-signal-dark hover:text-surface`;

export const btnPrimaryCompactBase = `${btnShared} min-h-[44px] px-[1.1em] py-[0.55em] border-0 bg-signal text-surface text-[0.9rem] whitespace-nowrap hover:bg-signal-dark hover:text-surface`;

export const btnOutline = `inline-flex ${btnShared} min-h-[46px] px-[1.35em] py-[0.7em] border-[1.5px] border-control-border bg-surface text-ink text-[0.96875rem] whitespace-normal break-words hover:bg-ink hover:text-surface hover:border-ink`;

const bandBase =
  'px-side py-band-y scroll-mt-[70px] min-w-0 break-words [&_*]:min-w-0';

export const bandSurface = `${bandBase} bg-surface`;
export const bandPaper = `${bandBase} bg-paper`;

export const sectionHeading =
  'font-sans font-semibold text-[clamp(1.25rem,1.8vw,1.75rem)] tracking-[-0.018em] leading-[1.22] text-balance text-ink m-0 break-words';

export const sectionLead =
  'text-[clamp(0.9375rem,1vw,1rem)] leading-[1.6] text-muted max-w-[56ch] m-0 break-words';

export const tabRail =
  'relative flex flex-wrap gap-x-7 gap-y-1 border-b border-rule';

export const tabBtn =
  "relative bg-transparent border-0 py-3 min-h-[44px] font-sans text-[0.96875rem] font-medium text-muted cursor-pointer transition-colors duration-150 hover:text-ink data-[active]:text-ink data-[active]:font-semibold aria-selected:text-ink aria-selected:font-semibold after:content-[''] after:absolute after:inset-x-0 after:-bottom-px after:h-[2.5px] after:bg-pttc after:opacity-0 data-[active]:after:opacity-100 aria-selected:after:opacity-100 focus-visible:outline-2 focus-visible:outline-pttc focus-visible:outline-offset-2";

export const rfqPickBtn =
  'inline-flex items-center justify-center gap-1.5 min-h-[44px] px-[0.95rem] py-2 rounded-[2px] border-[1.5px] border-control-border bg-surface text-ink font-sans text-sm font-medium cursor-pointer whitespace-normal text-center max-w-full transition-colors duration-150 hover:border-pttc hover:text-pttc data-[pressed]:bg-pttc data-[pressed]:border-pttc data-[pressed]:text-surface aria-pressed:bg-pttc aria-pressed:border-pttc aria-pressed:text-surface focus-visible:outline-2 focus-visible:outline-pttc focus-visible:outline-offset-2';

export const svcPhotoToggle =
  'inline-flex items-center justify-center min-h-[44px] px-[0.95rem] py-2 font-sans text-[0.84rem] font-medium cursor-pointer border-0 bg-surface text-steel-700 transition-colors duration-150 data-[pressed]:bg-steel-950 data-[pressed]:text-surface aria-pressed:bg-steel-950 aria-pressed:text-surface focus-visible:outline-2 focus-visible:outline-pttc focus-visible:-outline-offset-2';

export const rfqChipBtn =
  'inline-flex items-center gap-2 min-h-[44px] px-[0.85rem] py-1.5 bg-pttc-light text-pttc-dark border border-pttc-border rounded-[2px] font-sans text-[0.8125rem] font-medium cursor-pointer text-left transition-colors duration-150 hover:bg-signal-light hover:border-signal hover:text-signal-dark focus-visible:outline-2 focus-visible:outline-pttc focus-visible:outline-offset-2';

export const fieldInput =
  'w-full min-h-[46px] px-[0.85rem] py-[0.65rem] border-[1.5px] border-control-border rounded-[2px] bg-surface text-ink font-sans text-[0.96875rem] transition-[border-color,box-shadow] duration-150 placeholder:text-placeholder placeholder:opacity-100 hover:border-steel-500 focus:outline-none focus:border-pttc focus:ring-[3px] focus:ring-pttc/16 focus-visible:outline-none focus-visible:border-pttc focus-visible:ring-[3px] focus-visible:ring-pttc/16';

export const logoTileBase =
  'bg-surface border border-rule h-[86px] px-4 py-[0.85rem] items-center justify-center transition-[border-color,transform,box-shadow] duration-200 ease-editorial hover:border-control-border hover:-translate-y-0.5 hover:shadow-tile';

export const logoTileImg =
  'max-h-[52px] max-w-[138px] w-auto h-auto object-contain';

export const mediaSwap =
  'transition-[opacity,transform] duration-240 ease-editorial';
