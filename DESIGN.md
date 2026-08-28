---
name: TelUtizen Starter Book
version: alpha
description: >-
  Dark luxury x brutalism untuk landing page satu halaman portofolio PKKMB
  Telkom University 2026. Kanvas hitam pekat, satu aksen emas, garis hairline,
  sudut 90 derajat, bayangan offset keras. Halaman yang sama dicetak menjadi
  PDF A4 full-bleed, jadi tiap keputusan visual harus valid di layar dan kertas.
colors:
  surface: "#08080A"
  surface-raised: "#0D0D11"
  surface-inset: "#13131A"
  surface-hover: "#1B1B23"
  on-surface: "#F4F1EA"
  on-surface-dim: "#B9B2A5"
  on-surface-muted: "#8A8479"
  primary: "#C9A24B"
  primary-bright: "#EBD79B"
  outline: "rgba(201, 162, 75, 0.24)"
  signal: "#E62129"
typography:
  display-xl:
    fontFamily: Playfair Display
    fontSize: 6.6rem
    fontWeight: 700
    lineHeight: 0.94
    letterSpacing: -0.025em
  display-lg:
    fontFamily: Playfair Display
    fontSize: 3.6rem
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Playfair Display
    fontSize: 3.4rem
    fontWeight: 700
    lineHeight: 1.03
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Playfair Display
    fontSize: 1.6rem
    fontWeight: 700
    lineHeight: 1.22
  headline-sm:
    fontFamily: Playfair Display
    fontSize: 1.3rem
    fontWeight: 700
    lineHeight: 1.25
  title-md:
    fontFamily: Playfair Display
    fontSize: 1.16rem
    fontWeight: 700
    lineHeight: 1.2
  quote:
    fontFamily: Playfair Display
    fontSize: 1.4rem
    fontWeight: 600
    lineHeight: 1.42
  body-md:
    fontFamily: Inter
    fontSize: 1.05rem
    fontWeight: 300
    lineHeight: 1.7
    letterSpacing: 0.005em
  body-sm:
    fontFamily: Inter
    fontSize: 0.86rem
    fontWeight: 300
    lineHeight: 1.6
  body-strong:
    fontFamily: Inter
    fontSize: 0.92rem
    fontWeight: 600
    lineHeight: 1.5
  data-value:
    fontFamily: Inter
    fontSize: 0.87rem
    fontWeight: 400
    lineHeight: 1.45
  label-eyebrow:
    fontFamily: JetBrains Mono
    fontSize: 0.66rem
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: 0.26em
  label-caps:
    fontFamily: JetBrains Mono
    fontSize: 0.6rem
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: 0.24em
  label-micro:
    fontFamily: JetBrains Mono
    fontSize: 0.55rem
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: 0.2em
  label-button:
    fontFamily: JetBrains Mono
    fontSize: 0.7rem
    fontWeight: 500
    lineHeight: 1
    letterSpacing: 0.18em
  mono-md:
    fontFamily: JetBrains Mono
    fontSize: 0.82rem
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0.02em
rounded:
  none: 0px
spacing:
  xxs: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 24px
  xl: 40px
  xxl: 64px
  xxxl: 80px
components:
  nav-bar:
    backgroundColor: "rgba(8, 8, 10, 0.82)"
    textColor: "{colors.on-surface-muted}"
    typography: "{typography.label-caps}"
    rounded: "{rounded.none}"
    padding: 14px 80px
    height: 56px
  nav-dot:
    backgroundColor: "{colors.signal}"
    rounded: "{rounded.none}"
    size: 9px
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "#0A0A0A"
    typography: "{typography.label-button}"
    rounded: "{rounded.none}"
    padding: 13px 22px
  button-primary-hover:
    backgroundColor: "{colors.primary-bright}"
  button-ghost:
    backgroundColor: "rgba(0, 0, 0, 0)"
    textColor: "{colors.primary-bright}"
    typography: "{typography.label-button}"
    rounded: "{rounded.none}"
    padding: 13px 22px
  button-ghost-hover:
    backgroundColor: "rgba(201, 162, 75, 0.10)"
  eyebrow-badge:
    backgroundColor: "rgba(0, 0, 0, 0)"
    textColor: "{colors.primary-bright}"
    typography: "{typography.label-eyebrow}"
    rounded: "{rounded.none}"
    padding: 3px 7px
  panel:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.on-surface-dim}"
    typography: "{typography.body-md}"
    rounded: "{rounded.none}"
    padding: "{spacing.lg}"
  quote-block:
    backgroundColor: "rgba(201, 162, 75, 0.09)"
    textColor: "{colors.primary-bright}"
    typography: "{typography.quote}"
    rounded: "{rounded.none}"
    padding: "{spacing.lg}"
  card-quadrant:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.on-surface-dim}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.none}"
    padding: "{spacing.lg}"
  card-member:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.on-surface-dim}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.none}"
    padding: "{spacing.md}"
  card-member-active:
    backgroundColor: "{colors.surface-hover}"
  card-resume:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.on-surface-dim}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.none}"
    padding: "{spacing.lg}"
  chip:
    backgroundColor: "{colors.surface-inset}"
    textColor: "{colors.on-surface-dim}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.none}"
    padding: 6px 12px
  chip-keyword:
    backgroundColor: "rgba(201, 162, 75, 0.05)"
    textColor: "{colors.primary-bright}"
    typography: "{typography.label-caps}"
    rounded: "{rounded.none}"
    padding: 7px 13px
  data-cell:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.data-value}"
    rounded: "{rounded.none}"
    padding: 13px 14px
  callout-conclusion:
    backgroundColor: "rgba(201, 162, 75, 0.06)"
    textColor: "{colors.primary-bright}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.none}"
    padding: 15px 18px
  panel-file:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.primary-bright}"
    typography: "{typography.mono-md}"
    rounded: "{rounded.none}"
    padding: "{spacing.lg}"
  photo-frame:
    backgroundColor: "{colors.surface-inset}"
    rounded: "{rounded.none}"
    padding: "{spacing.xxs}"
    width: 380px
