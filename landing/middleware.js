// Desliga o site automaticamente após o prazo (48h desde a publicação).
const EXPIRES_AT = Date.parse("2026-11-30T00:47:21Z");
export const config = { matcher: "/(.*)" };
export default function middleware() {
  if (Date.now() < EXPIRES_AT) {
    return new Response(null, { headers: { "x-middleware-next": "1" } });
  }
  return new Response(
    '<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Site desativado</title><body style="margin:0;min-height:100vh;display:grid;place-items:center;background:#120c07;color:#f0e2d4;font-family:system-ui,sans-serif;text-align:center;padding:24px"><div><h1 style="font-weight:600">Site desativado</h1><p>O período de exibição deste site terminou.</p></div></body></html>',
    { status: 410, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" } }
  );
}
