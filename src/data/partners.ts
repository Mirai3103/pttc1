export type PartnerGroup = 'client' | 'partner';

export interface PartnerLogo {
  title: string;
  alt: string;
  src: string;
  group: PartnerGroup;
}

export const PARTNERS: PartnerLogo[] = [
  // Verified Clients (14)
  { title: 'Binh Son Refining and Petrochemical JSC (BSR)', alt: 'PetroVietnam BSR — Binh Son Refinery', src: '/assets/logos/bsr.png', group: 'client' },
  { title: 'Nghi Son Refinery and Petrochemical LLC (NSRP)', alt: 'Nghi Son Refinery and Petrochemical LLC (NSRP)', src: '/assets/logos/nsrp.png', group: 'client' },
  { title: 'PetroVietnam Technical Services Corporation (PTSC)', alt: 'PetroVietnam PTSC', src: '/assets/logos/ptsc.png', group: 'client' },
  { title: 'PetroVietnam Fertilizer and Chemicals Corporation (PVFCCo)', alt: 'PetroVietnam PVFCCo', src: '/assets/logos/pvfcco.png', group: 'client' },
  { title: 'Vietsovpetro Joint Venture', alt: 'Vietsovpetro', src: '/assets/logos/vietsovpetro.png', group: 'client' },
  { title: 'Hoa Phat Group', alt: 'Hoa Phat', src: '/assets/logos/hoaphat.png', group: 'client' },
  { title: 'Bekaert Vietnam', alt: 'Bekaert', src: '/assets/logos/bekaert.png', group: 'client' },
  { title: 'Hyosung', alt: 'Hyosung', src: '/assets/logos/hyosung.png', group: 'client' },
  { title: 'HOYA Lens', alt: 'HOYA', src: '/assets/logos/hoya.png', group: 'client' },
  { title: 'SCG', alt: 'SCG', src: '/assets/logos/scg.png', group: 'client' },
  { title: 'Quang Ngai Sugar JSC (QNS)', alt: 'Quang Ngai Sugar JSC QNS', src: '/assets/logos/qns.png', group: 'client' },
  { title: 'VSIP Quang Ngai', alt: 'VSIP', src: '/assets/logos/vsip.png', group: 'client' },
  { title: 'Vinasoy', alt: 'Vinasoy', src: '/assets/logos/vinasoy.png', group: 'client' },
  { title: 'Saigon Beer — Quang Ngai JSC', alt: 'Saigon Beer Quang Ngai', src: '/assets/logos/biasaigon.png', group: 'client' },

  // Verified Global Chemical & Technical Principals (15)
  { title: 'BASF', alt: 'BASF', src: '/assets/logos/basf.png', group: 'partner' },
  { title: 'Brenntag', alt: 'Brenntag', src: '/assets/logos/brenntag.png', group: 'partner' },
  { title: 'Chimec', alt: 'Chimec', src: '/assets/logos/chimec.png', group: 'partner' },
  { title: 'Calgon Carbon — A Kuraray Company', alt: 'Calgon Carbon', src: '/assets/logos/calgoncarbon.png', group: 'partner' },
  { title: 'MANN+HUMMEL', alt: 'MANN+HUMMEL', src: '/assets/logos/mannhummel.png', group: 'partner' },
  { title: 'INEOS', alt: 'INEOS', src: '/assets/logos/ineos.png', group: 'partner' },
  { title: 'INOVYN', alt: 'INOVYN', src: '/assets/logos/inovyn.png', group: 'partner' },
  { title: 'Arkema', alt: 'Arkema', src: '/assets/logos/arkema.png', group: 'partner' },
  { title: 'Dow Chemical', alt: 'Dow', src: '/assets/logos/dow.png', group: 'partner' },
  { title: 'Fine Organics', alt: 'Fine Organics', src: '/assets/logos/fineorganics.png', group: 'partner' },
  { title: 'Sinopec', alt: 'Sinopec', src: '/assets/logos/sinopec.png', group: 'partner' },
  { title: 'Kukdong Oil & Chem', alt: 'Kukdong Oil & Chem', src: '/assets/logos/kukdong.png', group: 'partner' },
  { title: 'Vivablast', alt: 'Vivablast', src: '/assets/logos/vivablast.png', group: 'partner' },
  { title: 'Sentro Technologies', alt: 'Sentro Technologies', src: '/assets/logos/sentro.png', group: 'partner' },
  { title: 'CLS Industrial Purification', alt: 'CLS Industrial Purification', src: '/assets/logos/cls.png', group: 'partner' },
];