---

## Overview

**Architectural gold on absolute black — kemewahan yang ditahan, dipukul rata
oleh brutalisme.** Halaman ini harus terasa seperti katalog pameran: gelap,
lapang, presisi, dan tidak manis. Dua gaya itu dijaga supaya tidak saling
menabrak dengan pembagian tugas yang tegas:

- **Luxury** mengurus tipografi dan warna — serif Playfair Display ukuran
  besar, aksen emas tunggal, ruang kosong yang berani, tekstur gradasi yang
  hampir tidak terlihat.
- **Brutalism** mengurus bentuk dan struktur — sudut 90 derajat tanpa
  pengecualian, garis hairline emas yang terlihat jelas, bayangan offset keras
  tanpa blur, grid yang tidak disembunyikan, label monospace huruf besar
  dengan letter-spacing lebar.

Kalau sebuah elemen terasa ragu antara dua gaya itu, menangkan brutalisme pada
bentuk dan menangkan luxury pada tipografi.

Isi halaman berbahasa Indonesia. Semua nomor section ditulis dua digit
(`00`–`05`) dengan gaya monospace — penomoran ini bagian dari identitas visual,
bukan sekadar penanda.

## Colors

Paletnya sengaja sempit: **satu keluarga netral gelap, satu aksen emas, satu
warna sinyal.** Tidak ada warna keempat.

| Token | Peran |
|---|---|
| `surface` | Kanvas halaman. Nyaris hitam, bukan hitam murni, supaya emas tidak terlihat menyala berlebihan. |
| `surface-raised` | Dasar semua panel dan kartu. Bedanya dengan `surface` hanya satu tingkat — pemisah sebenarnya adalah garis, bukan warna. |
| `surface-inset` | Elemen yang terasa tertanam: chip, frame foto, kotak isian. |
| `surface-hover` | Satu-satunya perubahan warna latar saat interaksi. |
| `on-surface` | Teks utama, judul, nilai data. |
| `on-surface-dim` | Teks isi paragraf dan deskripsi. |
| `on-surface-muted` | Label, meta, caption, teks navigasi non-aktif. |
| `primary` | **Satu-satunya penggerak interaksi dan hierarki.** Garis tebal, nomor, bullet, tombol utama, penanda timeline. |
| `primary-bright` | Emas versi terang, khusus teks di atas latar gelap: judul sampul, kutipan, kesimpulan, state aktif. |
| `outline` | Garis hairline default seluruh sistem. |
| `signal` | Merah Telkom. **Hanya** untuk titik penanda merek di navigasi dan aksen kuadran Weakness pada SWOT. Tidak pernah untuk tombol, link, atau teks. |

Aturan yang tidak boleh dilanggar:

- Emas tidak pernah dipakai sebagai latar area besar. Maksimal ia jadi latar
  tombol atau isian tipis 5–9% opasitas.
