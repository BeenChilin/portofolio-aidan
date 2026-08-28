# TelUtizen Starter Book — Portofolio & Resume

Landing page satu halaman (single page scroll) yang sekaligus jadi sumber PDF
untuk dikumpulkan ke LMS. Tema: **dark luxury × brutalism** — latar hitam pekat,
aksen emas, garis tebal, sudut 90°.

Kamu **hanya perlu mengedit satu file**: `assets/js/data.js`.

---

## 1. Cara pakai singkat

1. Buka `assets/js/data.js`, ganti semua isi yang masih diapit `[ ... ]`.
2. Simpan foto formal kamu sebagai `assets/img/foto-profil.jpg`.
3. Buka `index.html` di browser untuk melihat hasilnya.
4. Jalankan ekspor PDF:

```bash
./export-pdf.sh
```

5. Hasilnya ada di folder `dist/`. Unggah file itu ke LMS.

---

## 2. Struktur folder

```
portofolio/
├── index.html              # kerangka halaman (jarang perlu diubah)
├── landing.html            # versi Tailwind hasil gabungan 7 halaman Stitch
├── export-pdf.sh           # skrip ekspor ke PDF A4
├── README.md
├── DESIGN.md               # design system (format DESIGN.md / Stitch)
├── dist/                   # hasil PDF (dibuat otomatis)
└── assets/
    ├── css/
    │   ├── style.css       # tampilan layar
    │   └── print.css       # aturan khusus PDF / cetak
    ├── js/
    │   ├── data.js         # >>> ISI KAMU DI SINI <<<
    │   └── app.js          # mesin render (tidak perlu diubah)
    ├── fonts/              # Playfair Display, Inter, JetBrains Mono (offline)
    └── img/
        └── foto-profil.jpg # foto formal kamu
```

---

## 3. Isi `data.js`

| Bagian | Isi | Catatan penting |
|---|---|---|
| `meta` | tahun, acara, kampus, deadline | sudah terisi, biasanya tidak perlu diubah |
| `profil` | nama, NIM, kelompok, prodi, fakultas, asal daerah, foto | `kelompok` ikut jadi nama file PDF |
| `profil.deskripsi` | array kalimat | **maksimal 5 kalimat** (kalimat ke-6 ke atas otomatis dipotong) |
| `profil.tigaKata` | array 3 kata | tiga kata yang paling menggambarkan diri |
| `profil.hobi` | array | tampil sebagai chip |
| `profil.funFact` | teks | tampil sebagai kutipan emas |
| `profil.harapan` | teks | harapan selama jadi mahasiswa Telkom University |
| `swot` | `strength`, `weakness`, `opportunity`, `threat` | tiap item `{ judul, isi }`; 3 item per kuadran pas untuk 1 halaman |
| `teman` | array anggota kelompok | **maksimal 5 orang**; tiap orang wajib punya `nama`, `asalDaerah`, `prodi`, `fakultas`, `hobi`, `funFact` |
| `resume` | array materi PKKMB | tiap materi: `judul`, `pemateri`, `tanggal`, `poinUtama[]`, `dipelajari[]`, `kesimpulan` |
| `pengalaman` | array organisasi/kepanitiaan | **opsional** — kosongkan jadi `[]` untuk menghilangkan section-nya |

Yang perlu diingat:

- **Deskripsi diri maksimal 5 kalimat** — ini ketentuan dari buku penugasan.
- **Anggota kelompok maksimal 5 orang**. Kalau lebih dari 5, sisanya diabaikan.
- **Pengalaman organisasi opsional.** Set `pengalaman: []` dan section beserta
  link navigasinya hilang sendiri, tidak menyisakan halaman kosong di PDF.
- Tanda kutip di dalam teks pakai `'` atau di-escape (`\"`) supaya JavaScript
  tidak error. Kalau halaman tampil kosong, cek Console browser (F12).

---

## 4. Ekspor PDF

```bash
./export-pdf.sh
```

Skrip ini akan:

1. Mencari browser headless — urutannya: variabel `CHROME`,
   `~/.local/opt/chrome-headless-shell/chrome-headless-shell`, `chromium`,
   `chromium-browser`, lalu `google-chrome`.
2. Membaca `namaLengkap` dan `kelompok` dari `data.js`.
3. Mencetak `index.html?print=1` ke `dist/TelUtizen StarterBook_<Nama>_<Gugus>.pdf`.

Kalau browser tidak ketemu, tunjuk manual:

```bash
CHROME=/path/ke/chrome ./export-pdf.sh
```

Kalau mau memaksa nama file tertentu:

