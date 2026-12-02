# ArkaSena Digital Printing

Website pemasaran dan pemesanan untuk **ArkaSena Digital Printing** (*Cetak Cepat, Hasil Cemerlang*).

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

## Build Produksi

```bash
npm run build
```

Hasil build statis berada di folder `dist/`.

## Cara Deploy ke GitHub Pages

Repository ini sudah dilengkapi konfigurasi `base: './'` di `vite.config.ts` dan workflow otomatis di `.github/workflows/deploy.yml`.

1. Push seluruh kode ke repository GitHub Anda (branch `main` atau `master`).
2. Buka menu **Settings** > **Pages** di repository GitHub Anda.
3. Pada bagian **Build and deployment** > **Source**, pilih **GitHub Actions**.
4. Setiap kali ada `push` ke branch `main`/`master` (atau dijalankan manual dari tab **Actions**), GitHub akan otomatis melakukan build dan menerbitkan website Anda.
