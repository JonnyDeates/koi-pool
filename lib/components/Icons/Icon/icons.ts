/**
 * The koi apps' icon set: 24×24 line drawings (2px round strokes) in the current text colour, so they
 * follow the theme and dark mode. Values are the SVG's inner markup; the wrapper sets stroke / fill.
 * A few (play, pause, starFilled) are solid shapes and set their own fill.
 */
export const KOI_ICONS = {
  // Navigation
  today: `<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/><circle cx="12" cy="15" r="1.6" fill="currentColor"/>`,
  goals: `<circle cx="12" cy="12" r="8.5"/><path d="M8 12.3l2.7 2.7L16.2 9.5"/>`,
  plan: `<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M8.5 10h7M8.5 13.5h7M8.5 17h4"/>`,
  accounts: `<path d="M3.5 9.5L12 4l8.5 5.5M5 9.5h14M6.5 12v5.5M10 12v5.5M14 12v5.5M17.5 12v5.5M4 20.5h16"/>`,
  timer: `<circle cx="12" cy="13.5" r="7.5"/><path d="M12 13.5V9.5M10 2.5h4M18.5 6.5l1.5-1.5"/>`,
  settings: `<circle cx="12" cy="8.5" r="3.8"/><path d="M4.5 20.5c.8-3.8 3.9-6 7.5-6s6.7 2.2 7.5 6"/>`,
  logout: `<path d="M14 4.5H6.5a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2H14M10.5 12H20M16.5 8.5L20 12l-3.5 3.5"/>`,
  // Actions
  plus: `<path d="M12 5v14M5 12h14"/>`,
  minus: `<path d="M5 12h14"/>`,
  pencil: `<path d="M15.5 4.5l4 4L9 19H5v-4L15.5 4.5zM13.5 6.5l4 4"/>`,
  trash: `<path d="M4.5 7h15M9.5 7V4.5h5V7M6.5 7l1 13h9l1-13M10 10.5v6M14 10.5v6"/>`,
  trashAll: `<path d="M4.5 7h15M9.5 7V4.5h5V7M6.5 7l1 13h9l1-13M9.5 11l5 5M14.5 11l-5 5"/>`,
  push: `<path d="M4 12h11M11 8l4 4-4 4M19.5 5v14"/>`,
  pushAll: `<path d="M3 12h7M7 8.5l3.5 3.5L7 15.5M10.5 12h4.5M12 8.5l3.5 3.5-3.5 3.5M19.5 5v14"/>`,
  info: `<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5.5"/><circle cx="12" cy="7.8" r="1.1" fill="currentColor" stroke="none"/>`,
  search: `<circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5 5"/>`,
  eye: `<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>`,
  eyeOff: `<path d="M4 4l16 16M10 6c.6-.3 1.3-.5 2-.5 6 0 9.5 6.5 9.5 6.5a15 15 0 0 1-2.6 3.3M6.6 7.6A14.6 14.6 0 0 0 2.5 12S6 18.5 12 18.5c1.5 0 2.8-.4 4-1M10 10a3 3 0 0 0 4 4"/>`,
  check: `<path d="M5 12.5l4.5 4.5L19 7.5"/>`,
  // Goal actions (shared with Koi Goal Keeper)
  checkAll: `<path d="M2.5 12.5l4 4L15 8M10.5 15.5l1 1L20 8"/>`,
  uncheckAll: `<path d="M2.5 12.5l4 4L15 8M10.5 15.5l1 1L20 8"/><path d="M4 4l16 16"/>`,
  copy: `<rect x="8.5" y="8.5" width="11.5" height="12" rx="2"/><path d="M15.5 8.5V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8.5a2 2 0 0 0 2 2h2.5"/>`,
  archive: `<rect x="3.5" y="4.5" width="17" height="4.5" rx="1.2"/><path d="M5 9v9.5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9M10 13h4"/>`,
  dollar: `<path d="M12 3.5v17M16 7.5c-.7-1.3-2.2-2-4-2-2.3 0-4 1.2-4 3s1.6 2.6 4 3.2 4 1.4 4 3.3-1.8 3-4 3c-1.9 0-3.4-.8-4.2-2.1"/>`,
  // Shared by Koi Goal Keeper and Koi Timer
  star: `<path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z"/>`,
  starFilled: `<path fill="currentColor" d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z"/>`,
  gear: `<path d="M10.22 4.82L10.42 2.53L13.58 2.53L13.78 4.82L15.82 5.66L17.58 4.19L19.81 6.42L18.34 8.18L19.18 10.22L21.47 10.42L21.47 13.58L19.18 13.78L18.34 15.82L19.81 17.58L17.58 19.81L15.82 18.34L13.78 19.18L13.58 21.47L10.42 21.47L10.22 19.18L8.18 18.34L6.42 19.81L4.19 17.58L5.66 15.82L4.82 13.78L2.53 13.58L2.53 10.42L4.82 10.22L5.66 8.18L4.19 6.42L6.42 4.19L8.18 5.66Z"/><circle cx="12" cy="12" r="3.2"/>`,
  play: `<path fill="currentColor" stroke="none" d="M9 6.2v11.6c0 .9 1 1.5 1.8 1l9.3-5.8c.7-.5.7-1.5 0-2L10.8 5.2C10 4.7 9 5.3 9 6.2z"/>`,
  pause: `<rect fill="currentColor" stroke="none" x="6.5" y="5.5" width="4" height="13" rx="1.6"/><rect fill="currentColor" stroke="none" x="13.5" y="5.5" width="4" height="13" rx="1.6"/>`,
} as const;

export type KoiIconName = keyof typeof KOI_ICONS;

/** A standalone SVG document for an icon in a colour (for places that need an image URL). */
export const iconSvg = (name: KoiIconName, color: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2" ` +
  `stroke-linecap="round" stroke-linejoin="round" color="${color}">${KOI_ICONS[name]}</svg>`;

/** An icon as a data URL, in a colour. */
export const iconSrc = (name: KoiIconName, color: string) => `data:image/svg+xml,${encodeURIComponent(iconSvg(name, color))}`;
