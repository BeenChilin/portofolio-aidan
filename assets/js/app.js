/* ==========================================================================
   TELUTIZEN STARTER BOOK — RENDERER
   Mengubah isi assets/js/data.js menjadi halaman. Tidak perlu diedit
   kecuali kamu ingin mengubah struktur tampilan.
   ========================================================================== */
(function () {
  'use strict';

  const D = window.DATA || DATA;
  const IS_PRINT = new URLSearchParams(location.search).get('print') === '1';

  /* ------------------------------ util ------------------------------ */
  const $ = (s) => document.querySelector(s);
  const esc = (v) =>
    String(v == null ? '' : v).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
    }[c]));
  const cut = (v, n) => {
    const s = String(v == null ? '' : v).trim();
    return s.length > n ? s.slice(0, n - 1).trimEnd() + '…' : s;
  };
  const pad2 = (n) => String(n).padStart(2, '0');
  const set = (sel, html) => { const n = $(sel); if (n) n.innerHTML = html; };

  /* ------------------------- 00 · HERO ------------------------- */
  function renderHero() {
    const p = D.profil;
    $('#navName').textContent = p.namaLengkap;
    $('#heroTahun').textContent = D.meta.tahun;
    $('#heroNama').textContent = p.namaLengkap;
    document.title = p.namaLengkap + ' — TelUtizen Starter Book ' + D.meta.tahun;

    set('#heroTigaKata', (p.tigaKata || []).map((k) => `<li>${esc(k)}</li>`).join(''));

    const meta = [
      ['NIM', p.nim],
      ['Kelompok / Gugus', p.kelompok],
      ['Program Studi', p.prodi],
      ['Fakultas', p.fakultas],
      ['Asal Daerah', p.asalDaerah],
      ['Kegiatan', D.meta.acara + ' ' + D.meta.tahun],
    ];
    set('#heroMeta', meta.map(([k, v]) =>
      `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join(''));

    const img = $('#heroFoto');
    const frame = img.closest('.frame');
    $('#heroFotoCap').textContent = 'Foto formal · ' + p.namaLengkap;
    $('#heroBarKampus').textContent = D.meta.kampus;
    $('#heroBarAcara').textContent = D.meta.acara + ' ' + D.meta.tahun;
    $('#heroBarFile').textContent = fileName();
    if (p.foto) {
      img.src = p.foto;
      img.alt = 'Foto formal ' + p.namaLengkap;
      img.addEventListener('error', () => showFotoPlaceholder(frame, img), { once: true });
    } else {
      showFotoPlaceholder(frame, img);
    }
  }

  function showFotoPlaceholder(frame, img) {
    img.remove();
    const ph = document.createElement('p');
    ph.className = 'frame__ph';
    ph.innerHTML = 'Foto belum ada<br><br>Simpan foto formal kamu di<br>' +
      '<strong>assets/img/foto-profil.jpg</strong>';
    frame.insertBefore(ph, frame.firstChild);
  }
  /* ------------------------- 01 · PROFIL ------------------------- */
  function renderProfil() {
    const p = D.profil;
    set('#profilDeskripsi',
      '<ol>' + (p.deskripsi || []).slice(0, 5)
        .map((s) => `<li><span>${esc(s)}</span></li>`).join('') + '</ol>');
    set('#profilHobi', (p.hobi || []).map((h) => `<li>${esc(h)}</li>`).join(''));
    $('#profilFunFact').textContent = p.funFact;
    $('#profilHarapan').textContent = p.harapan;

    const ident = [
      ['Nama Lengkap', p.namaLengkap],
      ['NIM / No. Registrasi', p.nim],
      ['Kelompok / Gugus', p.kelompok],
      ['Program Studi', p.prodi],
      ['Fakultas', p.fakultas],
      ['Asal Daerah', p.asalDaerah],
    ];
    set('#profilIdentitas', ident.map(([k, v]) =>
      `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join(''));
  }

  /* ------------------------- 02 · SWOT ------------------------- */
  const SWOT_DEF = [
    ['strength', 'S', 'Strength', 'Potensi atau keunggulan yang dimiliki', 's'],
    ['weakness', 'W', 'Weakness', 'Hal yang masih perlu dikembangkan', 'w'],
    ['opportunity', 'O', 'Opportunity', 'Peluang untuk mengembangkan potensi diri', 'o'],
    ['threat', 'T', 'Threat', 'Tantangan yang berpotensi menghambat', 't'],
  ];

  function renderSwot() {
    const html = SWOT_DEF.map(([key, ltr, title, desc, mod]) => {
      const items = (D.swot && D.swot[key]) || [];
      return `<article class="sw sw--${mod}" data-key="${ltr}">
        <div class="sw__head">
          <span class="sw__key">${ltr}</span>
          <h3 class="sw__title">${esc(title)}</h3>
        </div>
        <p class="label" style="margin:-.5rem 0 1rem">${esc(desc)}</p>
        <ul class="sw__list">${items.map((it) =>
          `<li>
             <p class="sw__itemTitle">${esc(it.judul)}</p>
             <p class="sw__itemBody">${esc(it.isi)}</p>
           </li>`).join('')}</ul>
      </article>`;
    }).join('');
    set('#swotGrid', html);
  }
  /* ------------------------- 03 · MIND OF US -------------------------
     Layar memakai susunan melebar; PDF memakai susunan tegak supaya
     mind map mengisi satu halaman A4 secara penuh. */
  const MM = IS_PRINT
    ? { W: 1000, H: 1030, CX: 500, CY: 590, RX: 350, RY: 450 }
    : { W: 1000, H: 690, CX: 500, CY: 345, RX: 350, RY: 250 };
  const CORE_W = 360, CORE_H = 200, NODE_W = 200, NODE_H = 74;

  function renderMindmap() {
    const svg = $('#mindmap');
    const p = D.profil;
    const teman = (D.teman || []).slice(0, 5);
    const n = teman.length;
    if (!n) { const w = $('.mapwrap'); if (w) w.remove(); return; }

    const CX = MM.CX, CY = MM.CY;
    svg.setAttribute('viewBox', `0 0 ${MM.W} ${MM.H}`);

    const pos = teman.map((_, i) => {
      const a = (-90 + i * (360 / n)) * Math.PI / 180;
      return { x: CX + MM.RX * Math.cos(a), y: CY + MM.RY * Math.sin(a) };
    });

    let s = '';

    // 1. Garis penghubung + nomor cabang
    pos.forEach((q, i) => {
      s += `<line class="mm-link" x1="${CX}" y1="${CY}" x2="${q.x.toFixed(1)}" y2="${q.y.toFixed(1)}"/>`;
      const lx = CX + (q.x - CX) * 0.62, ly = CY + (q.y - CY) * 0.62;
      s += `<text class="mm-num" x="${lx.toFixed(1)}" y="${ly.toFixed(1)}"
              text-anchor="middle" dy="-5">0${i + 1}</text>`;
    });

    // 2. Kartu pusat = identitas diri
    const coreX = CX - CORE_W / 2, coreY = CY - CORE_H / 2;
    const coreLines = [
      'Asal · ' + cut(p.asalDaerah, 34),
      'Prodi · ' + cut(p.prodi, 34),
      'Fakultas · ' + cut(p.fakultas, 32),
      'Hobi · ' + cut((p.hobi || []).join(', '), 34),
      'Fun fact · ' + cut(p.funFact, 32),
    ];
    s += `<g class="mm-core">
      <rect x="${coreX}" y="${coreY}" width="${CORE_W}" height="${CORE_H}"/>
      <text class="mm-num" x="${CX}" y="${coreY + 24}" text-anchor="middle">IDENTITAS DIRI</text>
      <text class="mm-coreName" x="${CX}" y="${coreY + 60}" text-anchor="middle">${esc(cut(p.namaLengkap, 26))}</text>
      ${coreLines.map((t, i) =>
        `<text class="mm-coreLine" x="${CX}" y="${coreY + 92 + i * 19}" text-anchor="middle">${esc(t)}</text>`
      ).join('')}
    </g>`;

    // 3. Kartu cabang = anggota kelompok
    teman.forEach((t, i) => {
      const q = pos[i];
      const x = q.x - NODE_W / 2, y = q.y - NODE_H / 2;
      s += `<g class="mm-node" data-i="${i}" tabindex="0" role="link"
              aria-label="Lihat profil ${esc(t.nama)}">
        <rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${NODE_W}" height="${NODE_H}"/>
        <text class="mm-name" x="${q.x.toFixed(1)}" y="${(q.y - 10).toFixed(1)}"
          text-anchor="middle">${esc(cut(t.nama, 22))}</text>
        <text class="mm-sub" x="${q.x.toFixed(1)}" y="${(q.y + 8).toFixed(1)}"
          text-anchor="middle">${esc(cut(t.prodi, 30)).toUpperCase()}</text>
        <text class="mm-sub" x="${q.x.toFixed(1)}" y="${(q.y + 24).toFixed(1)}"
          text-anchor="middle">${esc(cut(t.asalDaerah, 30)).toUpperCase()}</text>
      </g>`;
    });

    svg.innerHTML = s;
  }
  /* Kartu detail teman — memuat 6 field wajib sesuai ketentuan */
  function renderTeman() {
    const teman = (D.teman || []).slice(0, 5);
    set('#temanGrid', teman.map((t, i) => `
      <article class="tm" id="tm-${i}" data-i="${i}">
        <div class="tm__top">
          <span class="tm__num">${pad2(i + 1)}</span>
          <h3 class="tm__nama">${esc(t.nama)}</h3>
        </div>
        <dl>
          <div><dt>Asal Daerah</dt><dd>${esc(t.asalDaerah)}</dd></div>
          <div><dt>Program Studi</dt><dd>${esc(t.prodi)}</dd></div>
          <div><dt>Fakultas</dt><dd>${esc(t.fakultas)}</dd></div>
          <div><dt>Hobi</dt><dd>${esc(t.hobi)}</dd></div>
        </dl>
        <dl class="tm__fun"><div><dt>Fun Fact</dt><dd>${esc(t.funFact)}</dd></div></dl>
      </article>`).join(''));
  }

  /* Klik / fokus node mind map → sorot kartu detail yang bersangkutan */
  function wireMindmap() {
    const nodes = document.querySelectorAll('.mm-node');
    nodes.forEach((node) => {
      const go = () => {
        const i = node.dataset.i;
        document.querySelectorAll('.tm.is-active').forEach((c) => c.classList.remove('is-active'));
        nodes.forEach((o) => o.classList.remove('is-active'));
        node.classList.add('is-active');
        const card = document.getElementById('tm-' + i);
        if (!card) return;
        card.classList.add('is-active');
        card.scrollIntoView({ behavior: IS_PRINT ? 'auto' : 'smooth', block: 'center' });
      };
      node.addEventListener('click', go);
      node.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); }
      });
    });
  }

  /* ------------------------- 04 · RESUME ------------------------- */
  const RESUME_PER_PAGE = 2; // maksimum kartu materi per halaman PDF

  function resumeCard(r, i) {
    return `
      <article class="rs">
        <div class="rs__top">
          <span class="rs__num">${pad2(i + 1)}</span>
          <h3 class="rs__judul">${esc(r.judul)}</h3>
          <p class="rs__meta"><span>${esc(r.pemateri)}</span><span>${esc(r.tanggal)}</span></p>
        </div>
        <div class="rs__body">
          <div class="rs__block">
            <p class="label">Poin Utama Materi</p>
            <ul>${(r.poinUtama || []).map((x) => `<li><span>${esc(x)}</span></li>`).join('')}</ul>
          </div>
          <div class="rs__block">
            <p class="label">Hal yang Dipelajari</p>
            <ul>${(r.dipelajari || []).map((x) => `<li><span>${esc(x)}</span></li>`).join('')}</ul>
          </div>
          <div class="rs__concl">
            <p class="label">Kesimpulan</p>
            <p>${esc(r.kesimpulan)}</p>
          </div>
        </div>
      </article>`;
  }

  function renderResume() {
    const list = D.resume || [];
    let html = '';
    for (let i = 0; i < list.length; i += RESUME_PER_PAGE) {
      html += '<div class="pagegroup">' +
        list.slice(i, i + RESUME_PER_PAGE).map((r, j) => resumeCard(r, i + j)).join('') +
        '</div>';
    }
    set('#resumeList', html);
  }
  /* ------------------------- 05 · PENGALAMAN (opsional) ------------------------- */
  function renderPengalaman() {
    const list = D.pengalaman || [];
    if (!list.length) {
      const sec = $('#pengalaman'); if (sec) sec.remove();
      const nav = $('#navPengalaman'); if (nav) nav.remove();
      return;
    }
    set('#pengalamanList', list.map((e) => `
      <article class="tl">
        <p class="tl__periode">${esc(e.periode)}</p>
        <h3 class="tl__peran">${esc(e.peran)}</h3>
        <p class="tl__org">${esc(e.organisasi)}</p>
        <p class="tl__desc">${esc(e.deskripsi)}</p>
      </article>`).join(''));
  }

  /* ------------------------- FOOTER ------------------------- */
  function slug(v) {
    return String(v == null ? '' : v)
      .replace(/[\[\]]/g, '')
      .replace(/[\\/:*?"<>|]+/g, '-')
      .replace(/\s+/g, ' ')
      .replace(/^[\s-]+|[\s-]+$/g, '') || '—';
  }
  function fileName() {
    const p = D.profil;
    return 'TelUtizen StarterBook_' + slug(p.namaLengkap) + '_' + slug(p.kelompok) + '.pdf';
  }

  function renderFooter() {
    const p = D.profil;
    $('#footNama').textContent = p.namaLengkap;
    $('#footSub').textContent =
      [p.prodi, p.fakultas, D.meta.kampus].filter(Boolean).join(' · ');
    $('#footFile').textContent = fileName();
    $('#footDeadline').textContent = D.meta.deadline;
  }

  /* ------------------------- INTERAKSI HALAMAN ------------------------- */
  function wireNav() {
    const links = Array.from(document.querySelectorAll('.nav__links a'));
    const secs = links
      .map((a) => document.querySelector(a.getAttribute('href')))
      .filter(Boolean);
    if (!('IntersectionObserver' in window) || !secs.length) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        links.forEach((a) => a.removeAttribute('aria-current'));
        const hit = links.find((a) => a.getAttribute('href') === '#' + en.target.id);
        if (hit) hit.setAttribute('aria-current', 'true');
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    secs.forEach((s) => io.observe(s));
  }

  function wireReveal() {
    if (IS_PRINT || !('IntersectionObserver' in window)) return;
    const targets = document.querySelectorAll('.sec__head, .panel, .sw, .rs, .tm, .tl, .mapwrap');
    targets.forEach((t) => t.classList.add('reveal'));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        en.target.classList.add('is-in');
        io.unobserve(en.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    targets.forEach((t) => io.observe(t));
  }

  function wirePrint() {
    ['#btnPrint', '#btnPrint2', '#btnPrint3'].forEach((sel) => {
      const b = $(sel);
      if (b) b.addEventListener('click', () => window.print());
    });
  }
  /* ------------------------- BOOT ------------------------- */
  function boot() {
    if (IS_PRINT) document.documentElement.classList.add('is-printing');
    renderHero();
    renderProfil();
    renderSwot();
    renderMindmap();
    renderTeman();
    renderResume();
    renderPengalaman();
    renderFooter();
    wireMindmap();
    wireNav();
    wireReveal();
    wirePrint();
    document.documentElement.classList.add('is-ready');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }





})();
