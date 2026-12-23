#!/usr/bin/env node
const j=require("http"),f=require("fs"),h=require("path"),_=require("os"),{getStremioManifest:P,getAddonStreams:A,getAddonSubtitles:E}=require("./addon"),l=parseInt(process.env.PORT||"3000",10),H="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/137.0.0.0 Safari/537.36",b="https://z4.idlixku.com";function v(){const e=_.networkInterfaces();for(const t of Object.keys(e))for(const n of e[t])if(n.family==="IPv4"&&!n.internal)return n.address;return"localhost"}function y(e,t,n){e.writeHead(t,{"Content-Type":"application/json; charset=utf-8"}),e.end(JSON.stringify(n,null,2))}function m(e){const t=e.headers["x-forwarded-proto"]||"http",n=String(t).split(",")[0].trim()||"http",r=e.headers["x-forwarded-host"]||e.headers.host||`${v()}:${l}`,a=String(r).split(",")[0].trim();return`${n}://${a}`}function x(e){if(!e||typeof e!="string")return!1;try{const t=new URL(e);if(t.protocol!=="https:")return!1;const n=t.hostname.toLowerCase();return n==="e2e.majorplay.net"||n.endsWith(".majorplay.net")}catch{return!1}}function N(e){if(!e||typeof e!="string")return b;try{const t=new URL(e),n=t.hostname.toLowerCase();if(t.protocol==="https:"&&(n==="idlixku.com"||n.endsWith(".idlixku.com")))return t.origin}catch{}return b}function R(e,t){if(!t)return e;const n=String(t).replace(/^\?/,"").trim();if(!n)return e;try{const r=new URL(e);return r.searchParams.has("t")?e:`${e}${r.search?"&":"?"}${n}`}catch{return String(e).includes("t=")?e:`${e}${String(e).includes("?")?"&":"?"}${n}`}}function S(e,t,n,r){return`${e}/hls-rewrite/media.m3u8?u=${encodeURIComponent(t)}&q=${encodeURIComponent(n||"")}&ref=${encodeURIComponent(r||b)}`}function T(e,t,n,r,a){const o=!/^#EXTINF:/im.test(e)&&/^#EXT-X-STREAM-INF:|^#EXT-X-MEDIA:/im.test(e),s=String(e||"").split(/\r?\n/),i=[];for(const c of s){const d=c.trim();if(!d){i.push(c);continue}if(d.startsWith("#")){if(o&&/^#EXT-X-MEDIA:/i.test(d)){i.push(c.replace(/URI="([^"]+)"/i,(g,u)=>{const w=new URL(u,t).href;return`URI="${S(r,w,n,a)}"`}));continue}if(!o&&(/^#EXT-X-MAP:/i.test(d)||/^#EXT-X-KEY:/i.test(d))){i.push(c.replace(/URI="([^"]+)"/i,(g,u)=>{const w=new URL(u,t).href;return`URI="${R(w,n)}"`}));continue}i.push(c);continue}const p=new URL(d,t).href;o?i.push(S(r,p,n,a)):i.push(R(p,n))}return i.join(`
`)}function C(e){const t=m(e),r=(JSON.parse(f.readFileSync(h.join(__dirname,"manifest.json"),"utf8")).scrapers||[]).map(a=>`<tr><td><strong>${a.name}</strong><br><small>${a.id}</small></td><td>${(a.supportedTypes||[]).join(", ")}</td><td>${(a.formats||[]).join(", ")}</td><td>${a.description}</td></tr>`).join("");return`<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<title>Nuvio SubIndo \u2014 Webstream Addon & Plugin Repo</title>
<style>
  body { font-family: system-ui, -apple-system, sans-serif; background: #0f172a; color: #e2e8f0; max-width: 860px; margin: 40px auto; padding: 0 20px; line-height: 1.5; }
  h1 { color: #38bdf8; margin-bottom: 6px; }
  .card { background: #1e293b; border: 1px solid #334155; border-radius: 10px; padding: 18px 20px; margin: 16px 0; }
  code { display: block; background: #020617; color: #34d399; padding: 10px 12px; border-radius: 6px; margin-top: 8px; word-break: break-all; }
  table { width: 100%; border-collapse: collapse; margin-top: 10px; }
  th, td { text-align: left; padding: 10px 8px; border-bottom: 1px solid #334155; vertical-align: top; font-size: 14px; }
  th { color: #94a3b8; }
  small { color: #94a3b8; }
</style>
</head>
<body>
  <h1>Nuvio SubIndo</h1>
  <p>Provider webstream Indonesia dengan dukungan Subtitle Indonesia untuk aplikasi Nuvio &amp; Stremio.</p>

  <div class="card">
    <strong>1. Mode Nuvio Plugin Repository</strong> (Nuvio &rarr; Settings &rarr; Plugins):
    <code>${t}/manifest.json</code>
  </div>

  <div class="card">
    <strong>2. Mode Stremio / Nuvio HTTP Addon</strong> (Nuvio &rarr; Settings &rarr; Addons):
    <code>${t}/stremio/manifest.json</code>
  </div>

  <div class="card">
    <strong>Daftar Provider Aktif</strong>
    <table>
      <thead><tr><th>Provider</th><th>Tipe</th><th>Format</th><th>Deskripsi</th></tr></thead>
      <tbody>${r}</tbody>
    </table>
  </div>
</body>
</html>`}function k(e,t){const r=(e.replace(/^\/(stremio|addon)/,"")||"/").split("/").filter(Boolean);let a=null;t.providers&&(a=String(t.providers).split(",").map(s=>s.trim()).filter(Boolean));const o=[];for(const s of r)s.startsWith("providers=")?a=s.slice(10).split(",").map(i=>i.trim()).filter(Boolean):o.push(s);return{segments:o,selectedProviders:a}}async function $(e,t){if(t.setHeader("Access-Control-Allow-Origin","*"),t.setHeader("Access-Control-Allow-Methods","GET, OPTIONS"),t.setHeader("Access-Control-Allow-Headers","Content-Type"),e.method==="OPTIONS"){t.writeHead(200),t.end();return}const n=new URL(e.url,"http://localhost"),r=n.pathname,a=Object.fromEntries(n.searchParams.entries());if(r==="/"||r==="/configure"||r==="/stremio/configure"){t.writeHead(200,{"Content-Type":"text/html; charset=utf-8"}),t.end(C(e));return}if(r==="/hls-rewrite"||r==="/hls-rewrite/master.m3u8"||r==="/hls-rewrite/media.m3u8"){const o=n.searchParams.get("u")||"";if(!x(o)){t.writeHead(403,{"Content-Type":"text/plain; charset=utf-8"}),t.end("Forbidden: invalid playlist host");return}const s=N(n.searchParams.get("ref"));let i=n.searchParams.get("q")||"";if(!i)try{i=new URL(o).search.replace(/^\?/,"")}catch{}const c=R(o,i),d=await fetch(c,{headers:{"User-Agent":H,Origin:s,Referer:`${s}/`}});if(!d.ok){t.writeHead(d.status,{"Content-Type":"text/plain; charset=utf-8"}),t.end(`Upstream error (${d.status})`);return}const p=await d.text(),g=T(p,c,i,m(e),s);t.writeHead(200,{"Content-Type":"application/vnd.apple.mpegurl; charset=utf-8","Cache-Control":"no-store"}),t.end(g);return}if(r==="/manifest.json"){const o=f.readFileSync(h.join(__dirname,"manifest.json"),"utf8");t.writeHead(200,{"Content-Type":"application/json; charset=utf-8"}),t.end(o);return}if(r.startsWith("/providers/")){const o=h.basename(r),s=h.join(__dirname,"providers",o);if(!s.endsWith(".js")||!f.existsSync(s)){t.writeHead(404),t.end("Provider not found");return}let i=f.readFileSync(s,"utf8");(o==="idlix.js"||o==="indosub.js")&&(i=`globalThis.__NUVIO_HLS_REWRITER_ORIGIN__ = ${JSON.stringify(m(e))};
`+i),t.writeHead(200,{"Content-Type":"application/javascript; charset=utf-8"}),t.end(i);return}if(r.startsWith("/stremio")||r.startsWith("/addon")){const{segments:o,selectedProviders:s}=k(r,a);if(o.length===1&&o[0]==="manifest.json"){y(t,200,P(s));return}if(o.length===3&&o[0]==="stream"&&o[2].endsWith(".json")){const i=o[1],c=o[2];globalThis.__NUVIO_HLS_REWRITER_ORIGIN__=m(e);const d=await A(i,c,s);y(t,200,d);return}if(o.length===3&&o[0]==="subtitles"&&o[2].endsWith(".json")){const i=o[1],c=o[2],d=await E(i,c,s);y(t,200,d);return}}t.writeHead(404),t.end("Not Found")}const I=j.createServer((e,t)=>{$(e,t).catch(n=>{console.error("[Server] Error:",n),t.headersSent||(t.writeHead(500),t.end("Internal Server Error"))})});require.main===module&&I.listen(l,"0.0.0.0",()=>{const e=v();console.log(`
Nuvio SubIndo Server running on port ${l}`),console.log(`  Plugin Repo URL : http://${e}:${l}/manifest.json`),console.log(`  Stremio Addon   : http://${e}:${l}/stremio/manifest.json`),console.log(`  Web Dashboard   : http://${e}:${l}/
`)}),module.exports=I,module.exports.handleRequest=$,module.exports.rewriteHlsPlaylist=T,module.exports.isAllowedMajorplayUrl=x;