- `primary` (#C9A24B) di atas `surface` mencapai kontras sekitar 8:1 dan
  `on-surface-muted` sekitar 5,5:1 — keduanya lolos WCAG AA. Jangan menurunkan
  kecerahan `on-surface-muted` lebih jauh.
- Teks di atas tombol emas selalu `#0A0A0A`, bukan putih.
- Gradasi hanya boleh sebagai tekstur latar yang nyaris tidak terlihat
  (radial emas < 10% opasitas) atau sebagai clip pada teks display. Tidak ada
  gradasi pada permukaan kartu.

## Typography

Tiga keluarga huruf, tiga tugas yang tidak boleh bertukar:

- **Playfair Display** (serif, variable) — hanya judul dan kutipan. Ini sumber
  kesan "luxury". Selalu weight 600–700, selalu `letterSpacing` negatif pada
  ukuran display, `lineHeight` di bawah 1.05 supaya baris judul saling rapat
  dan membentuk blok padat.
- **Inter** (sans, variable) — hanya teks isi dan nilai data. Weight 300 untuk
  paragraf, 400 untuk nilai data, 600 untuk penekanan pendek. Jangan pakai
  weight 700 ke atas: tebalnya jadi bersaing dengan Playfair.
- **JetBrains Mono** (monospace, variable) — hanya label, meta, nomor, dan
  teks tombol. **Selalu huruf besar** dengan `letterSpacing` 0.18em–0.26em.
  Ini yang memberi rasa brutalis. Jangan sekali-kali dipakai untuk paragraf.

Skala yang tersedia dan kapan dipakai:

| Token | Dipakai untuk |
|---|---|
| `display-xl` | Nama lengkap di sampul. Satu kali per halaman. |
| `display-lg` | Nama di blok penutup. Satu kali per halaman. |
| `headline-lg` | Judul tiap section (`Perkenalan`, `SWOT`, dan seterusnya). |
| `headline-md` | Judul kartu materi resume. |
| `headline-sm` | Judul kuadran SWOT. |
| `title-md` | Nama anggota kelompok pada kartu. |
| `quote` | Fun fact dan kalimat yang di-highlight. |
| `body-md` | Paragraf deskripsi dan harapan. |
| `body-sm` | Isi kartu, poin bullet, deskripsi pengalaman. |
| `body-strong` | Judul singkat di dalam item SWOT. |
| `data-value` | Nilai pada grid identitas. |
| `label-eyebrow` | Baris kicker di atas judul section, berisi nomor + nama section. |
| `label-caps` | Label di atas tiap blok isi. |
| `label-micro` | Key pada grid data dan caption foto. |
| `label-button` | Teks di dalam tombol. |
| `mono-md` | Nama berkas dan informasi teknis di penutup. |

Ukuran di front matter adalah **ujung atas** skala untuk viewport desktop lebar.
Di implementasi CSS semuanya fluid memakai `clamp()`; batas bawahnya kira-kira
40% dari nilai desktop untuk token display dan 90% untuk token body.

## Layout & Spacing

Satu halaman, satu kolom scroll. Lebar isi maksimal **1320px**, terpusat, dengan
padding tepi fluid dari `spacing.lg` (mobile) sampai `spacing.xxxl` (desktop).

Grid internal yang dipakai berulang — tidak ada grid lain:

- **2 kolom simetris** untuk SWOT (2×2) dan panel profil.
- **2 kolom asimetris 1.35fr / 0.85fr** untuk sampul (teks / foto) dan
  1.4fr / 0.8fr untuk penutup.
- **Auto-fit minmax** untuk grid data (min 190px) dan kartu anggota (min 255px).
- **Grid 1px gap dengan latar `outline`** untuk tabel data. Garis pemisahnya
  adalah celah grid itu sendiri, bukan `border` — ini menghasilkan hairline
  sempurna satu piksel tanpa penggandaan di persimpangan.

Ritme vertikal:

- Jarak antar section: `spacing.xxl`–`spacing.xxxl`, fluid.
- Jarak kepala section ke isinya: `spacing.xl`.
- Jarak antar kartu dalam satu grid: `spacing.md`–`spacing.lg`.
- Padding dalam kartu: `spacing.lg` untuk kartu besar, `spacing.md` untuk kartu
  anggota kelompok.

Semua nilai jarak harus berasal dari skala `spacing`. Tidak ada angka bebas.

## Elevation & Depth

Sistem ini **tidak memakai bayangan lembut**. Kedalaman dibentuk oleh tiga alat,
dalam urutan prioritas:

1. **Garis.** Hairline `outline` untuk pemisah biasa, garis emas 2px penuh
   (`primary`) untuk batas struktural seperti tepi bawah sampul dan tepi atas
   penutup.
2. **Bayangan offset keras.** `8px 8px 0 rgba(201,162,75,0.13)` pada kartu
   utama; `4px 4px 0 rgba(201,162,75,0.22)` pada tombol. Nol blur, nol spread.
   Bayangan ini bukan cahaya — ia lapisan kertas kedua di belakang elemen.
3. **Selisih permukaan satu tingkat.** `surface` → `surface-raised`, tidak
   lebih. Kalau butuh dua tingkat, tambah garis, jangan tambah kecerahan.

Interaksi hover pada elemen bershadow: geser elemen `-2px, -2px` dan besarkan
offset bayangan jadi `7px 7px`. Saat aktif, geser `+2px, +2px` dan kecilkan
bayangan jadi `1px 1px`. Efeknya seperti kartu fisik yang ditekan.

## Shapes

**Radius nol di seluruh sistem — tanpa pengecualian.** Tombol, kartu, chip,
frame foto, avatar, input, badge: semuanya persegi. `rounded` hanya punya satu
level (`none`) supaya tidak ada celah untuk menyelipkan sudut membulat.

Bentuk lain yang dipakai:

- **Frame foto berlapis.** Border emas 2px di luar, lalu border hairline kedua
  di dalam dengan inset 8px. Rasio gambar tetap 3:4 dengan `object-fit: cover`
  dan filter `grayscale(0.28) contrast(1.06)` supaya foto menyatu dengan palet.
- **Huruf watermark.** Tiap kuadran SWOT punya satu huruf serif raksasa (S, W,
  O, T) di sudut kanan atas pada opasitas 4,5%. Dekoratif, tidak boleh dibaca
  sebagai teks.
- **Garis putus-putus** (`dashed`, 1px) hanya untuk pemisah antar item di dalam
  satu kartu. Garis solid untuk pemisah antar blok.
- **Konektor mind map** memakai garis putus-putus emas `5 4` opasitas 50%.

## Components

### Navigation

Bar sticky di atas, tinggi 56px, latar `surface` 82% opasitas dengan
`backdrop-filter: blur(14px)`. Kiri: titik merah `nav-dot` 9px persegi
(dengan halo 3px) plus nama pemilik dalam `label-caps`. Tengah: link section
dalam `label-caps` warna `on-surface-muted`. Kanan: satu `button-primary`
ukuran kecil.

Link aktif berubah ke `primary-bright` dan menumbuhkan garis bawah emas 2px
dari lebar 0 ke 100%. State aktif ditentukan oleh posisi scroll, bukan klik.
Di bawah 860px, deretan link disembunyikan — tidak diganti hamburger, karena
halaman ini pendek dan scroll sudah cukup.

### Buttons

Hanya dua varian. `button-primary` adalah blok emas padat dengan teks
`#0A0A0A`; dipakai maksimal satu kali per area pandang untuk aksi paling
penting. `button-ghost` transparan dengan teks `primary-bright` dan border emas
2px; untuk aksi sekunder. Keduanya persegi, teks monospace huruf besar, dan
punya bayangan offset keras. Tidak ada varian ketiga, tidak ada tombol teks
tanpa border.

### Section header

Tiap section dibuka dengan pola tiga baris yang selalu sama:

```
[00]  NAMA SECTION          <- eyebrow-badge + label-eyebrow, warna primary
Judul Besar                 <- headline-lg, Playfair, on-surface
Satu baris penjelasan.      <- body-sm, on-surface-muted
```

Nomor dua digit dibungkus `eyebrow-badge` (border hairline, padding kecil).
Baris ketiga opsional dan dibatasi 62 karakter.

### Panels & Cards

Semua kartu memakai resep yang sama: latar `surface-raised`, border, sudut
persegi, dan padding dari skala. Yang membedakan hanya ketebalan border dan
kehadiran bayangan.

| Komponen | Border | Bayangan | Catatan |
|---|---|---|---|
| `panel` | hairline `outline` | tidak | blok isi biasa di section profil |
| `quote-block` | hairline emas | tidak | latar emas 9%, isi `quote` |
| `card-quadrant` | 2px, warna per kuadran | ya | SWOT; S emas, W merah, O hijau kebiruan `#8FC7B2`, T oranye tanah `#D19A63` |
| `card-member` | hairline `outline` | tidak | naik 3px dan border jadi `primary-bright` saat aktif |
| `card-resume` | 2px `outline` | ya | tidak boleh terpotong antar halaman cetak |
| `callout-conclusion` | hairline emas | tidak | latar emas 6%, selalu selebar penuh di dasar kartu resume |
| `panel-file` | hairline `outline` | tidak | isi monospace, di penutup |

### Data grid

Daftar pasangan key–value (identitas diri, meta anggota) tidak pernah memakai
tabel bergaris. Pola bakunya: container `display: grid` dengan `gap: 1px` dan
latar `outline`, tiap sel `data-cell` berlatar `surface`. Key memakai
`label-micro` warna `on-surface-muted`, value memakai `data-value` warna
`on-surface`. Hasilnya kisi hairline emas yang rapat.

### Chips

`chip` untuk daftar netral seperti hobi. `chip-keyword` untuk tiga kata kunci
diri — versi emas, huruf besar, monospace, dipakai maksimal tiga buah dan hanya
di sampul.

### Numbered list

Daftar bernomor memakai counter `decimal-leading-zero` yang dirender sebagai
badge kecil berborder emas di kolom kiri, sejajar atas dengan baris pertama
teks. Bukan bullet, bukan angka biasa. Ini pola untuk deskripsi diri yang
dibatasi lima kalimat.

### Mind map

SVG dua lapis, bukan gambar raster. Kartu pusat persegi 360×200 berisi identitas
diri; lima kartu cabang 200×74 diletakkan pada elips di sekelilingnya, dimulai
dari sudut −90°, jarak sudut merata `360/n`. Tiap konektor diberi label nomor
`01`–`05` pada 62% panjang garis. Kartu cabang bisa diklik dan bisa difokus
dengan keyboard; mengaktifkannya menyorot kartu profil yang bersangkutan di
bawahnya lalu menggulirkan halaman ke sana.

### Timeline

Garis vertikal emas 2px di kiri, tiap entri punya kotak penanda emas 12px
persegi yang memotong garis. Entri dipisah garis putus-putus.

## Do's and Don'ts

- **Do** pakai emas sebagai satu-satunya penanda hierarki dan interaksi.
- **Do** biarkan ruang kosong besar di antara section; kepadatan datang dari
  isi kartu, bukan dari menumpuk section.
- **Do** tulis semua label, meta, dan nomor dengan monospace huruf besar.
- **Do** pertahankan sudut 90 derajat pada setiap elemen tanpa kecuali.
- **Do** pakai garis untuk memisahkan; warna hanya menaikkan satu tingkat
  permukaan.
- **Do** batasi tiap layar pandang pada satu tombol emas padat.
- **Don't** menambahkan warna di luar palet — tidak ada biru, ungu, atau
  gradasi warna-warni.
- **Don't** memakai merah `signal` untuk tombol, link, atau teks apa pun.
- **Don't** memakai bayangan blur, glow, atau glassmorphism pada kartu.
- **Don't** memakai Playfair untuk teks isi, atau JetBrains Mono untuk
  paragraf.
- **Don't** memakai weight Inter di atas 600.
- **Don't** memberi radius pada sudut, sekecil apa pun.
- **Don't** menaruh teks di atas foto tanpa blok latar solid.
- **Don't** memakai ikon berwarna atau ilustrasi bergaya; kalau butuh ikon,
  pakai garis emas 1,5px monokrom.
- **Don't** menurunkan kontras teks di bawah WCAG AA (4,5:1 untuk teks normal).

## Page Flow

**Satu halaman, satu kolom, enam blok, tanpa route kedua.** Semua navigasi
adalah anchor ke dalam halaman yang sama. Urutannya mengikuti logika "siapa kamu
→ bagaimana kamu menilai diri → siapa kelompokmu → apa yang kamu pelajari →
rekam jejak → penutup". Urutan ini tidak boleh ditukar.

Tiap section di bawah punya **satu prompt siap tempel** untuk Stitch. Impor file
ini dulu sebagai design rules, lalu jalankan prompt satu per satu berurutan —
jangan meminta seluruh halaman dalam satu prompt, hasilnya akan kehilangan
detail token. Ganti isi dalam tanda `[...]` dengan data sebenarnya.

### 00 · Hero — "Ini saya"

Tinggi minimal satu layar penuh. Struktur dari atas ke bawah:

1. **Bar meta atas** — nama kampus di kiri, nama kegiatan di kanan,
   `label-caps`, dipisah garis hairline di bawahnya. Ini elemen brutalis
   pertama yang dilihat pengunjung.
2. **Grid dua kolom asimetris.** Kolom kiri: eyebrow `00 TelUtizen Starter Book
   2026`, nama lengkap dalam `display-xl` dengan gradien bone→emas yang di-clip
   ke teks, garis emas memudar, tiga `chip-keyword`, grid identitas 6 sel, lalu
   dua tombol. Kolom kanan: `photo-frame` berisi foto formal rasio 3:4 dengan
   caption `label-micro` di bawahnya.
3. **Bar meta bawah** — nama berkas PDF di kiri, daftar isi singkat di kanan.
4. Penanda `SCROLL` vertikal di sudut kanan bawah.

CTA: `button-primary` "Mulai baca ↓" (anchor ke `#profil`) dan `button-ghost`
"Unduh PDF".

**Prompt**

```text
Desain section HERO untuk landing page satu halaman, ikuti DESIGN.md.

Tinggi minimal 100vh, padding tepi 80px, lebar isi maksimal 1320px terpusat.
Susun dari atas ke bawah:

1. Navbar sticky tinggi 56px, latar surface 82% opasitas + backdrop blur 14px,
   garis hairline outline di bawahnya. Kiri: kotak merah signal 9px persegi +
   nama pemilik dalam label-caps. Tengah: link Profil, SWOT, Mind of Us,
   Resume, Pengalaman dalam label-caps warna on-surface-muted. Kanan: satu
   button-primary ukuran kecil bertulisan "Unduh PDF".
2. Bar meta atas: "Telkom University" di kiri, "PKKMB Universitas Telkom 2026"
   di kanan, label-caps, dipisah garis hairline outline di bawahnya.
3. Grid 2 kolom 1.35fr / 0.85fr, align-items end, gap 64px.
   Kolom kiri: eyebrow-badge berisi "00" diikuti teks "TelUtizen Starter Book
   2026" dalam label-eyebrow warna primary; nama "[Nama Lengkap]" dalam
   display-xl dengan gradien on-surface ke primary-bright yang di-clip ke teks;
   garis emas 2px yang memudar ke kanan; tiga chip-keyword "[KATA 1]"
   "[KATA 2]" "[KATA 3]"; data-grid 6 sel dengan key label-micro dan value
   data-value untuk NIM, Kelompok/Gugus, Program Studi, Fakultas, Asal Daerah,
   Kegiatan; lalu button-primary "Mulai baca" dan button-ghost "Unduh PDF"
   berdampingan.
   Kolom kanan: photo-frame rasio 3:4 berisi foto formal, border primary 2px
   plus border hairline kedua dengan inset 8px, foto difilter grayscale 28%,
   caption label-micro di bawah frame.
4. Bar meta bawah: nama berkas PDF di kiri, "Portofolio · Mind of Us · Resume"
   di kanan, garis hairline outline di atasnya.
5. Teks "SCROLL" vertikal dalam label-micro di sudut kanan bawah.

Wajib: seluruh sudut 90 derajat, maksimal satu tombol emas padat di layar ini.
Jangan: radius sudut, bayangan blur, gradasi warna-warni, ikon berwarna.
```

### 01 · Profil Diri — "Perkenalan"

Grid dua kolom yang berisi lima panel. Panel selebar penuh untuk deskripsi
(daftar bernomor, **maksimal lima kalimat**) dan harapan. Dua panel setengah
lebar bersebelahan untuk hobi (chip) dan fun fact (`quote-block` emas). Satu
panel selebar penuh terakhir berisi grid identitas enam field.

Tidak ada CTA. Blok ini murni informasi.

**Prompt**

```text
Desain section 01 PROFIL DIRI untuk landing page satu halaman, ikuti DESIGN.md.

Buka dengan section header pola tiga baris: eyebrow-badge "01" + teks "PROFIL
DIRI" dalam label-eyebrow warna primary, lalu judul "Perkenalan" dalam
headline-lg, tanpa baris deskripsi.

Isi: grid 2 kolom simetris, gap 24px, berisi lima panel berlatar
surface-raised dengan border hairline outline dan sudut 90 derajat.

1. Panel selebar penuh — label "DESKRIPSI SINGKAT" dalam label-caps, lalu
   daftar bernomor 5 item. Nomor dirender sebagai badge kecil berborder emas
   berformat 01, 02, 03 di kolom kiri, sejajar atas dengan baris pertama teks.
   Isi teks body-md warna on-surface-dim. Tepat lima kalimat, tidak lebih.
2. Panel setengah lebar — label "HOBI", isi deretan chip berlatar
   surface-inset: "[Hobi 1]" "[Hobi 2]" "[Hobi 3]" "[Hobi 4]".
3. Panel setengah lebar di sebelahnya — label "FUN FACT", isi quote-block
   berlatar emas 9% dengan teks typography quote warna primary-bright, diapit
   tanda kutip lengkung emas.
4. Panel selebar penuh — label "HARAPAN SELAMA MENJADI MAHASISWA TELKOM
   UNIVERSITY", isi satu paragraf body-md.
5. Panel selebar penuh — label "DATA IDENTITAS", isi data-grid 6 sel: Nama
   Lengkap, NIM / No. Registrasi, Kelompok / Gugus, Program Studi, Fakultas,
   Asal Daerah. Pemisah antar sel adalah celah grid 1px berlatar outline, bukan
   border.

Tanpa tombol dan tanpa CTA di section ini.
Jangan: radius sudut, bayangan blur, bullet titik biasa pada daftar deskripsi.
```

### 02 · Analisis Diri — "SWOT"

Empat `card-quadrant` dalam grid 2×2, urutan S → W → O → T dibaca menyilang.
Tiap kartu: badge huruf berborder + judul `headline-sm` + satu baris
penjelasan peran kuadran + daftar 3 item (`body-strong` untuk judul item,
`body-sm` untuk isi), dipisah garis putus-putus. Huruf watermark raksasa di
sudut kanan atas.

Warna border membawa arti — jangan diseragamkan.

**Prompt**

```text
Desain section 02 ANALISIS DIRI (SWOT) untuk landing page satu halaman, ikuti
DESIGN.md.

Section header: eyebrow-badge "02" + "ANALISIS DIRI" dalam label-eyebrow warna
primary, judul "SWOT" dalam headline-lg, lalu satu baris body-sm warna
on-surface-muted: "Peta kekuatan, kelemahan, peluang, dan tantangan sebagai
dasar rencana pengembangan diri."

Isi: grid 2x2 dengan gap 24px berisi empat card-quadrant, urutan dibaca
menyilang S, W, O, T. Semua kartu berlatar surface-raised, border 2px, sudut 90
derajat, dan bayangan offset keras 8px 8px 0 emas 13% tanpa blur.

Warna border tiap kuadran berbeda dan membawa arti:
- Strength  -> border primary (emas)
- Weakness  -> border merah signal 42%
- Opportunity -> border #8FC7B2 38%
- Threat    -> border #D19A63 38%

Isi tiap kartu, dari atas ke bawah:
1. Baris kepala: badge huruf tunggal (S / W / O / T) dalam kotak berborder
   1.5px sewarna aksen kuadran, di sampingnya judul kuadran dalam headline-sm
   warna on-surface. Dipisah garis hairline outline di bawahnya.
2. Satu baris label-caps warna on-surface-muted berisi peran kuadran, contoh
   "POTENSI ATAU KEUNGGULAN YANG DIMILIKI".
3. Daftar 3 item. Judul item body-strong warna on-surface, isi item body-sm
   warna on-surface-muted. Antar item dipisah garis putus-putus 1px emas 14%,
   item terakhir tanpa garis.
4. Huruf serif raksasa S / W / O / T di sudut kanan atas kartu, ukuran 5rem,
   warna putih 4.5% opasitas, murni dekoratif dan tidak boleh terbaca sebagai
   teks.

Jangan: menyeragamkan warna border, memberi radius, memakai bayangan blur.
```

### 03 · Mind of Us — "Mind Map Kelompok"

Dua sub-blok yang saling terhubung.

Pertama, **frame mind map** dengan border emas 2px dan bayangan offset keras,
berisi SVG: kartu pusat identitas diri (nama, asal daerah, prodi, fakultas,
hobi, fun fact) dan maksimal lima kartu cabang anggota kelompok.

Kedua, **grid kartu anggota** di bawahnya. Tiap kartu memuat enam field wajib:
nama, asal daerah, program studi, fakultas, hobi, fun fact. Fun fact dipisah
garis putus-putus dan ditulis miring warna `primary-bright`.

Interaksi penghubung: klik kartu cabang di mind map → kartu anggota terkait
berubah ke state aktif dan halaman menggulir ke posisinya. Ini satu-satunya
interaksi non-navigasi di halaman ini, dan ia harus bekerja dengan keyboard
(`Tab` lalu `Enter`/`Space`).

**Prompt**

```text
Desain section 03 MIND OF US untuk landing page satu halaman, ikuti DESIGN.md.

Section header: eyebrow-badge "03" + "MIND OF US" dalam label-eyebrow warna
primary, judul "Mind Map Kelompok" dalam headline-lg, lalu satu baris body-sm
warna on-surface-muted: "Pusat berisi identitas diri, cabang berisi profil
anggota satu kelompok."

Blok pertama — frame mind map. Kotak selebar penuh, border primary 2px, latar
surface-raised dengan radial emas 8% di tengah, bayangan offset keras 8px 8px 0,
padding 24px, sudut 90 derajat. Di dalamnya diagram vektor:
- Kartu pusat persegi 360x200 berlatar #100E0A border primary 2.4px. Isi dari
  atas: label "IDENTITAS DIRI" dalam label-micro emas, nama "[Nama Lengkap]"
  dalam Playfair 23px warna primary-bright, lalu lima baris Inter 11.5px warna
  on-surface-dim: "Asal · [...]", "Prodi · [...]", "Fakultas · [...]",
  "Hobi · [...]", "Fun fact · [...]".
- Lima kartu cabang persegi 200x74 berlatar surface-inset border emas 28% 1.8px,
  diletakkan merata pada elips di sekeliling kartu pusat, dimulai dari sudut
  -90 derajat. Isi tiap kartu: nama anggota Inter 15px bold warna on-surface,
  lalu program studi dan asal daerah dalam monospace 9.5px huruf besar warna
  on-surface-muted.
- Konektor dari pusat ke tiap cabang berupa garis putus-putus emas pola 5 4
  opasitas 50%, diberi label nomor 01 sampai 05 dalam monospace emas 9px pada
  62% panjang garis.

Blok kedua — grid card-member auto-fit minimum 255px, gap 24px. Tiap kartu:
baris kepala berisi nomor 01 dalam kotak berborder emas + nama anggota dalam
title-md, dipisah garis hairline. Lalu empat pasangan key-value (Asal Daerah,
Program Studi, Fakultas, Hobi) dengan key label-micro dan value body-sm. Di
dasar kartu, dipisah garis putus-putus emas, satu pasangan "Fun Fact" dengan
value miring warna primary-bright.

Interaksi: kartu cabang di mind map dapat diklik dan dapat difokus keyboard;
saat aktif, kartu anggota terkait naik 3px dan border-nya berubah ke
primary-bright.

Maksimal lima anggota. Jangan: radius sudut, avatar bulat, ikon berwarna.
```

### 04 · Resume — "Materi PKKMB"

Daftar kartu materi, satu kartu per materi, disusun vertikal. Tiap
`card-resume` punya tiga lapis:

1. **Kepala** — nomor besar Playfair emas, judul materi `headline-md`, lalu
   pemateri dan tanggal `label-caps` rata kanan. Dipisah garis emas 2px.
2. **Badan dua kolom** — "Poin Utama Materi" di kiri, "Hal yang Dipelajari" di
   kanan. Keduanya daftar dengan bullet em-dash emas dan garis penanda vertikal
   emas di sisi kiri blok.
3. **Kesimpulan** — `callout-conclusion` selebar penuh di dasar kartu.

Jumlah kartu mengikuti jumlah materi; tidak ada pagination di layar.

**Prompt**

```text
Desain section 04 RESUME untuk landing page satu halaman, ikuti DESIGN.md.

Section header: eyebrow-badge "04" + "RESUME" dalam label-eyebrow warna primary,
judul "Materi PKKMB" dalam headline-lg, lalu satu baris body-sm warna
on-surface-muted: "Rangkuman tiap materi: poin utama, hal yang dipelajari, dan
kesimpulan."

Isi: daftar card-resume vertikal, gap 24px, satu kartu per materi. Buat empat
kartu contoh. Tiap kartu berlatar surface-raised, border 2px outline, sudut 90
derajat, bayangan offset keras 8px 8px 0 emas 13%, padding 24px, dan tersusun
tiga lapis:

1. Kepala — nomor materi "01" dalam Playfair 2rem bold warna primary, di
   sampingnya judul materi dalam headline-md warna on-surface yang mengisi ruang
   sisa, lalu blok meta rata kanan berisi dua baris label-caps warna
   on-surface-muted: nama pemateri dan tanggal. Dipisah garis emas 2px di
   bawahnya.
2. Badan — grid 2 kolom sama lebar, gap 24px.
   Kolom kiri berlabel "POIN UTAMA MATERI", kolom kanan berlabel "HAL YANG
   DIPELAJARI", keduanya dalam label-caps. Tiap kolom punya garis penanda
   vertikal emas 2px di sisi kiri dengan padding-left 14px. Isi berupa daftar
   body-sm warna on-surface-dim dengan bullet berupa em-dash emas, bukan titik.
3. Kesimpulan — callout-conclusion selebar penuh di dasar kartu: latar emas 6%,
   border hairline emas, label "KESIMPULAN" dalam label-caps, lalu satu
   paragraf body-sm warna primary-bright.

Tanpa pagination, tanpa accordion, tanpa tab. Semua kartu terlihat sekaligus.
Jangan: radius sudut, bullet titik, bayangan blur.
```

### 05 · Pengalaman — "Organisasi & Kepanitiaan"

Timeline vertikal. Tiap entri: periode (`label-caps` emas), peran
(`headline-sm`), organisasi, lalu deskripsi satu paragraf.

**Blok ini opsional.** Kalau datanya kosong, seluruh section beserta link
navigasinya harus dihapus dari DOM — bukan disembunyikan — supaya tidak
meninggalkan ruang kosong atau halaman kosong saat dicetak.

**Prompt**

```text
Desain section 05 PENGALAMAN untuk landing page satu halaman, ikuti DESIGN.md.

Section header: eyebrow-badge "05" + "PENGALAMAN" dalam label-eyebrow warna
primary, judul "Organisasi & Kepanitiaan" dalam headline-lg, tanpa baris
deskripsi.

Isi: timeline vertikal, bukan kartu. Satu garis emas 28% opasitas setebal 2px
membentang di sisi kiri, isi diberi padding-left 32px. Buat tiga entri.

Tiap entri:
- Kotak penanda emas padat 12px persegi yang memotong garis vertikal, diberi
  border 2px sewarna surface supaya seperti melubangi garis. Posisi sejajar
  dengan baris pertama entri.
- Periode dalam label-caps warna primary, contoh "2024 — 2025".
- Peran dalam headline-sm warna on-surface.
- Nama organisasi dalam body-sm weight 400 warna on-surface-dim.
- Deskripsi satu paragraf body-sm warna on-surface-muted.

Antar entri dipisah garis putus-putus 1px emas 14%; entri terakhir tanpa garis.

Penanda timeline harus persegi, bukan bulat. Jangan: radius sudut, ikon,
foto, logo organisasi.
```

### Penutup

Garis emas 2px di atas. Grid dua kolom asimetris: kiri berisi eyebrow
`— PENUTUP`, nama lengkap dalam `display-lg`, dan satu baris
`prodi · fakultas · kampus`. Kanan berisi `panel-file` dengan nama berkas
pengumpulan dan batas akhir, plus satu `button-ghost` "Unduh PDF". Di paling
bawah, garis hairline dan satu baris keterangan tugas dalam `label-micro`.

**Prompt**

```text
Desain section PENUTUP untuk landing page satu halaman, ikuti DESIGN.md.

Garis emas primary 2px membentang penuh di tepi atas section. Padding tepi 80px,
lebar isi maksimal 1320px terpusat.

Grid 2 kolom 1.4fr / 0.8fr, align-items start, gap 56px.

Kolom kiri:
- eyebrow-badge berisi tanda em-dash, diikuti teks "PENUTUP" dalam label-eyebrow
  warna primary.
- Nama "[Nama Lengkap]" dalam display-lg dengan gradien on-surface ke primary
  yang di-clip ke teks.
- Satu baris label-caps warna on-surface-muted: "[PROGRAM STUDI] · [FAKULTAS] ·
  TELKOM UNIVERSITY".

Kolom kanan — panel-file berlatar surface-raised, border hairline outline,
padding 24px, sudut 90 derajat:
- label "BERKAS PENGUMPULAN" dalam label-caps, lalu nama berkas dalam mono-md
  warna primary-bright: "TelUtizen StarterBook_[Nama]_[Gugus].pdf".
- label "BATAS AKHIR" dalam label-caps, lalu "11 September 2026 · 23.59 WIB"
  dalam mono-md.
- Satu button-ghost selebar penuh bertulisan "Unduh PDF" di dasar panel.

Paling bawah section: garis hairline outline, lalu satu baris label-micro warna
on-surface-muted berisi keterangan tugas.

Jangan: radius sudut, ikon media sosial, form kontak, newsletter, tombol emas
padat kedua.
```

## User Flow

```
                          ┌─────────────────────┐
                          │  Masuk ke halaman   │
                          └──────────┬──────────┘
                                     v
                          ┌─────────────────────┐
                          │  00 HERO            │
                          │  nama · 3 kata ·    │
                          │  identitas · foto   │
                          └──┬───────────────┬──┘
              "Mulai baca ↓" │               │ "Unduh PDF"
                             v               v
                 ┌───────────────────┐   ┌──────────────────┐
                 │ 01 PROFIL DIRI    │   │ window.print()   │
                 └─────────┬─────────┘   │ -> PDF A4 gelap  │
                           v             └──────────────────┘
                 ┌───────────────────┐            ^
                 │ 02 SWOT (2x2)     │            │
                 └─────────┬─────────┘            │
                           v                      │
                 ┌───────────────────┐            │
                 │ 03 MIND OF US     │            │
                 │  mind map (SVG)   │            │
                 └─────────┬─────────┘            │
                  klik node │  (sorot + scroll)   │
                           v                      │
                 ┌───────────────────┐            │
                 │  kartu anggota    │            │
                 └─────────┬─────────┘            │
                           v                      │
                 ┌───────────────────┐            │
                 │ 04 RESUME MATERI  │            │
                 └─────────┬─────────┘            │
                           v                      │
                 ┌───────────────────┐            │
                 │ 05 PENGALAMAN     │  opsional  │
                 └─────────┬─────────┘            │
                           v                      │
                 ┌───────────────────┐            │
                 │ PENUTUP           ├────────────┘
                 │ nama berkas +     │  "Unduh PDF"
                 │ batas akhir       │
                 └───────────────────┘

  Navbar sticky  ──►  anchor langsung ke section mana pun, kapan pun.
                      Link aktif mengikuti posisi scroll.
```

Tiga jalur yang harus selalu tersedia:

1. **Baca berurutan.** Scroll dari sampul sampai penutup tanpa klik apa pun.
2. **Lompat langsung.** Navbar sticky → anchor ke section. Selalu bisa diakses
   karena navbar tidak pernah menghilang saat scroll.
3. **Ambil hasil.** Tombol "Unduh PDF" muncul tiga kali — di navbar, di sampul,
   dan di penutup — supaya jalur keluar tersedia di awal, tengah, dan akhir.

Tidak ada modal, tidak ada tab, tidak ada accordion, tidak ada halaman kedua.
Semua isi terlihat tanpa interaksi; interaksi hanya mempercepat, tidak pernah
menjadi syarat untuk membaca.

## Motion

Gerak dijaga minimal dan tegas — tanpa easing yang memantul, tanpa parallax.

| Kejadian | Gerak | Durasi |
|---|---|---|
| Blok masuk viewport | translateY 18px → 0, opacity 0 → 1 | 600ms, `cubic-bezier(.22,1,.36,1)` |
| Hover tombol / kartu bershadow | geser −2px −2px, offset bayangan naik | 120ms ease |
| Aktif (pressed) | geser +2px +2px, bayangan menyusut | 120ms ease |
| Garis bawah link nav | width 0 → 100% | 220ms ease |
| Border kartu anggota jadi aktif | warna border + translateY −3px | 200ms ease |

Animasi masuk berjalan sekali per elemen lalu berhenti diobservasi. Wajib
dinonaktifkan penuh saat `prefers-reduced-motion: reduce` dan saat mode cetak.

## Responsive

| Breakpoint | Perubahan |
|---|---|
| ≥ 1000px | tata letak penuh seperti dijelaskan di atas |
| < 1000px | sampul dan penutup jadi satu kolom; badan kartu resume jadi satu kolom; foto dibatasi 320px |
| < 860px | deretan link navbar disembunyikan (tidak diganti hamburger) |
| < 720px | grid profil dan SWOT jadi satu kolom; meta resume rata kiri; penanda SCROLL dihilangkan |

Mind map tetap satu SVG responsif dengan `viewBox` tetap dan lebar 100% — tidak
pernah discroll horizontal, tidak pernah diganti gambar statis.

## Print Target

Halaman ini punya kewajiban kedua: menjadi **PDF A4 satu berkas** untuk diunggah
ke LMS. Aturan yang mengikat desain:

- Tema gelap dipertahankan di PDF. `@page { size: A4; margin: 0 }` supaya latar
  gelap penuh sampai tepi kertas; jarak tepi disimulasikan lewat padding tiap
  blok halaman (16mm atas/bawah, 14mm samping).
- Semua bayangan, animasi, dan transisi dimatikan saat cetak.
- Navbar dan semua tombol disembunyikan saat cetak.
- Setiap kartu wajib `break-inside: avoid`. Kartu materi resume dikelompokkan
  maksimal **dua per halaman**.
- Section yang tumpah ke halaman kedua wajib punya kop berjalan sendiri, supaya
  halaman lanjutan tetap punya konteks dan margin atas.
- Setiap section utama dimulai di halaman baru (`break-before: page`).

Konsekuensi desain: **jangan merancang elemen yang lebih tinggi dari satu
halaman A4 dan tidak bisa dipotong.** Kalau sebuah blok berpotensi melebihi
214mm, ia harus bisa dibagi menjadi beberapa kelompok kartu.
## Content Constraints

Batasan ini berasal dari ketentuan tugas, bukan dari selera desain. Layout wajib
tetap rapi pada nilai maksimumnya.

| Isi | Batas |
|---|---|
| Deskripsi diri | maksimal 5 kalimat |
| Kata kunci diri | tepat 3 kata |
| Anggota kelompok di mind map | maksimal 5 orang |
| Field per anggota | 6 (nama, asal daerah, prodi, fakultas, hobi, fun fact) |
| Item per kuadran SWOT | 3 (agar satu kuadran pas dalam satu halaman cetak) |
| Kartu materi per halaman PDF | 2 |
| Pengalaman organisasi | opsional, boleh kosong |
| Nama berkas | `TelUtizen StarterBook_Nama_Gugus` |

Teks pada mind map dipotong dengan elipsis di ambang tertentu (nama 22 karakter,
prodi 30, baris identitas 32–34) supaya kartu SVG tidak pernah meluber.

## Accessibility

- Kontras minimum WCAG AA untuk seluruh pasangan warna teks/latar. Pasangan
  yang sudah diverifikasi: `on-surface` 18:1, `on-surface-dim` 9,8:1,
  `on-surface-muted` 5,5:1, `primary` 8:1 — semuanya di atas `surface`.
- Fokus keyboard memakai outline `primary-bright` 2px dengan offset 3px. Jangan
  hilangkan outline fokus.
- Node mind map adalah elemen interaktif: butuh `tabindex`, `role`, dan
  `aria-label` yang menyebut nama anggota.
- Link navigasi aktif menandai dirinya dengan `aria-current`, bukan hanya warna.
- Foto wajib punya `alt` deskriptif. Kalau foto belum ada, tampilkan placeholder
  bertulisan jelas dengan rasio 3:4 yang sama, bukan kotak kosong.
- Warna tidak pernah menjadi satu-satunya pembawa makna: kuadran SWOT punya
  huruf S/W/O/T, bukan hanya warna border.

## Cara Pakai File Ini

Simpan di root proyek sebagai `DESIGN.md`.

- **Di Stitch** — impor lewat menu design rules, lalu jalankan prompt siap tempel
  di bawah tiap subsection `Page Flow`, satu section per prompt, berurutan dari
  00 sampai Penutup. Front matter yang mengunci token; prosa yang menjaga
  niatnya. Jangan meminta seluruh halaman dalam satu prompt.
- **Di agen coding** (Claude Code, Cursor, Copilot) — rujuk dari file konfigurasi
  agen supaya token dipakai konsisten di seluruh repo.
- **Validasi** — jalankan linter resmi untuk memeriksa referensi token, kontras
  WCAG, dan urutan section:

```bash
npx @google/design.md lint DESIGN.md
```

Bagian `Page Flow` dan `User Flow` bukan bagian dari spesifikasi resmi
DESIGN.md; keduanya heading tambahan yang ditoleransi dan sengaja diletakkan
setelah `Do's and Don'ts` agar urutan section baku tetap valid.

