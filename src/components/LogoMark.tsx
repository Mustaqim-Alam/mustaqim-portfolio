// The <Ma/> logo. Brackets use the accent colour, letters use the text colour,
// so it follows light and dark mode. Standalone files are in /public/brand.
// The logo-* classes let the opening animation (globals.css) move each part.
export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 199.8 77.2" className={className} aria-hidden="true">
      <path className="logo-lb fill-accent" d="M40.56 59.31 6 46.45V29.3L40.56 16.43V27.18L12.85 37.23V38.51L40.56 48.56Z" />
      <path className="logo-m fill-current" d="M43.76 60.27V9.07H59.31L62.58 33.84H63.86L67.12 9.07H82.16V60.27H71.98V41.26L72.82 19.95H71.54L68.34 44.27H57.58L54.38 19.95H53.1L53.94 41.26V60.27Z" />
      <path className="logo-a fill-current" d="M110.45 35.12V43.31L101.74 44.66Q100.02 44.91 98.93 45.9Q97.84 46.9 97.84 48.43Q97.84 50.1 98.9 51.02Q99.95 51.95 102.06 51.95Q104.3 51.95 106.03 51.06Q107.76 50.16 108.78 48.66Q109.81 47.15 109.81 45.3V35.31Q109.81 32.18 108.27 30.64Q106.74 29.1 103.47 29.1Q101.3 29.1 99.66 29.81Q98.03 30.51 97.01 31.86Q95.98 33.2 95.66 35.12H84.59Q85.04 30.19 87.47 26.64Q89.9 23.09 94 21.2Q98.1 19.31 103.47 19.31Q112.05 19.31 116.53 23.18Q121.01 27.06 121.01 34.42V60.27H109.81V56.24H107.25Q106.22 58.67 104.14 59.95Q102.06 61.23 98.67 61.23Q95.02 61.23 92.24 59.76Q89.46 58.29 87.89 55.66Q86.32 53.04 86.32 49.65Q86.32 44.34 89.62 41.07Q92.91 37.81 99.06 36.85Z" />
      <path className="logo-slash fill-accent" d="M156.66 6 134.51 71.15H123.5L145.65 6Z" />
      <path className="logo-rb fill-accent" d="M159.28 59.31V48.56L186.99 38.51V37.23L159.28 27.18V16.43L193.84 29.3V46.45Z" />
    </svg>
  );
}
