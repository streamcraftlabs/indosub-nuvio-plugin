# IndoSub Nuvio Plugins

![Nuvio & Stremio](https://img.shields.io/badge/Nuvio%20%26-Stremio-3B82F6?style=for-the-badge)
![Sources](https://img.shields.io/badge/Sources-12%20Sub%20Indo-EF4444?style=for-the-badge)
![Zero Server](https://img.shields.io/badge/Mode-Tanpa%20Server-10B981?style=for-the-badge)
[![GitHub Stars](https://img.shields.io/github/stars/streamcraftlabs/indosub-nuvio-plugin?style=for-the-badge&color=F59E0B)](https://github.com/streamcraftlabs/indosub-nuvio-plugin/stargazers)
[![Lapor Bug & Request](https://img.shields.io/badge/Lapor%20Bug%20%26-Request-EC4899?style=for-the-badge)](https://github.com/streamcraftlabs/indosub-nuvio-plugin/issues/new/choose)

Koleksi **12 provider webstream Bahasa Indonesia (Sub Indo)** terpisah untuk aplikasi **Nuvio** (Mobile, TV, Desktop) maupun **Stremio** dengan dukungan subtitle Indonesia bawaan dan **1-provider auto Cloud-Sync** untuk supporter.

Mendukung **dua mode instalasi** dari satu repository:

1. **Mode Plugin Repository — 100% Tanpa Server (Direkomendasikan)** — semua 12 provider berjalan langsung & terisolasi di **Nuvio → Settings → Plugins**, tanpa perlu server tambahan.
2. **Mode HTTP Addon (Opsional — khusus Stremio / Nuvio PlayStore)** — jalankan secara lokal (`npm run serve`) jika Anda ingin memakainya sebagai addon URL di **Stremio** atau **Nuvio versi PlayStore**.

---

## Dukung Proyek Ini

Jika plugin ini bermanfaat dan membantu Anda menonton dengan nyaman, mohon beri **⭐ Star** pada repository GitHub ini agar lebih mudah ditemukan pengguna lain.

### SociaBuzz (QRIS, ShopeePay & Crypto)

[![Dukung via SociaBuzz](https://img.shields.io/badge/Dukung-QRIS%20%2F%20ShopeePay%20%2F%20Crypto-10B981?style=for-the-badge)](https://sociabuzz.com/craftlabdigital/support)

Dukung secara instan melalui **QRIS**, **ShopeePay**, atau **Crypto** *(aktivasi supporter otomatis)*: **[sociabuzz.com/craftlabdigital/support](https://sociabuzz.com/craftlabdigital/support)**

> **Kode Supporter (1-Provider Auto Cloud-Sync):** Buat kode di **[craftsync.craftsync-worker.workers.dev/support](https://craftsync.craftsync-worker.workers.dev/support)**, tempel di kotak Pesan saat mendukung di SociaBuzz, lalu masukkan kode `CL-XXXXXX` yang sama di **SALAH SATU provider saja (Settings → Kode Supporter)** — pengingat mingguan otomatis hilang selama **30 hari** di semua provider lain pada koneksi Anda.

---

## Daftar Provider (12 Sumber Terisolasi)

Setiap provider berjalan terpisah sehingga 1 situs yang lambat atau terblokir ISP tidak memperlambat provider lain.

| Provider | Konten | Dukungan Subtitle Indonesia |
| :--- | :--- | :--- |
| **BlurayUFR** | Film & Serial TV (BluRay/WEB-DL) | Soft Sub ID |
| **DutaMovie21** | Film & Serial TV | Hardsub / Soft Sub ID |
| **IDLIX** | Film & Serial TV | Soft Sub ID |
| **Indomax21** | Film & Serial TV | Hardsub / Soft Sub ID |
| **LayarAsia** | Drakor, Drachin, Drama & Film Asia | Hardsub / Soft Sub ID |
| **LK21 & NontonDrama** | Film & Serial TV | Hardsub / Soft Sub ID |
| **Ngefilm21** | Film & Serial TV | Hardsub / Soft Sub ID |
| **PusatFilm21** | Film & Serial TV | Soft Sub ID |
| **Savefilm21** | Film & Serial TV | Hardsub / Soft Sub ID |
| **Kuramanime** | Anime TV & Movie | Hardsub Bahasa Indonesia |
| **Otakudesu** | Anime TV & Movie | Hardsub Bahasa Indonesia |
| **Samehadaku** | Anime TV & Movie | Hardsub Bahasa Indonesia |

---

## Cara Install & Pakai di Nuvio

### Opsi 1: Mode Plugin Repository (100% Tanpa Server — Direkomendasikan)

1. Buka aplikasi **Nuvio** di HP / Tablet / Android TV / Desktop.
2. Masuk ke menu **Settings → Plugins** (atau *Scraper Repositories*).
3. Pilih **Add Repository**, lalu tempel URL berikut:
   ```text
   https://cdn.jsdelivr.net/gh/streamcraftlabs/indosub-nuvio-plugin@main/manifest.json
   ```
   *(Alternatif URL GitHub langsung: `https://raw.githubusercontent.com/streamcraftlabs/indosub-nuvio-plugin/main/manifest.json`)*
4. Tekan **Save / Refresh**, lalu aktifkan provider yang diinginkan.
5. Cukup masukkan **Kode Supporter (`CL-XXXXXX`)** di **Settings salah satu provider saja** untuk menyembunyikan pengingat mingguan di semua provider (auto Cloud-Sync).
6. **Mengaktifkan Subtitle Indonesia otomatis:**
   - Buka **Settings → Playback**, atur **Preferred Subtitle Language** ke **Indonesian**.
   - Saat video diputar, jika subtitle belum tampil otomatis, ketuk ikon **Subtitle (CC)** di player dan pilih track **Indonesian**.

---

### Opsi 2: Mode HTTP Addon (Opsional — Khusus Stremio / Nuvio PlayStore)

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

---

## Pengaturan Opsional

- **Kode Supporter (`CL-XXXXXX`):** Masukkan di **1 provider saja** untuk otomatis menyembunyikan pengingat mingguan selama 30 hari di semua provider.
- **Custom Mirror URL & Koneksi:** Tersedia langsung di menu **Settings** tiap provider.
- **Akun IDLIX / Cloudflare Bypass (Opsional):** Tersedia di menu **Settings** provider terkait.

---

## Tips & Bantuan

- **Memperbarui Provider:** Buka **Settings → Plugins** di Nuvio lalu tekan **Refresh** pada repository untuk menarik pembaruan terbaru.
- **Domain Terblokir ISP:** Aktifkan DNS Pribadi atau isi **Mirror Kustom** di **Settings** provider terkait.
- **Lapor Bug / Request:** Silakan buat laporan melalui halaman [Issues](https://github.com/streamcraftlabs/indosub-nuvio-plugin/issues).

---

## Proyek Lainnya

- **[Global TMDB Nuvio Plugins](https://github.com/streamcraftlabs/nuvio-plugin)** — Koleksi provider global berbasis TMDB & IMDb hingga kualitas **4K** untuk **Nuvio**.
