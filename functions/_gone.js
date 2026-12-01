// Spam URLs left over from the old (hacked) hosting.
// 410 Gone tells search engines these pages are permanently removed.
export function gone() {
  const html = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex">
<title>Page removed | Suya Exclusive</title></head>
<body style="font-family:system-ui,sans-serif;text-align:center;padding:4rem 1rem;background:#fbf6ee;color:#1d1410">
<h1>This page no longer exists</h1>
<p><a href="https://www.suyaexclusive.com/" style="color:#d9531e">Go to Suya Exclusive</a></p>
</body></html>`;
  return new Response(html, {
    status: 410,
    headers: { "content-type": "text/html; charset=utf-8", "x-robots-tag": "noindex", "cache-control": "public, max-age=86400" },
  });
}
