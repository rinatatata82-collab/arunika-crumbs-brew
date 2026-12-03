// Menambah tag SEO ke semua halaman + membuat robots.txt dan sitemap.xml
// Jalankan dari folder yang berisi index.html:  node tambah-seo.js
const fs = require("fs");

// ====== UBAH BAGIAN INI JIKA PERLU ======
const BASE = "https://arunika-crumbs-brew.vercel.app";   // tanpa garis miring di akhir
const OG_IMAGE = "/images/hero-1.jpg";                   // gambar untuk preview saat link dibagikan
const PHONE = "+6285175474311";
// ========================================

const pages = {
  "index.html":          { path: "/", desc: "Arunika Crumbs & Brew, kafe, restoran kasual, dan bakery di Ruko Promenade MERR, Rungkut, Surabaya. Buka setiap hari 08.00–22.00 WIB." },
  "menu.html":           { path: "/menu.html", desc: "Lihat menu kopi, minuman, bakery, dan makanan Arunika Crumbs & Brew di Surabaya. Pilih favoritmu lalu pesan dine-in atau takeaway." },
  "menu-bakery.html":    { path: "/menu-bakery.html", desc: "Menu bakery dan pastry Arunika Crumbs & Brew: roti dan kue segar yang dipanggang setiap pagi di Rungkut, Surabaya." },
  "menu-camilan.html":   { path: "/menu-camilan.html", desc: "Pilihan camilan Arunika Crumbs & Brew, teman santai untuk kopi dan teh Anda di Rungkut, Surabaya." },
  "menu-main-course.html": { path: "/menu-main-course.html", desc: "Menu makanan utama Arunika Crumbs & Brew, hidangan hangat untuk makan siang dan malam di MERR Rungkut, Surabaya." },
  "menu-non-coffee.html": { path: "/menu-non-coffee.html", desc: "Menu minuman non-kopi Arunika Crumbs & Brew: teh, cokelat, dan minuman segar pilihan di Rungkut, Surabaya." },
  "menu-paket-hemat.html": { path: "/menu-paket-hemat.html", desc: "Paket hemat Arunika Crumbs & Brew: kombinasi makanan dan minuman dengan harga lebih bersahabat di Rungkut, Surabaya." },
  "layanan.html":        { path: "/layanan.html", desc: "Layanan dan fasilitas Arunika Crumbs & Brew: dine-in, takeaway, pre-order katering, area parkir luas, Wi-Fi, dan musholla." },
  "reservasi.html":      { path: "/reservasi.html", desc: "Reservasi meja dan ruang di Arunika Crumbs & Brew, Rungkut, Surabaya. Cocok untuk pertemuan, ngobrol santai, dan acara kecil." },
  "lokasi-kontak.html":  { path: "/lokasi-kontak.html", desc: "Lokasi dan kontak Arunika Crumbs & Brew di Ruko Promenade, Jl. Dr. Ir. H. Soekarno (MERR), Rungkut, Surabaya. Buka 08.00–22.00 WIB." },
  "faq.html":            { path: "/faq.html", desc: "Pertanyaan yang sering diajukan seputar menu, reservasi, pembayaran, dan layanan Arunika Crumbs & Brew di Surabaya." },
  "privasi.html":        { path: "/privasi.html", desc: "Kebijakan privasi Arunika Crumbs & Brew." },
  "syarat.html":         { path: "/syarat.html", desc: "Syarat layanan Arunika Crumbs & Brew." },
};
const noindex = ["keranjang.html", "pembayaran.html"];   // halaman transaksi, jangan masuk Google

const esc = s => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;");

const jsonld = `<script type="application/ld+json">
${JSON.stringify({
  "@context": "https://schema.org",
  "@type": "CafeOrCoffeeShop",
  "name": "Arunika Crumbs & Brew",
  "url": BASE + "/",
  "image": BASE + OG_IMAGE,
  "telephone": PHONE,
  "servesCuisine": ["Kopi", "Bakery", "Makanan kasual"],
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Ruko Promenade, Jl. Dr. Ir. H. Soekarno (MERR), Kedung Baruk",
    "addressLocality": "Surabaya", "addressRegion": "Jawa Timur",
    "postalCode": "60298", "addressCountry": "ID"
  },
  "openingHoursSpecification": {
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
    "opens": "08:00", "closes": "22:00"
  }
}, null, 2)}
</script>`;

function fixViewport(html) {
  return html.replace(/<meta[^>]*name="viewport"[^>]*>|<meta[^>]*content="[^"]*"[^>]*name="viewport"[^>]*>/i,
    '<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover"/>');
}

for (const [file, info] of Object.entries(pages)) {
  if (!fs.existsSync(file)) { console.log("dilewati (tidak ada):", file); continue; }
  let html = fs.readFileSync(file, "utf8");
  if (/name="description"/i.test(html)) { console.log("sudah ada deskripsi, dilewati:", file); continue; }
  const title = (html.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [, "Arunika Crumbs & Brew"])[1].trim().replace(/&amp;/g, "&");
  const url = BASE + info.path;
  let tags = `\n<meta name="description" content="${esc(info.desc)}"/>\n<link rel="canonical" href="${url}"/>\n` +
    `<meta property="og:type" content="website"/>\n<meta property="og:site_name" content="Arunika Crumbs &amp; Brew"/>\n` +
    `<meta property="og:title" content="${esc(title)}"/>\n<meta property="og:description" content="${esc(info.desc)}"/>\n` +
    `<meta property="og:url" content="${url}"/>\n<meta property="og:image" content="${BASE + OG_IMAGE}"/>\n` +
    `<meta name="twitter:card" content="summary_large_image"/>`;
  if (file === "index.html") tags += "\n" + jsonld;
  html = html.replace(/<\/title>/i, "</title>" + tags);
  html = fixViewport(html);
  fs.writeFileSync(file, html, "utf8");
  console.log("diubah:", file);
}

for (const file of noindex) {
  if (!fs.existsSync(file)) continue;
  let html = fs.readFileSync(file, "utf8");
  if (!/name="robots"/i.test(html)) html = html.replace(/<\/title>/i, '</title>\n<meta name="robots" content="noindex, nofollow"/>');
  html = fixViewport(html);
  fs.writeFileSync(file, html, "utf8");
  console.log("noindex:", file);
}

// Perbaiki judul keranjang yang salah
if (fs.existsSync("keranjang.html")) {
  let h = fs.readFileSync("keranjang.html", "utf8");
  h = h.replace(/<title>[\s\S]*?<\/title>/i, "<title>Keranjang Pesanan - Arunika Crumbs &amp; Brew</title>");
  fs.writeFileSync("keranjang.html", h, "utf8");
}

const urls = Object.entries(pages).filter(([f]) => !["privasi.html", "syarat.html"].includes(f) && fs.existsSync(f)).map(([, i]) => i.path);
fs.writeFileSync("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  urls.map(p => `  <url><loc>${BASE}${p}</loc></url>`).join("\n") + `\n</urlset>\n`, "utf8");
fs.writeFileSync("robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${BASE}/sitemap.xml\n`, "utf8");
console.log("\nDibuat: sitemap.xml dan robots.txt\nSelesai.");