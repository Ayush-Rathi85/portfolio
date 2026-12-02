// Cloudflare Pages Function: /api/og
export async function onRequestGet(context) {
  const url = new URL(context.request.url);
  const title = (url.searchParams.get('title') || 'Ayush Rathi').slice(0, 60);
  const subtitle = (url.searchParams.get('subtitle') || 'Data Scientist, ML & AI Engineer · MAHE').slice(0, 80);
  const metric = (url.searchParams.get('metric') || '53 Production AI, ML, Forecasting & SQL Systems').slice(0, 70);

  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#07090B"/>
        <stop offset="100%" stop-color="#0D1417"/>
      </linearGradient>
      <linearGradient id="accent" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#2DD4BF"/>
        <stop offset="100%" stop-color="#D4A853"/>
      </linearGradient>
    </defs>
    <rect width="1200" height="630" fill="url(#bg)"/>
    <rect x="48" y="48" width="1104" height="534" rx="24" fill="#12181C" stroke="#2DD4BF" stroke-opacity="0.28" stroke-width="2"/>
    <rect x="96" y="110" width="110" height="6" rx="3" fill="url(#accent)"/>
    <text x="96" y="195" fill="#F3F6F8" font-family="Inter, system-ui, sans-serif" font-size="64" font-weight="800">${esc(title)}</text>
    <text x="96" y="260" fill="#2DD4BF" font-family="Inter, system-ui, sans-serif" font-size="30" font-weight="600">${esc(subtitle)}</text>
    <text x="96" y="360" fill="#D4A853" font-family="monospace" font-size="26">${esc(metric)}</text>
    <text x="96" y="510" fill="#9CA3AF" font-family="monospace" font-size="22">github.com/Ayush-Rathi85  ·  linkedin.com/in/ayush-rathi04</text>
  </svg>`;

  return new Response(svg, {
    status: 200,
    headers: {
      'Content-Type': 'image/svg+xml',
      'Cache-Control': 'public, s-maxage=86400, stale-while-revalidate=604800'
    }
  });
}
