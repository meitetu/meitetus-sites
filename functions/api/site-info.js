// Cloudflare Pages Functions (compatibility_date >= 2026-08-04 で Node.js 互換APIが標準有効)
export async function onRequestGet() {
  const payload = {
    site: "めいのーど's site",
    runtime: 'Cloudflare Pages Functions (Node.js compatible)',
    udFeatures: [
      'BIZ UDPGothic font',
      'Color Universal Design palette',
      'High-Contrast mode (WCAG AAA)',
      'Adjustable font size (100% / 112.5% / 125%)',
      'Reduced motion support'
    ],
    timestamp: new Date().toISOString()
  };

  return new Response(JSON.stringify(payload, null, 2), {
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store'
    }
  });
}