```bash
./export-pdf.sh "Nama Lengkap" "Gugus 07"
```

Alternatif tanpa skrip: buka `index.html` di Chrome, tekan `Ctrl+P`, pilih
**Save as PDF**, ukuran **A4**, margin **None**, dan aktifkan
**Background graphics**. Lalu ganti nama filenya secara manual.

---

## 5. Ketentuan pengumpulan

- Format: **1 file PDF** (portofolio + mind of us + resume sudah tergabung).
- Nama file: **`TelUtizen StarterBook_Nama_Gugus`** — sudah dibuat otomatis oleh
  `export-pdf.sh` dari isi `data.js`.
- Batas akhir: **11 September 2026, 23.59 WIB**.
- Diunggah ke **LMS**.

---

## 6. Susunan halaman PDF

| Halaman | Isi |
|---|---|
| 1 | Sampul: nama, tiga kata, data ringkas, foto formal |
| 2 | 01 Profil Diri |
| 3 | 02 Analisis Diri (SWOT) |
| 4 | 03 Mind of Us — mind map |
| 5 | 03 Mind of Us — kartu profil anggota kelompok |
| 6+ | 04 Resume — **maksimal 2 materi per halaman** |
| — | 05 Pengalaman (kalau diisi) |
| terakhir | Penutup: nama file & batas akhir pengumpulan |

Jumlah halaman ikut jumlah materi resume. Dengan 4 materi hasilnya 9 halaman.

Mau lebih dari 2 materi per halaman? Ubah `RESUME_PER_PAGE` di `assets/js/app.js`.
Angka 2 dipilih karena kartu materi cukup tinggi; menaikkannya berisiko membuat
kartu terpotong antar halaman.

---

## 7. Penyetelan lain

**Mode terang (untuk dicetak di kertas fisik).** Secara default PDF tetap gelap
karena dikumpulkan lewat LMS dan dibaca di layar. Kalau perlu versi terang,
buka `assets/css/print.css`, lihat blok **MODE TERANG** di bagian paling bawah,
lalu aktifkan blok itu dengan menghapus pembuka dan penutup komentar CSS yang
mengapitnya.

**Warna & tipografi.** Semua variabel ada di `:root` pada `assets/css/style.css`
(`--gold`, `--ink`, `--bone`, dan seterusnya).

**Jarak tepi halaman PDF.** Variabel `--mt` (atas/bawah) dan `--ms` (samping)
di bagian atas `assets/css/print.css`.

**Font.** Disimpan lokal di `assets/fonts/` sebagai variable font, jadi hasil
PDF tetap sama walau sedang offline.

---

## 8. Kalau ada masalah

| Gejala | Penyebab & solusi |
|---|---|
| Halaman putih kosong | Ada error sintaks di `data.js`. Buka Console (F12). |
| Foto tidak muncul | Nama/lokasi file salah. Harus `assets/img/foto-profil.jpg`, atau ubah `profil.foto`. Kalau memang belum ada, otomatis tampil kotak placeholder. |
| PDF jadi putih semua | Opsi **Background graphics** belum dicentang saat cetak manual. Pakai `./export-pdf.sh` saja. |
| Ada halaman kosong di PDF | Isi salah satu bagian terlalu panjang sehingga melimpah. Pangkas teks, atau kecilkan `body { font-size }` di `print.css`. |
| Kartu terpotong antar halaman | Kurangi jumlah item, atau turunkan `RESUME_PER_PAGE` di `app.js`. |
| Ada tepi putih di PDF | `@page { margin: 0 }` di `print.css` harus tetap 0 — jarak tepi diatur lewat `--mt` / `--ms`, bukan lewat margin halaman. |

---

## 9. `index.html` vs `landing.html`

Ada dua halaman di repo ini. Keduanya satu halaman (single page scroll), bukan
multipage.

| | `index.html` | `landing.html` |
|---|---|---|
| CSS | vanilla, lokal | Tailwind lewat CDN |
| Butuh internet | tidak | ya |
| Sumber isi | `assets/js/data.js` | teks ditulis langsung di HTML |
| Punya `print.css` | ya | tidak |
| Dipakai `export-pdf.sh` | **ya** | tidak |

**Kumpulkan PDF dari `index.html`.** `landing.html` adalah hasil penggabungan
tujuh halaman keluaran Stitch menjadi satu halaman — dipakai kalau kamu ingin
tampilan Tailwind itu sebagai versi web. Untuk mengubah isinya, edit langsung
teks di dalam `landing.html`; datanya belum dihubungkan ke `data.js`.

Melihat hasilnya lewat server lokal:

```bash
python3 -m http.server 5173 --directory .
```
