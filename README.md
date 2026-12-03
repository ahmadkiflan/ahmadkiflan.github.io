# Portfolio Ahmad Kiflan Wafi

React + Tailwind CSS (neo-brutalism), dibangun dengan Vite. Isi situs dibaca dari `public/content.json` dan bisa diedit lewat halaman `/admin.html`.

## Struktur

```
index.html              halaman situs
admin.html              halaman admin
public/content.json     SEMUA isi situs (teks, skill, project)
src/
  App.jsx               susunan halaman
  index.css             warna, font, bayangan (token Tailwind)
  components/           Navbar, Hero, Marquee, About, Skills, Projects, Contact, Footer, ui
  hooks/                useContent (muat JSON), useTheme (terang/gelap)
  lib/colors.js         pemetaan nama warna ke kelas Tailwind
  admin/                panel admin (github.js = semua komunikasi dengan GitHub)
.github/workflows/deploy.yml   build dan deploy otomatis ke GitHub Pages
```

## Menjalankan di komputer

```bash
npm install
npm run dev      # buka http://localhost:5173
npm run build    # hasil di folder dist
```

## Deploy ke GitHub Pages

1. Buat repo di GitHub (nama `USERNAME.github.io` untuk alamat `https://USERNAME.github.io`).
2. Upload seluruh isi folder ini ke branch `main`.
3. Di repo: Settings → Pages → Build and deployment → Source: **GitHub Actions**.
4. Setiap push ke `main` akan membangun dan menerbitkan ulang situs (sekitar 1–2 menit).

## Mengubah isi lewat admin

Buka `https://USERNAME.github.io/admin.html`, isi owner, nama repo, branch, dan token GitHub
(fine-grained, hanya repo ini, izin **Contents: Read and write**). Klik Simpan: admin menulis
ulang `public/content.json` di repo, lalu GitHub Actions menerbitkan ulang situs.

## Mengubah tampilan

- Warna dan bayangan: `src/index.css` (blok `:root` dan `@theme`).
- Tombol, kartu, chip: `src/components/ui.jsx`.
- Tambah warna baru: tambahkan variabel di `index.css`, lalu daftarkan di `src/lib/colors.js`.
