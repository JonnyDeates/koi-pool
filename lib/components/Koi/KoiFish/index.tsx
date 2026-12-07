import { useId } from "react";

export type KoiFishProps = {
  /** [body, pattern, spots?]: a koi variety's colours, e.g. ["#f7f4ef", "#c8102e"] for Kohaku */
  colors: string[],
  /** rendered width in px (the height follows the 64×28 shape) */
  width?: number,
  /** accessible name; without one the fish is decorative */
  title?: string,
  className?: string
};

const BODY = "M61 14 C61 10.4 58.2 8 52.5 7.3 C43 6.2 30 9.2 18.5 13.6 C17.6 14 17.6 16.7 18.5 17.1 " +
  "C30 20.6 43 22.2 52.5 21 C58.2 20.2 61 17.7 61 14 Z";

const FINS = [
  // Tail: a soft forked fan, bending slightly as the fish swims
  "M19.5 14.2 C15 11.4 10 7 3.6 6 C3 6 2.8 6.4 3.2 6.9 C5.4 9.6 6.8 12.6 7.8 15.6 C6.6 18.6 5 21.4 2.8 24 " +
  "C2.4 24.5 2.7 24.9 3.3 24.8 C9.6 23.6 15 19.8 19.5 16.6 Z",
  // Pectoral fins: the big paddles behind the head
  "M50 8 C48.6 4.6 45.6 1.6 41.6 1 C40.6 0.9 40.3 1.4 40.8 2.1 C42.4 4.4 43.8 6.6 45.2 8.4 Z",
  "M50 20 C48.6 23.4 45.6 26.4 41.6 27 C40.6 27.1 40.3 26.6 40.8 25.9 C42.4 23.6 43.8 21.4 45.2 19.6 Z",
  // Pelvic fins
  "M31 10.8 C29.6 8.8 27.6 7.6 25.4 7.4 C26.2 8.6 27 10 27.8 11.6 Z",
  "M31 18.6 C29.6 20.6 27.6 21.8 25.4 22 C26.2 20.8 27 19.4 27.8 17.9 Z"
];

const RAYS = "M17.5 14.7 C12.5 12.2 8.5 9.3 4.4 7.3M17.5 15.5 C12.5 15.5 9.5 15.5 8.4 15.6M17.5 16.2 C12.5 18.6 8.5 21.2 4.2 23.4" +
  "M47.8 7.6 C46.4 5.2 44.6 3.2 42.4 2M47.8 20.4 C46.4 22.8 44.6 24.8 42.4 26";

/** Long pair behind the lips, short pair at the snout tip; mirrored top and bottom. */
const BARBELS = [
  "M58.6 11.2 C60.4 10.6 61.2 9.4 60.9 7.4 C60.6 9.0 59.8 10.0 58.4 10.4 Z",
  "M58.6 16.8 C60.4 17.4 61.2 18.6 60.9 20.6 C60.6 19.0 59.8 18.0 58.4 17.6 Z",
  "M60.2 12.6 C61.3 12.4 62.0 11.8 62.2 10.8 C61.7 11.5 61.0 11.9 60.1 12.0 Z",
  "M60.2 15.4 C61.3 15.6 62.0 16.2 62.2 17.2 C61.7 16.5 61.0 16.1 60.1 16.0 Z"
];

const PATCHES = [
  "M56 10.2 C53.2 10.2 51.6 12.2 52 14.4 C52.4 16.6 54.6 17.8 56.8 17.2 C58.8 16.6 59.6 14.6 59.1 12.7 C58.6 11 57.4 10.2 56 10.2 Z",
  "M47 6 C43 7.6 40.6 10.2 41.4 13.4 C42 16 39.8 18.4 36.4 19.6 C33.6 20.6 34 23 36 23 C42 23 47.4 20.6 48.4 16.6 " +
  "C49.2 13.4 47.6 11.6 48.6 9 C49.4 7 48.8 5.6 47 6 Z",
  "M32 7.6 C28 9 25.6 11 26.4 13.6 C27 15.6 29.6 16 31.6 15 C33.8 13.8 34.2 11.4 34 9.4 C33.9 8 33.2 7.3 32 7.6 Z",
  "M22.6 14.6 C21 15.6 20.6 17.6 22.4 18.4 C24.2 19.2 25.4 18 25.2 16.6 C25 15.2 23.8 14 22.6 14.6 Z"
];

