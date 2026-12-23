# IndoSub Nuvio Plugin

![Nuvio & Stremio](https://img.shields.io/badge/Nuvio%20%26-Stremio-3B82F6?style=for-the-badge)
![Providers](https://img.shields.io/badge/Providers-13%20Sub%20Indo-EF4444?style=for-the-badge)
![Zero Server](https://img.shields.io/badge/Mode-Tanpa%20Server-10B981?style=for-the-badge)
[![GitHub Stars](https://img.shields.io/github/stars/streamcraftlabs/indosub-nuvio-plugin?style=for-the-badge&color=F59E0B)](https://github.com/streamcraftlabs/indosub-nuvio-plugin/stargazers)

Koleksi 13 provider webstream **Bahasa Indonesia (Sub Indo)** yang gratis untuk aplikasi **Nuvio** (Mobile, TV, Desktop) maupun **Stremio** dengan dukungan subtitle Indonesia bawaan.

Mendukung **dua mode instalasi** dari satu repository:

1. **Mode Plugin Repository — 100% Tanpa Server (Direkomendasikan)** — semua 13 provider berjalan langsung lewat GitHub Raw URL di **Nuvio → Settings → Plugins**, tanpa perlu server tambahan.
2. **Mode HTTP Addon (Opsional — khusus Stremio / Nuvio PlayStore)** — jalankan secara lokal (`npm run serve`) jika Anda ingin memakainya sebagai addon URL di **Stremio** atau **Nuvio versi PlayStore**.

---

## Dukung Proyek Ini

Jika plugin ini bermanfaat dan membantu Anda menonton dengan nyaman, mohon beri **⭐ Star** pada repository GitHub ini agar lebih mudah ditemukan pengguna lain.

### Kartu / E-Wallet / Google Pay / PayPal (Instan)

[![Dukung via SociaBuzz](https://img.shields.io/badge/Dukung-Kartu%20%2F%20E--Wallet%20%2F%20PayPal-10B981?style=for-the-badge)](https://sociabuzz.com/craftlabdigital/tribe)

Dukung secara instan melalui **E-Wallet / Kartu / Google Pay / Apple Pay / PayPal** *(tanpa perlu bikin akun)*: **[sociabuzz.com/craftlabdigital/tribe](https://sociabuzz.com/craftlabdigital/tribe)**

### Crypto (BTC / USDT)

| Jaringan | Aset | Alamat Wallet | QR Code |
|---|---|---|---|
| **Bitcoin** | `BTC` | `bc1qjyghmxasr0rv9yxq9js5wntwv7gxu25dvkagxa` | <img src="assets/btc-qr.png" alt="Bitcoin (BTC) QR Code" width="140"> |
| **Ethereum (ERC-20) / Arbitrum** | `USDT` | `0x70a2799432e460f9ca67b069184af475686a7a28` | <img src="assets/usdt-erc20-qr.png" alt="USDT Ethereum / Arbitrum QR Code" width="140"> |
| **Solana** | `USDT` | `HfRDYtX3VFFBDc2pp4YPX3Pfpd1HeCyisJ2nLe4J6S4P` | <img src="assets/usdt-solana-qr.png" alt="USDT Solana QR Code" width="140"> |

---

## Daftar Provider

| Provider | Konten | Dukungan Subtitle Indonesia |
| :--- | :--- | :--- |
| **BlurayUFR** (`blurayufr`) | Film & Serial TV (BluRay/WEB-DL) | Soft Sub ID |
| **DutaMovie21** (`dutamovie`) | Film & Serial TV | Hardsub / Soft Sub ID |
| **IDLIX** (`idlix`) | Film & Serial TV | Soft Sub ID |
| **Indomax21** (`indomax`) | Film & Serial TV | Hardsub / Soft Sub ID |
| **LayarAsia** (`layarasia`) | Drakor, Drachin, Drama & Film Asia | Hardsub / Soft Sub ID |
| **LK21 & NontonDrama** (`lk21`) | Film & Serial TV | Hardsub / Soft Sub ID |
| **Ngefilm21** (`ngefilm`) | Film & Serial TV | Hardsub / Soft Sub ID |
| **PusatFilm21** (`pusatfilm`) | Film & Serial TV | Soft Sub ID |
| **Rebahin** (`rebahin`) | Film & Serial TV | Hardsub / Soft Sub ID |
| **Savefilm21** (`savefilm`) | Film & Serial TV | Hardsub / Soft Sub ID |
| **Kuramanime** (`kuramanime`) | Anime TV & Movie | Hardsub Bahasa Indonesia |
| **Otakudesu** (`otakudesu`) | Anime TV & Movie | Hardsub Bahasa Indonesia |
| **Samehadaku** (`samehadaku`) | Anime TV & Movie | Hardsub Bahasa Indonesia |

---

## Cara Install & Pakai di Nuvio

### Opsi 1: Mode Plugin Repository (100% Tanpa Server — Direkomendasikan)

Semua 13 provider berjalan langsung di perangkat Anda tanpa perlu server tambahan.

1. Buka aplikasi **Nuvio** di HP / Tablet / Android TV / Desktop.
2. Masuk ke menu **Settings → Plugins** (atau *Scraper Repositories*).
3. Pilih **Add Repository**, lalu tempel URL berikut:
   ```text
   https://cdn.jsdelivr.net/gh/streamcraftlabs/indosub-nuvio-plugin@main/manifest.json
   ```
   *(Alternatif URL GitHub langsung: `https://raw.githubusercontent.com/streamcraftlabs/indosub-nuvio-plugin/main/manifest.json`)*
4. Tekan **Save / Refresh**, lalu aktifkan provider yang ingin Anda pakai.
5. Jika diperlukan penyesuaian per provider (mirror URL, subtitle, atau opsi koneksi/akun yang tersedia), ketuk ikon pengaturan pada masing-masing provider di **Settings → Plugins**.
6. **Mengaktifkan Subtitle Indonesia otomatis:**
   - Buka **Settings → Playback**, atur **Preferred Subtitle Language** ke **Indonesian**.
   - Saat video diputar, jika subtitle belum tampil otomatis, ketuk ikon **Subtitle (CC)** di player dan pilih track **Indonesian**.
7. Buka film, serial TV, atau anime apa saja — daftar stream Sub Indo akan muncul dan siap diputar.

---

### Opsi 2: Mode HTTP Addon (Opsional — Khusus Stremio / Nuvio PlayStore)

Mode ini **tidak diperlukan** untuk pengguna Nuvio Plugins biasa. Gunakan hanya jika perangkat Anda memakai **Nuvio versi PlayStore** (yang hanya mendukung Stremio Addon URL) atau ingin memakainya di **Stremio**:

#### A. Jalankan di Jaringan Lokal / Server
```bash
git clone https://github.com/streamcraftlabs/indosub-nuvio-plugin.git
cd indosub-nuvio-plugin
npm install
npm run serve
```
Terminal akan menampilkan URL lokal, misalnya:
```text
http://192.168.1.10:3000/stremio/manifest.json
```
Buka **Nuvio → Settings → Addons → Add Addon** (atau Stremio Addons) lalu masukkan URL tersebut.

Untuk memilih provider tertentu saja lewat URL addon, tambahkan filter `providers=`:
```text
http://<alamat-lokal>:3000/stremio/providers=lk21,pusatfilm,blurayufr/manifest.json
```

---

## Pengaturan Opsional

- **Custom Mirror URL:** Tersedia di pengaturan setiap provider pada Nuvio apabila domain utama berpindah atau terblokir ISP.
- **Subtitle & Koneksi:** Opsi soft subtitle OpenSubtitles serta pengaturan koneksi/sesi tambahan (jika dibutuhkan oleh provider tertentu) tersedia langsung di menu **Settings** masing-masing provider di Nuvio.

---

## Tips & Bantuan

- **Memperbarui Provider:** Buka **Settings → Plugins** di Nuvio lalu tekan **Refresh** pada repository untuk menarik perbaikan domain atau source terbaru.
- **Domain Terblokir ISP:** Aktifkan DNS Pribadi atau isi **Custom Mirror URL** di pengaturan provider pada Nuvio.
- **Lapor Bug / Request:** Silakan buat laporan melalui halaman [Issues](https://github.com/streamcraftlabs/indosub-nuvio-plugin/issues).

---

## Proyek Lainnya

- **[Global TMDB Nuvio Plugins](https://github.com/streamcraftlabs/nuvio-plugin)** — Koleksi plugin global berbasis TMDB & IMDb hingga kualitas **4K** untuk **Nuvio**.


