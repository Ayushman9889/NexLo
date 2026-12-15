export function svgCardBanner(
  title: string,
  accentHex: string,
  bgHex: string,
  emoji: string
): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="450" viewBox="0 0 800 450">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${bgHex}"/>
        <stop offset="100%" stop-color="#FFFFFF"/>
      </linearGradient>
    </defs>
    <rect width="800" height="450" fill="url(#g)"/>
    <circle cx="670" cy="95" r="140" fill="${accentHex}" fill-opacity="0.12"/>
    <circle cx="130" cy="370" r="110" fill="${accentHex}" fill-opacity="0.08"/>
    <text x="50%" y="46%" dominant-baseline="middle" text-anchor="middle" font-size="112">${emoji}</text>
    <text x="50%" y="74%" dominant-baseline="middle" text-anchor="middle" font-family="system-ui, sans-serif" font-size="30" font-weight="700" fill="#0F172A">${title.replace(/&/g, "&amp;")}</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export function svgProductThumb(
  emoji: string,
  bgHex: string = "#F0FDF4"
): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="240" viewBox="0 0 320 240">
    <rect width="320" height="240" rx="20" fill="${bgHex}"/>
    <text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" font-size="88">${emoji}</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}