const SPOTS = [
  "M44.6 9.4 C43.4 9.8 43 11 43.8 11.8 C44.8 12.6 46.4 12 46.4 10.8 C46.4 9.8 45.6 9.1 44.6 9.4 Z",
  "M36.2 15.2 C34.8 15.6 34.6 17 35.6 17.6 C36.8 18.3 38.4 17.4 38 16.2 C37.8 15.4 37 15 36.2 15.2 Z",
  "M28.6 17.6 C27.8 17.8 27.6 18.8 28.4 19.1 C29.2 19.4 30 18.8 29.8 18.1 C29.7 17.7 29.2 17.5 28.6 17.6 Z",
  "M53.6 19 C52.8 19.2 52.6 20 53.2 20.4 C53.9 20.8 54.8 20.3 54.6 19.6 C54.5 19.2 54.1 18.9 53.6 19 Z"
];

/**
 * A tiny top-down koi, swimming right, painted in a variety's colours: the body in the first
 * colour, organic patches in the second, small spots in the third (Sanke's black, Showa's white…).
 * Fins fade from the pattern colour into translucent body colour; a soft gradient rounds the body.
 */
export function KoiFish({ colors, width = 64, title, className = "" }: KoiFishProps) {
  const id = useId();
  const clip = `${id}clip`, shade = `${id}shade`, fin = `${id}fin`;
  const [body, pattern = body, spots] = colors;
  const outline = "rgba(0, 0, 0, 0.42)";

  return <svg className={`KoiFish ${className}`} viewBox="0 0 64 28" width={width} height={(width * 28) / 64}
              role={title ? "img" : undefined} aria-hidden={title ? undefined : true} aria-label={title}>
    <defs>
      <clipPath id={clip}><path d={BODY} /></clipPath>
      <linearGradient id={shade} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#000" stopOpacity="0.22" />
        <stop offset="0.3" stopColor="#000" stopOpacity="0" />
        <stop offset="0.5" stopColor="#fff" stopOpacity="0.22" />
        <stop offset="0.7" stopColor="#000" stopOpacity="0" />
        <stop offset="1" stopColor="#000" stopOpacity="0.22" />
      </linearGradient>
      <linearGradient id={fin} x1="1" y1="0" x2="0" y2="0">
        <stop offset="0" stopColor={pattern} stopOpacity="0.95" />
        <stop offset="1" stopColor={body} stopOpacity="0.55" />
      </linearGradient>
    </defs>

    <g stroke={outline} strokeWidth="0.5" strokeLinejoin="round" fill={`url(#${fin})`}>
      {FINS.map(d => <path key={d} d={d} />)}
    </g>
    <path d={RAYS} stroke={pattern} strokeOpacity="0.45" strokeWidth="0.35" fill="none" strokeLinecap="round" />

    {/* Barbels: two fleshy pairs at the corners of the mouth, tapering and sweeping out and back.
        Drawn under the body so they grow from beneath the snout. */}
    <g fill={body} stroke={outline} strokeWidth="0.3" strokeLinejoin="round">
      {BARBELS.map(d => <path key={d} d={d} />)}
    </g>
    <path d={BODY} fill={body} />
    <g clipPath={`url(#${clip})`}>
      <g fill={pattern}>{PATCHES.map(d => <path key={d} d={d} />)}</g>
      {spots && <g fill={spots}>{SPOTS.map(d => <path key={d} d={d} />)}</g>}
      <rect x="0" y="5" width="64" height="18" fill={`url(#${shade})`} />
      {/* Dorsal fin, seen edge-on from above */}
      <path d="M29 14.6 C35 13.6 41 13.4 47 13.8 C41 14.5 35 14.8 29 14.6 Z" fill="#000" fillOpacity="0.2" />
    </g>
    <path d={BODY} fill="none" stroke={outline} strokeWidth="0.6" />

    {/* Eyes with a glint */}
    <g fill="#111"><circle cx="57" cy="9.9" r="0.95" /><circle cx="57" cy="18.1" r="0.95" /></g>
    <g fill="#fff" fillOpacity="0.8"><circle cx="57.3" cy="9.6" r="0.3" /><circle cx="57.3" cy="17.8" r="0.3" /></g>
  </svg>;
}

