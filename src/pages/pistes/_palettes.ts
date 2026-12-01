export interface Palette {
  slug: string;
  name: string;
  /** Fond du bandeau d'en-tête. */
  band: string;
  bandText: string;
  bandMuted: string;
  /** Couleur vive sur fond sombre (titre, mot clé, bouton). */
  hl: string;
  hlHover: string;
  /** Accent sur fond clair (barre de carte, liens). */
  accent: string;
  /** Accent foncé pour le texte sur fond clair. */
  accentStrong: string;
  /** Fond du badge « Publié ». */
  liveBg: string;
  /** Titres sur fond clair. */
  ink: string;
}

export const palettes: Palette[] = [
  {
    slug: 'foret',
    name: 'Forêt + menthe',
    band: '#0b2a20',
    bandText: '#e9f5ef',
    bandMuted: '#a9c7b9',
    hl: '#5ff0b0',
    hlHover: '#8af5c6',
    accent: '#0a8f63',
    accentStrong: '#067050',
    liveBg: '#dcf5ea',
    ink: '#0e1512',
  },
  {
    slug: 'nuit',
    name: 'Bleu nuit + cyan',
    band: '#0a1a33',
    bandText: '#e6eefb',
    bandMuted: '#9fb3d1',
    hl: '#5cd3ff',
    hlHover: '#8fe0ff',
    accent: '#1769d1',
    accentStrong: '#0f52a8',
    liveBg: '#dfeafb',
    ink: '#0c1424',
  },
  {
    slug: 'indigo',
    name: 'Indigo + ambre',
    band: '#1b1747',
    bandText: '#ecebfa',
    bandMuted: '#b1accf',
    hl: '#ffbe4d',
    hlHover: '#ffd17f',
    accent: '#5444d6',
    accentStrong: '#3f31b8',
    liveBg: '#e8e5fb',
    ink: '#15123a',
  },
  {
    slug: 'graphite',
    name: 'Graphite + orange',
    band: '#17191e',
    bandText: '#eeeff1',
    bandMuted: '#a9adb6',
    hl: '#ff8a3d',
    hlHover: '#ffa66b',
    accent: '#d9530f',
    accentStrong: '#b2420a',
    liveBg: '#fde8da',
    ink: '#141518',
  },
  {
    slug: 'graphite-cyan',
    name: 'Graphite + cyan',
    band: '#17191e',
    bandText: '#eeeff1',
    bandMuted: '#a9adb6',
    hl: '#5cd3ff',
    hlHover: '#8fe0ff',
    accent: '#1769d1',
    accentStrong: '#0f52a8',
    liveBg: '#dfeafb',
    ink: '#141518',
  },
  {
    slug: 'petrole',
    name: 'Pétrole + corail',
    band: '#0c2b33',
    bandText: '#e6f3f5',
    bandMuted: '#9cc0c7',
    hl: '#ff8266',
    hlHover: '#ffa08a',
    accent: '#0f7d8c',
    accentStrong: '#0a5f6b',
    liveBg: '#dcf0f2',
    ink: '#0b1f24',
  },
];
