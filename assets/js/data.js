/* ==========================================================================
   TELUTIZEN STARTER BOOK — SUMBER DATA TUNGGAL
   --------------------------------------------------------------------------
   HANYA FILE INI yang perlu kamu edit untuk mengisi portofolio.
   Ganti semua teks di dalam tanda [ ... ] dengan data aslimu.
   Jangan hapus tanda kutip, koma, kurung kurawal, atau kurung siku struktur.
   ========================================================================== */

const DATA = {
  /* ---- Identitas dokumen (dipakai di header, footer & nama file PDF) ---- */
  meta: {
    tahun: "2026",
    acara: "PKKMB Universitas Telkom",
    kampus: "Telkom University",
    deadline: "11 September 2026 · 23.59 WIB",
  },

  /* ======================================================================
     1. PROFIL DIRI
     ====================================================================== */
  profil: {
    namaLengkap: "[Nama Lengkap Kamu]",
    nim: "[1234567890]",
    kelompok: "[Kelompok 00 / Gugus 00]",
    prodi: "[S1 Program Studi]",
    fakultas: "[Fakultas ...]",
    asalDaerah: "[Kota, Provinsi]",

    /* Foto formal / semi formal. Taruh file di assets/img/ lalu tulis
       nama filenya di sini. Rasio terbaik 3:4 (potret). */
    foto: "assets/img/foto-profil.jpg",

    /* Deskripsi singkat — MAKSIMAL 5 KALIMAT (ketentuan buku penugasan).
       Satu baris di bawah ini = satu kalimat. */
    deskripsi: [
      "[Kalimat 1 — siapa kamu dan sedang menempuh studi apa.]",
      "[Kalimat 2 — bidang yang paling kamu minati dan alasannya.]",
      "[Kalimat 3 — bagaimana caramu biasanya belajar atau bekerja.]",
      "[Kalimat 4 — hal yang kamu bawa ketika bekerja dalam tim.]",
      "[Kalimat 5 — arah atau tujuan yang ingin kamu capai.]",
    ],

    /* Tiga kata yang paling menggambarkan diri */
    tigaKata: ["[Kata Satu]", "[Kata Dua]", "[Kata Tiga]"],

    hobi: ["[Hobi 1]", "[Hobi 2]", "[Hobi 3]", "[Hobi 4]"],

    funFact: "[Satu hal unik tentang kamu yang jarang diketahui orang lain.]",

    harapan:
      "[Harapan kamu selama menjadi mahasiswa Telkom University — apa yang " +
      "ingin kamu pelajari, capai, dan kontribusikan selama masa studi.]",
  },

  /* ======================================================================
     2. ANALISIS DIRI (SWOT)
     Tambah atau kurangi butir sesuai kebutuhan.
     ====================================================================== */
  swot: {
    strength: [
      { judul: "[Keunggulan 1]", isi: "[Jelaskan singkat kenapa ini jadi kekuatanmu.]" },
      { judul: "[Keunggulan 2]", isi: "[Jelaskan singkat, sertakan bukti kecil bila ada.]" },
      { judul: "[Keunggulan 3]", isi: "[Jelaskan singkat.]" },
    ],
    weakness: [
      { judul: "[Kelemahan 1]", isi: "[Apa dampaknya & langkah yang sedang kamu ambil.]" },
      { judul: "[Kelemahan 2]", isi: "[Jujur tapi tetap disertai rencana perbaikan.]" },
      { judul: "[Kelemahan 3]", isi: "[Jelaskan singkat.]" },
    ],
    opportunity: [
      { judul: "[Peluang 1]", isi: "[Peluang dari kampus, komunitas, atau UKM.]" },
      { judul: "[Peluang 2]", isi: "[Program, lomba, atau relasi yang bisa dimanfaatkan.]" },
      { judul: "[Peluang 3]", isi: "[Jelaskan singkat.]" },
    ],
    threat: [
      { judul: "[Tantangan 1]", isi: "[Hambatan yang berpotensi menghambat pengembangan diri.]" },
      { judul: "[Tantangan 2]", isi: "[Sertakan cara kamu mengantisipasinya.]" },
      { judul: "[Tantangan 3]", isi: "[Jelaskan singkat.]" },
    ],
  },

  /* ======================================================================
     3. MIND OF US — MIND MAP TEMAN KELOMPOK
     Pusat = identitas diri. Cabang = MAKSIMAL 5 anggota kelompok.
     Kalau anggotamu kurang dari 5, hapus blok yang tidak dipakai —
     mind map akan menyesuaikan bentuknya secara otomatis.
     ====================================================================== */
  teman: [
    {
      nama: "[Nama Teman 1]",
      asalDaerah: "[Kota, Provinsi]",
      prodi: "[S1 Program Studi]",
      fakultas: "[Fakultas ...]",
      hobi: "[Hobi utama]",
      funFact: "[Fun fact tentang dia.]",
      foto: "",
    },
    {
      nama: "[Nama Teman 2]",
      asalDaerah: "[Kota, Provinsi]",
      prodi: "[S1 Program Studi]",
      fakultas: "[Fakultas ...]",
      hobi: "[Hobi utama]",
      funFact: "[Fun fact tentang dia.]",
      foto: "",
    },
    {
      nama: "[Nama Teman 3]",
      asalDaerah: "[Kota, Provinsi]",
      prodi: "[S1 Program Studi]",
      fakultas: "[Fakultas ...]",
      hobi: "[Hobi utama]",
      funFact: "[Fun fact tentang dia.]",
      foto: "",
    },
    {
      nama: "[Nama Teman 4]",
      asalDaerah: "[Kota, Provinsi]",
      prodi: "[S1 Program Studi]",
      fakultas: "[Fakultas ...]",
      hobi: "[Hobi utama]",
      funFact: "[Fun fact tentang dia.]",
      foto: "",
    },
    {
      nama: "[Nama Teman 5]",
      asalDaerah: "[Kota, Provinsi]",
      prodi: "[S1 Program Studi]",
      fakultas: "[Fakultas ...]",
      hobi: "[Hobi utama]",
      funFact: "[Fun fact tentang dia.]",
      foto: "",
    },
  ],

  /* ======================================================================
     4. RESUME MATERI PKKMB
     Satu blok = satu materi. Tiap blok WAJIB memuat tiga hal sesuai
     ketentuan: Poin Utama, Hal yang Dipelajari, dan Kesimpulan.
     Isi bagian ini setelah seluruh rangkaian PKKMB & UKM Fair selesai.
     Duplikat blok di bawah untuk menambah materi baru.
     ====================================================================== */
  resume: [
    {
      judul: "[Judul Materi 1]",
      pemateri: "[Nama Pemateri / Narasumber]",
      tanggal: "[Hari, Tanggal]",
      poinUtama: [
        "[Gagasan utama yang disampaikan pemateri.]",
        "[Poin penting kedua.]",
        "[Poin penting ketiga.]",
      ],
      dipelajari: [
        "[Pengetahuan atau hal baru yang kamu dapat.]",
        "[Hal baru lainnya, boleh berupa keterampilan atau sudut pandang.]",
      ],
      kesimpulan:
        "[Kesimpulan singkat berdasarkan materi ini, ditulis dengan bahasamu sendiri.]",
    },
    {
      judul: "[Judul Materi 2]",
      pemateri: "[Nama Pemateri / Narasumber]",
      tanggal: "[Hari, Tanggal]",
      poinUtama: ["[Gagasan utama.]", "[Poin penting kedua.]"],
      dipelajari: ["[Hal baru yang kamu pelajari.]"],
      kesimpulan: "[Kesimpulan singkat materi ini.]",
    },
    {
      judul: "[Judul Materi 3]",
      pemateri: "[Nama Pemateri / Narasumber]",
      tanggal: "[Hari, Tanggal]",
      poinUtama: ["[Gagasan utama.]", "[Poin penting kedua.]"],
      dipelajari: ["[Hal baru yang kamu pelajari.]"],
      kesimpulan: "[Kesimpulan singkat materi ini.]",
    },
    {
      judul: "[UKM Fair]",
      pemateri: "[—]",
      tanggal: "[Hari, Tanggal]",
      poinUtama: ["[Apa yang kamu amati di UKM Fair.]"],
      dipelajari: ["[UKM yang menarik minatmu dan alasannya.]"],
      kesimpulan: "[Kesimpulan dan rencana keikutsertaanmu.]",
    },
  ],

  /* ======================================================================
     5. PENGALAMAN (OPSIONAL)
     Organisasi, kepanitiaan, atau pengalaman relevan lainnya.
     Kalau tidak ada, kosongkan jadi:  pengalaman: [],
     Section-nya otomatis hilang dari halaman & PDF.
     ====================================================================== */
  pengalaman: [
    {
      peran: "[Jabatan / Peran]",
      organisasi: "[Nama Organisasi / Kegiatan]",
      periode: "[2023 — 2024]",
      deskripsi: "[Apa yang kamu kerjakan dan hasil yang dicapai.]",
    },
    {
      peran: "[Jabatan / Peran]",
      organisasi: "[Nama Kepanitiaan]",
      periode: "[2024]",
      deskripsi: "[Apa yang kamu kerjakan dan hasil yang dicapai.]",
    },
  ],
};
