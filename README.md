# iWallet · situs resmi

Situs statis untuk aplikasi **iWallet** (Android & iPhone), dihosting gratis dengan GitHub Pages.

| Halaman | URL |
|---|---|
| Beranda | https://kilils.github.io/iwallet-web/ |
| **Kebijakan Privasi** (untuk Google Play) | https://kilils.github.io/iwallet-web/privacy/ |
| Privacy Policy (English) | https://kilils.github.io/iwallet-web/privacy/en/ |

Pertanyaan & masukan: buka [Issues](https://github.com/kilils/iwallet-web/issues).

## Struktur
```
index.html            beranda
privacy/index.html    kebijakan privasi (Bahasa Indonesia)
privacy/en/index.html privacy policy (English)
404.html              halaman tidak ditemukan
assets/               style.css, site.js, ikon, gambar
```
HTML + CSS biasa, tanpa build step. Mode terang/gelap mengikuti sistem dan bisa diganti lewat tombol di header.

## Mengubah kebijakan privasi
1. Ubah **kedua** versi bahasa (`privacy/index.html` dan `privacy/en/index.html`).
2. Perbarui tanggal *Berlaku sejak / Effective* dan nomor versi kebijakan di bagian atas.
3. Commit ke `main`. GitHub Pages otomatis memperbarui situs dalam 1–2 menit.

Riwayat commit repo ini menjadi catatan perubahan kebijakan yang bisa dilihat publik.
