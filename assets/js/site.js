/* =========================================================
   HALAMAN PUBLIK
   ========================================================= */
(function () {
  const { $, $$, esc, rupiah, dateID, dateShort, statusBadge, icon, logo, colorFor, initials,
    mountHeader, mountFooter, initReveal, pageHero, toast, modal, emptyState } = window.UI;
  let S = {};
  let DATA = {};

  const catColor = (nama) => {
    const k = (DATA.kategori || []).find(x => x.nama === nama);
    return k ? k.warna : '#166534';
  };

  function crumb(label) {
    return '<a href="index.html">Beranda</a><span>/</span><span>' + esc(label) + '</span>';
  }

  async function loadAll() {
    const [berita, agenda, galeri, prestasi, guru, fasilitas, ekskul, alumni, unduhan, buku, kategori, slider, pengaturan] = await Promise.all([
      Api.list('berita'), Api.list('agenda'), Api.list('galeri'), Api.list('prestasi'), Api.list('guru'),
      Api.list('fasilitas'), Api.list('ekskul'), Api.list('alumni'), Api.list('unduhan'), Api.list('buku'),
      Api.list('kategori'), Api.list('slider'), Api.list('pengaturan')
    ]);
    DATA = { berita, agenda, galeri, prestasi, guru, fasilitas, ekskul, alumni, unduhan, buku, kategori, slider, pengaturan };
    S = pengaturan[0] || window.__siteSettings || {};
    window.__siteSettings = S;
  }

  const published = (rows) => (rows || []).filter(r => !r.status || r.status === 'Terbit');
  const sortDate = (rows) => rows.slice().sort((a, b) => new Date(b.tanggal || 0) - new Date(a.tanggal || 0));

  /* ---------------- BERANDA ---------------- */
  async function home() {
    const slides = (DATA.slider || []).filter(s => s.aktif !== 'Tidak').sort((a, b) => a.urutan - b.urutan);
    const news = sortDate(published(DATA.berita)).slice(0, 3);
    const agenda = DATA.agenda.slice().sort((a, b) => new Date(a.tanggal) - new Date(b.tanggal)).slice(0, 4);
    const gal = DATA.galeri.slice(0, 4);
    const prestasi = DATA.prestasi.slice(0, 6);
    const ekskul = DATA.ekskul.slice(0, 4);
    const st = S.statistik || { buku: 2873, guru: 19, siswa: 319, tendik: 12 };

    $('#app').innerHTML =
      '<section class="hero" id="hero">' + slides.map((s, i) =>
        '<div class="hero-slide ' + (i === 0 ? 'active' : '') + '" style="background-image:url(' + esc(s.gambar) + ')">' +
        '<div class="container hero-inner"><div class="hero-content">' +
        '<div class="hero-eyebrow"><span class="dot">' + icon('award', 13) + '</span> Sekolah Penggerak · Adiwiyata</div>' +
        '<h1>' + s.judul.replace(/(Santa Maria|Cerdas|Terampil|Berkarakter)/g, '<em>$1</em>') + '</h1>' +
        '<p class="hero-sub">' + esc(s.subjudul) + '</p>' +
        '<div class="hero-actions"><a class="btn btn-gold" href="' + esc(s.link) + '">' + esc(s.cta) + ' ' + icon('arrow', 18) + '</a><a class="btn btn-outline-light" href="ppdb.html">Kenali PPDB</a></div>' +
        '<div class="hero-meta"><span class="hero-meta-item">' + icon('pin', 15) + ' Jl. Brawijaya No. 63, Kediri</span><span class="hero-meta-item">' + icon('graduation', 15) + ' Kurikulum Merdeka</span><span class="hero-meta-item">' + icon('heart', 15) + ' Semangat Vinsensian</span></div>' +
        '</div></div></div>').join('') +
        '<img class="hero-crest-float" src="assets/img/logo.png" alt="Lambang sekolah" onerror="this.style.display=\'none\'">' +
        '<div class="hero-badge">' + icon('check', 15) + ' Terakreditasi &amp; Sekolah Penggerak</div>' +
        '<div class="hero-dots">' + slides.map((_, i) => '<button class="' + (i === 0 ? 'active' : '') + '" aria-label="Slide ' + (i + 1) + '"></button>').join('') + '</div>' +
        '<span class="hero-scroll">Gulir untuk menjelajah</span>' +
      '</section>' +

      '<div class="stat-band"><div class="container"><div class="stat-card">' +
        '<div class="stat-item"><span class="stat-ic">' + icon('book', 22) + '</span><div><div class="stat-num" data-count="' + st.buku + '">0</div><div class="stat-label">Koleksi Buku Perpustakaan</div></div></div>' +
        '<div class="stat-item"><span class="stat-ic">' + icon('users', 22) + '</span><div><div class="stat-num" data-count="' + st.guru + '">0</div><div class="stat-label">Guru Profesional</div></div></div>' +
        '<div class="stat-item"><span class="stat-ic">' + icon('graduation', 22) + '</span><div><div class="stat-num" data-count="' + st.siswa + '">0</div><div class="stat-label">Siswa Aktif</div></div></div>' +
        '<div class="stat-item"><span class="stat-ic">' + icon('heart', 22) + '</span><div><div class="stat-num" data-count="' + st.tendik + '">0</div><div class="stat-label">Tenaga Kependidikan</div></div></div>' +
      '</div></div></div>' +

      '<section class="section"><div class="container welcome">' +
        '<div class="crest-panel reveal"><img src="assets/img/logo.png" alt="Logo SMPK Santa Maria">' +
          '<h3>SMPK Santa Maria</h3><p>Cerdas · Terampil · Berkarakter</p>' +
          '<div class="crest-quote">“Encourage one another, and may your mutual good example speak louder than any words can.”</div>' +
        '</div>' +
        '<div class="welcome-text reveal d1"><span class="eyebrow">Sambutan Kepala Sekolah</span>' +
          '<h2>Rumah bagi anak-anak yang bertumbuh dalam iman, ilmu, dan kasih.</h2>' +
          '<p>' + esc(S.sambutan || '').split('. ').slice(0, 2).join('. ') + '.</p>' +
          '<p class="small muted">' + esc(S.motto || '') + '</p>' +
          '<div class="welcome-sign"><span class="avatar" style="--av:#166534;width:48px;height:48px;font-size:17px">YS</span><div><strong>' + esc(S.kepala || 'Yohanes Sucipto, S.Ag') + '</strong><span>Kepala SMP Katolik Santa Maria Kediri</span></div></div>' +
          '<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:20px"><a class="btn btn-primary" href="profil.html">Profil Lengkap ' + icon('arrow', 16) + '</a><a class="btn btn-outline" href="guru.html">Kenali Guru</a></div>' +
        '</div>' +
      '</div></section>' +

      '<section class="section alt"><div class="container">' +
        '<div class="section-head"><div><span class="eyebrow">Mengapa Santa Maria</span><h2>Pendidikan yang menumbuhkan utuh.</h2><p>Akademik yang kuat, karakter yang hangat, dan lingkungan yang menyenangkan.</p></div><a class="btn btn-outline" href="profil.html">Tentang Sekolah ' + icon('arrow', 16) + '</a></div>' +
        '<div class="feature-grid">' +
          '<div class="feature reveal"><span class="feature-ic">' + icon('compass', 23) + '</span><h3>Visi yang Jelas</h3><p>Insan cerdas, berwawasan global, kompetitif, berkarakter Pancasila, berlandaskan semangat Vinsensian.</p></div>' +
          '<div class="feature reveal d1"><span class="feature-ic">' + icon('award', 23) + '</span><h3>Sekolah Penggerak</h3><p>Sekolah swasta Kota Kediri yang menjadi Sekolah Penggerak dan Adiwiyata.</p></div>' +
          '<div class="feature reveal d2"><span class="feature-ic">' + icon('users', 23) + '</span><h3>Guru Profesional</h3><p>Diampu pendidik berpengalaman yang mendampingi setiap anak secara personal.</p></div>' +
          '<div class="feature reveal d3"><span class="feature-ic">' + icon('book', 23) + '</span><h3>Perpustakaan Kaya</h3><p>Lebih dari 2.873 koleksi buku dan ruang baca yang nyaman untuk menumbuhkan literasi.</p></div>' +
        '</div>' +
      '</div></section>' +

      '<section class="section"><div class="container">' +
        '<div class="section-head"><div><span class="eyebrow">Berita &amp; Kegiatan</span><h2>Kabar terbaru dari Santa Maria.</h2><p>Prestasi, kegiatan, dan cerita pembelajaran dari keluarga besar sekolah.</p></div><a class="btn btn-outline" href="berita.html">Semua Berita ' + icon('arrow', 16) + '</a></div>' +
        '<div class="news-grid">' + news.map((n, i) => newsCard(n, 'reveal d' + (i % 3))).join('') + '</div>' +
      '</div></section>' +

      '<section class="section alt"><div class="container">' +
        '<div class="section-head"><div><span class="eyebrow">Agenda Sekolah</span><h2>Jadwal yang akan datang.</h2></div><a class="btn btn-outline" href="ppdb.html">Info PPDB ' + icon('arrow', 16) + '</a></div>' +
        '<div class="agenda-wrap"><div class="agenda-list">' + agenda.map(a => agendaItem(a)).join('') + '</div>' +
          '<div class="agenda-side reveal"><span class="eyebrow light">PPDB ' + esc((S.ppdb && S.ppdb.tahun) || '2027/2028') + '</span><h3>Pintu ananda menuju Santa Maria.</h3><p>Pendaftaran online dibuka. Lengkapi formulir, unggah dokumen, dan pantau prosesnya dari mana saja.</p><a class="btn btn-gold" href="daftar.html">Daftar Sekarang ' + icon('arrow', 17) + '</a>' +
          '<div style="margin-top:24px;padding-top:18px;border-top:1px solid rgba(255,255,255,.12);font-size:12px;color:rgba(255,255,255,.65)">' + icon('clock', 14) + ' Gelombang 1: 1 Des 2026 – 28 Feb 2027</div></div>' +
        '</div>' +
      '</div></section>' +

      '<section class="section"><div class="container">' +
        '<div class="section-head"><div><span class="eyebrow">Galeri Sekolah</span><h2>Potret keseharian kami.</h2><p>Belajar, berkarya, dan bertumbuh bersama.</p></div><a class="btn btn-outline" href="fasilitas.html">Lihat Fasilitas ' + icon('arrow', 16) + '</a></div>' +
        '<div class="gallery-grid" id="home-gallery">' + gal.map((g, i) => galleryItem(g, i)).join('') + '</div>' +
      '</div></section>' +

      '<section class="section alt"><div class="container">' +
        '<div class="section-head center"><span class="eyebrow">Prestasi</span><h2>Kebanggaan keluarga Santa Maria.</h2><p>Setiap capaian adalah buah kerja keras, doa, dan dukungan bersama.</p></div>' +
        '<div class="prestasi-grid">' + prestasi.map((p, i) => '<div class="prestasi-card reveal d' + (i % 3) + '"><span class="prestasi-ic">' + icon('trophy', 21) + '</span><div><h4>' + esc(p.judul) + '</h4><p>' + esc(p.deskripsi) + '</p><span class="tahun">' + esc(p.tingkat) + ' · ' + esc(p.tahun) + '</span></div></div>').join('') + '</div>' +
      '</div></section>' +

      '<section class="section"><div class="container">' +
        '<div class="split-2" style="align-items:center"><div class="reveal"><span class="eyebrow">Pembelajaran</span><h2 style="font-family:var(--font-display);font-size:clamp(28px,3vw,38px)">Kurikulum Merdeka yang hidup.</h2><p class="muted">Pembelajaran berbasis proyek, diferensiasi, dan asesmen yang bermakna. Setiap mata pelajaran dirancang untuk menghubungkan pengetahuan dengan kehidupan nyata.</p>' +
          '<div class="chips" style="margin:18px 0 24px"><span class="chip-btn active">Agama &amp; PJOK</span><span class="chip-btn active">B. Jawa · Inggris · Indonesia</span><span class="chip-btn active">Matematika</span><span class="chip-btn active">PPKn · BK</span><span class="chip-btn active">IPA · IPS</span><span class="chip-btn active">Informatika</span><span class="chip-btn active">Prakarya · Seni Budaya</span></div>' +
          '<div style="display:flex;gap:10px;flex-wrap:wrap"><a class="btn btn-primary" href="fasilitas.html">Jelajahi Fasilitas</a><a class="btn btn-ghost" href="ekstrakurikuler.html">Ekstrakurikuler ' + icon('arrow', 15) + '</a></div></div>' +
          '<div class="reveal d1" style="position:relative"><img src="assets/img/belajar.webp" alt="Siswa belajar di kelas" style="border-radius:24px;width:100%;aspect-ratio:4/3;object-fit:cover;box-shadow:var(--shadow-lg)"><div style="position:absolute;left:-16px;bottom:24px;background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:14px 18px;box-shadow:var(--shadow);display:flex;gap:12px;align-items:center"><span class="feature-ic" style="margin:0;width:40px;height:40px">' + icon('check', 18) + '</span><div><b style="font-size:13px;display:block">19 Guru Profesional</b><span style="font-size:11px;color:var(--muted)">Mendampingi 319 siswa</span></div></div></div>' +
        '</div>' +
      '</div></section>' +

      '<section class="section alt tight"><div class="container">' +
        '<div class="section-head"><div><span class="eyebrow">Ekstrakurikuler</span><h2>Ruang untuk menemukan bakat.</h2></div><a class="btn btn-outline" href="ekstrakurikuler.html">Semua Ekskul ' + icon('arrow', 16) + '</a></div>' +
        '<div class="ekskul-grid">' + ekskul.map((e, i) => '<div class="ekskul-card reveal d' + (i % 3) + '"><span class="ekskul-ic">' + icon(e.ikon || 'compass', 22) + '</span><h4>' + esc(e.nama) + '</h4><p>' + esc(e.deskripsi) + '</p><div class="meta"><span>' + icon('clock', 13) + ' ' + esc(e.jadwal) + '</span></div></div>').join('') + '</div>' +
      '</div></section>';

    initHero(slides.length);
    animateCounters();
    bindGallery('#home-gallery');
    initReveal();
  }

  function newsCard(n, cls) {
    return '<article class="news-card ' + (cls || '') + '"><a class="news-cover" href="berita.html?slug=' + encodeURIComponent(n.slug) + '"><img src="' + esc(n.cover || 'assets/img/hero.webp') + '" alt="' + esc(n.judul) + '" loading="lazy"><span class="chip" style="color:' + catColor(n.kategori) + '">' + esc(n.kategori) + '</span></a>' +
      '<div class="news-body"><div class="news-meta"><span>' + icon('calendar', 13) + ' ' + dateShort(n.tanggal) + '</span><span>' + icon('users', 13) + ' ' + esc(n.penulis || 'Humas') + '</span></div>' +
      '<h3><a href="berita.html?slug=' + encodeURIComponent(n.slug) + '">' + esc(n.judul) + '</a></h3><p>' + esc(n.ringkasan) + '</p>' +
      '<a class="news-more" href="berita.html?slug=' + encodeURIComponent(n.slug) + '">Baca selengkapnya ' + icon('arrow', 15) + '</a></div></article>';
  }

  function agendaItem(a) {
    const d = new Date(a.tanggal);
    return '<div class="agenda-item reveal"><div class="agenda-date"><b>' + d.getDate() + '</b><span>' + d.toLocaleDateString('id-ID', { month: 'short' }) + '</span></div>' +
      '<div class="agenda-info"><h4>' + esc(a.judul) + '</h4><p><span>' + icon('clock', 13) + ' ' + esc(a.waktu) + '</span><span>' + icon('pin', 13) + ' ' + esc(a.lokasi) + '</span></p></div></div>';
  }

  function galleryItem(g, i) {
    return '<div class="gallery-item" data-fotos=\'' + esc(JSON.stringify(g.fotos && g.fotos.length ? g.fotos : [g.cover])) + '\' data-judul="' + esc(g.judul) + '"><img src="' + esc(g.cover) + '" alt="' + esc(g.judul) + '" loading="lazy"><div class="gallery-cap"><div>' + esc(g.judul) + '</div><span>' + esc(g.album) + '</span></div></div>';
  }

  function initHero(count) {
    if (!count) return;
    const slides = $$('.hero-slide');
    const dots = $$('.hero-dots button');
    let idx = 0, timer;
    const go = (n) => {
      idx = (n + count) % count;
      slides.forEach((s, i) => s.classList.toggle('active', i === idx));
      dots.forEach((d, i) => d.classList.toggle('active', i === idx));
    };
    dots.forEach((d, i) => d.onclick = () => { go(i); reset(); });
    const reset = () => { clearInterval(timer); timer = setInterval(() => go(idx + 1), 6500); };
    reset();
  }

  function animateCounters() {
    $$('[data-count]').forEach(el => {
      const target = Number(el.dataset.count);
      const dur = 1500; const start = performance.now();
      const tick = (t) => {
        const p = Math.min(1, (t - start) / dur);
        const val = Math.floor(target * (1 - Math.pow(1 - p, 3)));
        el.textContent = val.toLocaleString('id-ID') + (val === target ? '+' : '');
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }

  /* ---------------- lightbox ---------------- */
  function bindGallery(sel) {
    $$(sel + ' .gallery-item').forEach(el => {
      el.onclick = () => {
        let fotos = [];
        try { fotos = JSON.parse(el.dataset.fotos); } catch (e) {}
        openLightbox(fotos, 0, el.dataset.judul);
      };
    });
  }
  function openLightbox(fotos, start, judul) {
    let i = start;
    const box = document.createElement('div');
    box.className = 'lightbox';
    box.innerHTML = '<button class="icon-btn lb-close">' + icon('close') + '</button><img src="' + esc(fotos[i]) + '" alt=""><div style="color:#fff;font-size:13px">' + esc(judul || '') + '</div><div class="lb-nav"><button data-prev>‹ Sebelumnya</button><span style="color:#fff;font-size:12px;align-self:center">' + (i + 1) + ' / ' + fotos.length + '</span><button data-next>Berikutnya ›</button></div>';
    document.body.appendChild(box);
    const refresh = () => {
      $('img', box).src = fotos[i];
      $('.lb-nav span', box).textContent = (i + 1) + ' / ' + fotos.length;
    };
    $('.lb-close', box).onclick = () => box.remove();
    $('[data-prev]', box).onclick = () => { i = (i - 1 + fotos.length) % fotos.length; refresh(); };
    $('[data-next]', box).onclick = () => { i = (i + 1) % fotos.length; refresh(); };
    box.onclick = e => { if (e.target === box) box.remove(); };
  }

  /* ---------------- BERITA ---------------- */
  async function berita() {
    const slug = new URLSearchParams(location.search).get('slug');
    if (slug) return beritaDetail(slug);
    $('#app').innerHTML = pageHero('Berita &amp; Artikel', 'Kabar terbaru, prestasi, dan cerita pembelajaran dari keluarga besar Santa Maria.', crumb('Berita')) +
      '<section class="section"><div class="container">' +
      '<div class="filter-bar"><div class="chips" id="kat-chips"><button class="chip-btn active" data-k="">Semua</button>' +
        DATA.kategori.map(k => '<button class="chip-btn" data-k="' + esc(k.nama) + '">' + esc(k.nama) + '</button>').join('') +
      '</div><div class="search-box">' + icon('search', 17) + '<input class="input" id="news-search" placeholder="Cari berita..."></div></div>' +
      '<div class="news-grid" id="news-list"></div><div id="news-empty"></div></div></section>';
    let kat = '', q = '';
    const render = () => {
      let rows = sortDate(published(DATA.berita));
      if (kat) rows = rows.filter(n => n.kategori === kat);
      if (q) rows = rows.filter(n => (n.judul + ' ' + n.ringkasan).toLowerCase().includes(q.toLowerCase()));
      $('#news-list').innerHTML = rows.map((n, i) => newsCard(n, 'reveal d' + (i % 3))).join('');
      $('#news-empty').innerHTML = rows.length ? '' : emptyState('Belum ada berita yang sesuai.', 'news');
      initReveal($('#news-list'));
    };
    $$('#kat-chips .chip-btn').forEach(b => b.onclick = () => {
      $$('#kat-chips .chip-btn').forEach(x => x.classList.remove('active'));
      b.classList.add('active'); kat = b.dataset.k; render();
    });
    let timer;
    $('#news-search').oninput = e => { clearTimeout(timer); timer = setTimeout(() => { q = e.target.value; render(); }, 200); };
    render();
  }

  async function beritaDetail(slug) {
    const n = DATA.berita.find(x => x.slug === slug) || DATA.berita.find(x => x.id === slug);
    if (!n) { $('#app').innerHTML = pageHero('Berita tidak ditemukan', 'Silakan kembali ke daftar berita.', crumb('Berita')) + '<section class="section"><div class="container center"><a class="btn btn-primary" href="berita.html">Lihat Semua Berita</a></div></section>'; return; }
    const related = sortDate(published(DATA.berita)).filter(x => x.id !== n.id && x.kategori === n.kategori).slice(0, 3);
    document.title = n.judul + ' — SMPK Santa Maria Kediri';
    $('#app').innerHTML = '<section class="section" style="padding-top:56px"><div class="container">' +
      '<div class="article-head"><span class="chip" style="color:' + catColor(n.kategori) + '">' + esc(n.kategori) + '</span><h1>' + esc(n.judul) + '</h1><div class="meta"><span>' + icon('calendar', 14) + ' ' + dateID(n.tanggal) + '</span><span>' + icon('users', 14) + ' ' + esc(n.penulis) + '</span></div></div>' +
      '<div class="article-cover"><img src="' + esc(n.cover) + '" alt="' + esc(n.judul) + '"></div>' +
      '<div class="article-body prose">' + (n.isi || '') + '</div>' +
      '<div class="article-body" style="margin-top:28px;padding-top:20px;border-top:1px solid var(--line);display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap">' +
        '<a class="btn btn-ghost" href="berita.html">' + icon('arrow', 16) + ' Kembali ke berita</a><button class="btn btn-outline" id="copy-link">' + icon('file', 16) + ' Salin tautan</button></div>' +
      (related.length ? '<div style="margin-top:56px"><div class="section-head"><div><span class="eyebrow">Baca juga</span><h2 style="font-size:28px">Berita terkait</h2></div></div><div class="news-grid">' + related.map(x => newsCard(x)).join('') + '</div></div>' : '') +
      '</div></section>';
    $('#copy-link').onclick = async () => {
      try { await navigator.clipboard.writeText(location.href); toast('Tautan berita disalin.'); }
      catch (e) { toast('Gagal menyalin tautan.', 'err'); }
    };
  }

  /* ---------------- PROFIL ---------------- */
  async function profil() {
    const misi = S.misi || [];
    $('#app').innerHTML = pageHero('Profil Sekolah', 'Mengenal lebih dekat SMP Katolik Santa Maria Kediri — rumah bagi pertumbuhan iman, ilmu, dan karakter.', crumb('Profil')) +
      '<section class="section"><div class="container">' +
        '<div class="split-2" style="align-items:center;gap:44px">' +
          '<div class="reveal"><span class="eyebrow">Tentang Kami</span><h2 style="font-family:var(--font-display);font-size:clamp(28px,3.4vw,40px)">Didirikan untuk mencerdaskan, dibangun untuk mengasihi.</h2><p class="muted">Berdirinya SMP Katolik Santa Maria Kediri tidak lepas dari panggilan Suster Puteri Kasih dalam menanggapi undangan Rm. Van Megen CM untuk menangani karya pendidikan. Karya ini diinspirasi oleh semangat mencerdaskan kaum miskin. Sr. Genoveva PK dengan semangat dan kesiapsediaannya mengawali karya misi tersebut.</p><p class="muted">Kini, sekolah yang beralamat di Jalan Brawijaya No. 63 Kediri ini terus bertumbuh sebagai Sekolah Penggerak dan Adiwiyata, mendampingi generasi muda menjadi pribadi yang cerdas, terampil, dan berkarakter.</p></div>' +
          '<div class="reveal d1"><img src="assets/img/hero.webp" alt="Kampus SMPK Santa Maria" style="border-radius:24px;width:100%;aspect-ratio:4/3;object-fit:cover;box-shadow:var(--shadow-lg)"></div>' +
        '</div>' +
      '</div></section>' +
      '<section class="section alt"><div class="container"><div class="grid-2">' +
        '<div class="card reveal"><span class="eyebrow">Visi</span><h2 style="font-family:var(--font-display);font-size:26px;line-height:1.35">' + esc(S.visi) + '</h2><div style="height:3px;width:48px;background:var(--gold);margin:18px 0;border-radius:3px"></div><p class="muted small">Visi ini menjadi arah seluruh pembelajaran, pembiasaan, dan budaya sekolah.</p></div>' +
        '<div class="card reveal d1"><span class="eyebrow">Misi</span><div style="display:flex;flex-direction:column;gap:12px;margin-top:8px">' + misi.map((m, i) => '<div style="display:flex;gap:12px"><span style="width:26px;height:26px;border-radius:50%;background:var(--green-50);color:var(--green);font-size:11px;font-weight:800;display:flex;align-items:center;justify-content:center;flex:none">' + (i + 1) + '</span><span style="font-size:13.5px;color:var(--muted)">' + esc(m) + '</span></div>').join('') + '</div></div>' +
      '</div></div></section>' +
      '<section class="section"><div class="container">' +
        '<div class="section-head center"><span class="eyebrow">Semangat Vinsensian</span><h2>Nilai yang kami hidupi setiap hari.</h2><p>Inspirasi Santo Vinsensius dan Santa Louisa menjadi napas pendidikan di Santa Maria.</p></div>' +
        '<div class="feature-grid"><div class="feature reveal"><span class="feature-ic">' + icon('heart', 23) + '</span><h3>Kasih yang Nyata</h3><p>Peduli kepada sesama, terutama yang paling membutuhkan, melalui aksi dan pelayanan.</p></div><div class="feature reveal d1"><span class="feature-ic">' + icon('users', 23) + '</span><h3>Persaudaraan</h3><p>Saling menguatkan dan memberi teladan baik lebih lantang daripada kata-kata.</p></div><div class="feature reveal d2"><span class="feature-ic">' + icon('compass', 23) + '</span><h3>Integritas</h3><p>Jujur, disiplin, dan bertanggung jawab dalam belajar maupun berkarya.</p></div><div class="feature reveal d3"><span class="feature-ic">' + icon('graduation', 23) + '</span><h3>Keunggulan</h3><p>Berkarya sebaik mungkin dengan semangat belajar sepanjang hayat.</p></div></div>' +
      '</div></section>' +
      '<section class="section alt"><div class="container">' +
        '<div class="section-head"><div><span class="eyebrow">Fakta Sekolah</span><h2>Santa Maria dalam angka.</h2></div></div>' +
        '<div class="grid-4">' +
          [['book', S.statistik.buku, 'Koleksi buku'], ['users', S.statistik.guru, 'Guru profesional'], ['graduation', S.statistik.siswa, 'Siswa aktif'], ['heart', S.statistik.tendik, 'Tenaga kependidikan']].map(function (x, i) {
            return '<div class="card center" style="padding:26px 18px"><span class="feature-ic" style="margin:0 auto 12px">' + icon(x[0], 22) + '</span><div style="font-family:var(--font-display);font-size:38px;font-weight:700;line-height:1;color:var(--green)">' + Number(x[1]).toLocaleString('id-ID') + '<span style="font-size:20px">+</span></div><div class="muted small" style="margin-top:6px">' + x[2] + '</div></div>';
          }).join('') +
        '</div>' +
        '<div class="center" style="margin-top:34px"><a class="btn btn-primary" href="guru.html">Kenali Guru &amp; Staf ' + icon('arrow', 16) + '</a></div>' +
      '</div></section>';
    initReveal();
  }

  /* ---------------- GURU ---------------- */
  async function guru() {
    const list = (DATA.guru || []).slice().sort((a, b) => a.urutan - b.urutan);
    $('#app').innerHTML = pageHero('Guru &amp; Tenaga Kependidikan', 'Pendidik profesional yang mendampingi setiap anak untuk bertumbuh dengan percaya diri.', crumb('Guru & Staf')) +
      '<section class="section"><div class="container">' +
      '<div class="filter-bar"><div class="chips" id="guru-chips"><button class="chip-btn active" data-k="semua">Semua (' + list.length + ')</button><button class="chip-btn" data-k="guru">Pendidik</button><button class="chip-btn" data-k="tendik">Tenaga Kependidikan</button></div><div class="search-box">' + icon('search', 17) + '<input class="input" id="guru-search" placeholder="Cari nama atau jabatan..."></div></div>' +
      '<div class="teacher-grid" id="guru-list"></div></div></section>' +
      '<section class="section alt tight"><div class="container center"><h2 style="font-family:var(--font-display);font-size:28px">Ingin bergabung sebagai pendidik?</h2><p class="muted">Kami membuka kesempatan bagi pendidik yang berbagi semangat Vinsensian.</p><a class="btn btn-primary" href="kontak.html">Hubungi Kami ' + icon('arrow', 16) + '</a></div></section>';
    let filter = 'semua', q = '';
    const render = () => {
      let rows = list;
      if (filter === 'guru') rows = rows.filter(r => /guru|kepala|suster/i.test(r.jabatan));
      if (filter === 'tendik') rows = rows.filter(r => /staff|staf|pembantu|pustakawan|tata usaha/i.test(r.jabatan));
      if (q) rows = rows.filter(r => (r.nama + ' ' + r.jabatan + ' ' + r.bidang).toLowerCase().includes(q.toLowerCase()));
      $('#guru-list').innerHTML = rows.map((g, i) => '<div class="teacher-card reveal d' + (i % 3) + '"><span class="avatar teacher-av" style="--av:' + colorFor(g.nama) + ';width:76px;height:76px;font-size:26px">' + esc(initials(g.nama)) + '</span><h4>' + esc(g.nama) + '</h4><div class="jabatan">' + esc(g.jabatan) + '</div><div class="bidang">' + esc(g.bidang || '') + '</div>' + (g.kode ? '<span class="kode">Kode ' + esc(g.kode) + '</span>' : '') + '</div>').join('');
      if (!rows.length) $('#guru-list').innerHTML = '<div style="grid-column:1/-1">' + emptyState('Tidak ada data yang cocok.', 'users') + '</div>';
      initReveal($('#guru-list'));
    };
    $$('#guru-chips .chip-btn').forEach(b => b.onclick = () => {
      $$('#guru-chips .chip-btn').forEach(x => x.classList.remove('active')); b.classList.add('active'); filter = b.dataset.k; render();
    });
    $('#guru-search').oninput = e => { q = e.target.value; render(); };
    render();
  }

  /* ---------------- FASILITAS ---------------- */
  async function fasilitas() {
    $('#app').innerHTML = pageHero('Fasilitas Sekolah', 'Ruang belajar yang nyaman, aman, dan mendukung tumbuh kembang anak.', crumb('Fasilitas')) +
      '<section class="section"><div class="container"><div class="facility-grid">' + DATA.fasilitas.map((f, i) => '<div class="facility-card reveal d' + (i % 3) + '"><div class="facility-top">' + icon(f.ikon || 'building', 46) + '</div><div class="facility-body"><h3>' + esc(f.nama) + '</h3><p>' + esc(f.deskripsi) + '</p></div></div>').join('') + '</div></div></section>' +
      '<section class="section alt"><div class="container"><div class="section-head"><div><span class="eyebrow">Galeri</span><h2>Melihat lebih dekat.</h2></div></div><div class="gallery-grid" id="fas-gallery">' + DATA.galeri.map((g, i) => galleryItem(g, i)).join('') + '</div></div></section>';
    bindGallery('#fas-gallery');
    initReveal();
  }

  /* ---------------- EKSTRAKURIKULER ---------------- */
  async function ekstrakurikuler() {
    $('#app').innerHTML = pageHero('Ekstrakurikuler', 'Wadah mengembangkan bakat, minat, dan karakter melalui pengalaman nyata.', crumb('Ekstrakurikuler')) +
      '<section class="section"><div class="container"><div class="grid-4" style="margin-bottom:44px">' +
        [['compass', 'Kepemimpinan', 'Pramuka & OSIS'], ['basket', 'Olahraga', 'Basket, futsal, renang'], ['music', 'Seni', 'Paduan suara, tari, band'], ['robot', 'Teknologi', 'Robotik & koding']].map((x, i) => '<div class="card center reveal d' + i + '" style="padding:22px"><span class="feature-ic" style="margin:0 auto 10px">' + icon(x[0], 21) + '</span><b style="font-size:13.5px">' + x[1] + '</b><div class="muted small">' + x[2] + '</div></div>').join('') +
      '</div><div class="ekskul-grid">' + DATA.ekskul.map((e, i) => '<div class="ekskul-card reveal d' + (i % 3) + '"><span class="ekskul-ic">' + icon(e.ikon || 'compass', 22) + '</span><h4>' + esc(e.nama) + '</h4><p>' + esc(e.deskripsi) + '</p><div class="meta"><span>' + icon('users', 13) + ' ' + esc(e.pembina) + '</span><span>' + icon('clock', 13) + ' ' + esc(e.jadwal) + '</span></div></div>').join('') + '</div></div></section>' +
      '<section class="section alt tight"><div class="container split-2" style="align-items:center"><img src="assets/img/ekstrakurikuler.webp" alt="Kegiatan ekstrakurikuler" style="border-radius:22px;width:100%;aspect-ratio:16/10;object-fit:cover"><div><span class="eyebrow">Lebih dari Sekadar Kegiatan</span><h2 style="font-family:var(--font-display);font-size:32px">Bertumbuh melalui pengalaman.</h2><p class="muted">Ekstrakurikuler di Santa Maria dirancang untuk menguatkan profil Pelajar Pancasila: berkebinekaan global, bergotong royong, kreatif, bernalar kritis, mandiri, serta beriman dan berakhlak mulia.</p><a class="btn btn-primary" href="ppdb.html">Bergabung bersama kami ' + icon('arrow', 16) + '</a></div></div></section>';
    initReveal();
  }

  /* ---------------- ALUMNI ---------------- */
  async function alumni() {
    const years = Array.from(new Set(DATA.alumni.map(a => a.tahunLulus))).sort();
    $('#app').innerHTML = pageHero('Alumni', 'Kisah mereka yang pernah bertumbuh di Santa Maria dan kini berkarya di berbagai bidang.', crumb('Alumni')) +
      '<section class="section"><div class="container"><div class="grid-3" style="margin-bottom:40px">' +
        [['graduation', DATA.alumni.length + '+', 'Alumni terdata'], ['building', years.length, 'Angkatan'], ['heart', '∞', 'Semangat Vinsensian']].map(x => '<div class="card center reveal"><span class="feature-ic" style="margin:0 auto 10px">' + icon(x[0], 22) + '</span><div style="font-family:var(--font-display);font-size:34px;font-weight:700;color:var(--green);line-height:1.1">' + x[1] + '</div><div class="muted small">' + x[2] + '</div></div>').join('') +
      '</div><div class="alumni-grid">' + DATA.alumni.map((a, i) => '<div class="alumni-card reveal d' + (i % 3) + '"><div class="head"><span class="avatar" style="--av:' + colorFor(a.nama) + ';width:48px;height:48px;font-size:17px">' + esc(initials(a.nama)) + '</span><div><h4>' + esc(a.nama) + '</h4><div class="year">Lulus ' + esc(a.tahunLulus) + '</div></div></div><blockquote>“' + esc(a.pesan) + '”</blockquote><div class="job">' + esc(a.pekerjaan) + ' · ' + esc(a.instansi) + '</div></div>').join('') + '</div></div></section>' +
      '<section class="section alt tight"><div class="container center"><h2 style="font-family:var(--font-display);font-size:30px">Bagikan kisahmu.</h2><p class="muted">Alumni Santa Maria? Kami senang mendengar perjalananmu. Kirimkan cerita dan fotomu melalui kanal pengaduan atau kontak sekolah.</p><a class="btn btn-primary" href="kontak.html">Hubungi Sekolah ' + icon('arrow', 16) + '</a></div></section>';
    initReveal();
  }

  /* ---------------- PERPUSTAKAAN ---------------- */
  async function perpustakaan() {
    $('#app').innerHTML = pageHero('Perpustakaan Online', 'Menjelajahi 2.873 koleksi buku — dari fiksi hingga sains — dari mana saja.', crumb('Perpustakaan')) +
      '<section class="section"><div class="container">' +
      '<div class="grid-3" style="margin-bottom:32px">' +
        '<div class="card reveal"><span class="eyebrow">Jam Layanan</span><div style="font-size:14px;display:flex;flex-direction:column;gap:6px"><div style="display:flex;justify-content:space-between"><span class="muted">Senin–Kamis</span><b>07.30 – 15.00</b></div><div style="display:flex;justify-content:space-between"><span class="muted">Jumat</span><b>07.30 – 11.30</b></div><div style="display:flex;justify-content:space-between"><span class="muted">Sabtu–Minggu</span><b>Tutup</b></div></div></div>' +
        '<div class="card reveal d1"><span class="eyebrow">Aturan Peminjaman</span><p class="muted small" style="margin:0">Maksimal 2 buku per siswa selama 14 hari. Perpanjangan 1 kali. Denda keterlambatan Rp1.000 per hari per buku.</p></div>' +
        '<div class="card reveal d2"><span class="eyebrow">Layanan</span><p class="muted small" style="margin:0">Baca di tempat, peminjaman, referensi, literasi digital, dan pendampingan tugas akhir. Hubungi pustakawan untuk bantuan.</p></div>' +
      '</div>' +
      '<div class="filter-bar"><div class="chips" id="book-chips"><button class="chip-btn active" data-k="">Semua</button>' + Array.from(new Set(DATA.buku.map(b => b.kategori))).map(k => '<button class="chip-btn" data-k="' + esc(k) + '">' + esc(k) + '</button>').join('') + '</div><div class="search-box">' + icon('search', 17) + '<input class="input" id="book-search" placeholder="Cari judul atau penulis..."></div></div>' +
      '<div class="book-grid" id="book-list"></div></div></section>';
    let kat = '', q = '';
    const render = () => {
      let rows = DATA.buku;
      if (kat) rows = rows.filter(b => b.kategori === kat);
      if (q) rows = rows.filter(b => (b.judul + ' ' + b.penulis + ' ' + b.kategori).toLowerCase().includes(q.toLowerCase()));
      $('#book-list').innerHTML = rows.map((b, i) => '<div class="book-card reveal d' + (i % 3) + '"><div class="book-cover" style="background:' + esc(b.cover || '#166534') + '">' + esc(b.judul) + '</div><div class="book-info"><h4>' + esc(b.judul) + '</h4><p>' + esc(b.penulis) + ' · ' + esc(b.tahun) + '</p><p style="margin-bottom:6px">' + esc(b.kategori) + '</p><span class="avail">' + (Number(b.tersedia) > 0 ? icon('check', 12) + ' Tersedia ' + b.tersedia + '/' + b.stok : 'Sedang dipinjam') + '</span></div></div>').join('');
      if (!rows.length) $('#book-list').innerHTML = '<div style="grid-column:1/-1">' + emptyState('Buku tidak ditemukan.', 'book') + '</div>';
      initReveal($('#book-list'));
    };
    $$('#book-chips .chip-btn').forEach(b => b.onclick = () => { $$('#book-chips .chip-btn').forEach(x => x.classList.remove('active')); b.classList.add('active'); kat = b.dataset.k; render(); });
    $('#book-search').oninput = e => { q = e.target.value; render(); };
    render();
    initReveal();
  }

  /* ---------------- UNDUHAN ---------------- */
  async function unduhan() {
    const cats = Array.from(new Set(DATA.unduhan.map(u => u.kategori)));
    $('#app').innerHTML = pageHero('Pusat Unduhan', 'Brosur, panduan, kalender akademik, dan dokumen penting sekolah dalam satu tempat.', crumb('Pusat Unduhan')) +
      '<section class="section"><div class="container">' +
      '<div class="filter-bar"><div class="chips" id="dl-chips"><button class="chip-btn active" data-k="">Semua</button>' + cats.map(k => '<button class="chip-btn" data-k="' + esc(k) + '">' + esc(k) + '</button>').join('') + '</div><div class="search-box">' + icon('search', 17) + '<input class="input" id="dl-search" placeholder="Cari dokumen..."></div></div>' +
      '<div class="dl-list" id="dl-list"></div></div></section>';
    let kat = '', q = '';
    const render = () => {
      let rows = DATA.unduhan;
      if (kat) rows = rows.filter(u => u.kategori === kat);
      if (q) rows = rows.filter(u => u.judul.toLowerCase().includes(q.toLowerCase()));
      $('#dl-list').innerHTML = rows.map(u => '<div class="dl-item"><span class="dl-ic">' + esc(u.jenis) + '</span><div class="dl-info"><h4>' + esc(u.judul) + '</h4><span>' + esc(u.kategori) + ' · ' + esc(u.ukuran) + ' · ' + dateShort(u.tanggal) + '</span></div><button class="btn btn-sm btn-outline" data-dl="' + esc(u.judul) + '">' + icon('download', 15) + ' Unduh</button></div>').join('');
      if (!rows.length) $('#dl-list').innerHTML = emptyState('Dokumen tidak ditemukan.', 'file');
    };
    $$('#dl-chips .chip-btn').forEach(b => b.onclick = () => { $$('#dl-chips .chip-btn').forEach(x => x.classList.remove('active')); b.classList.add('active'); kat = b.dataset.k; render(); });
    $('#dl-search').oninput = e => { q = e.target.value; render(); };
    $('#dl-list').addEventListener('click', e => {
      const b = e.target.closest('[data-dl]');
      if (b) toast('Dokumen contoh: unggah berkas asli melalui CMS agar dapat diunduh.', 'err');
    });
    render();
    initReveal();
  }

  /* ---------------- KONTAK ---------------- */
  async function kontak() {
    $('#app').innerHTML = pageHero('Hubungi Kami', 'Kami siap membantu. Sampaikan pertanyaan, saran, atau kebutuhan informasi Anda.', crumb('Kontak')) +
      '<section class="section"><div class="container contact-grid">' +
        '<div><h2 style="font-family:var(--font-display);font-size:30px">Mari terhubung.</h2><p class="muted">Kunjungi kampus kami atau hubungi kanal resmi sekolah pada jam layanan.</p><div class="contact-cards">' +
          '<div class="contact-tile">' + icon('pin', 20) + '<div><h4>Alamat</h4><p>' + esc(S.alamat) + '</p></div></div>' +
          '<div class="contact-tile">' + icon('phone', 20) + '<div><h4>Telepon</h4><p>' + esc(S.telp) + '</p></div></div>' +
          '<div class="contact-tile">' + icon('wha', 20) + '<div><h4>WhatsApp</h4><p>' + esc(S.wa || '6287805948650') + '</p></div></div>' +
          '<div class="contact-tile">' + icon('mail', 20) + '<div><h4>Email</h4><p>' + esc(S.email) + '</p></div></div>' +
          '<div class="contact-tile">' + icon('clock', 20) + '<div><h4>Jam Layanan</h4><p>Senin–Jumat, 07.00–15.00 WIB</p></div></div>' +
        '</div><div class="map-embed"><iframe src="https://www.google.com/maps?q=SMP+Katolik+Santa+Maria+Kediri&output=embed" loading="lazy" title="Lokasi sekolah"></iframe></div></div>' +
        '<div class="card"><span class="eyebrow">Kirim Pesan</span><h3 style="font-family:var(--font-display);font-size:25px">Ada yang bisa kami bantu?</h3><p class="muted small">Pesan Anda akan tercatat sebagai tiket layanan. Simpan nomor tiket untuk memantau balasan.</p>' +
          '<form id="contact-form"><div class="form-grid"><div class="field full"><label>Nama lengkap <span class="req">*</span></label><input class="input" name="nama" required placeholder="Nama Anda"></div><div class="field"><label>Email / WhatsApp <span class="req">*</span></label><input class="input" name="kontak" required placeholder="Email atau nomor WA"></div><div class="field"><label>Kategori</label><select class="select" name="kategori"><option>Umum</option><option>PPDB</option><option>Akademik</option><option>Sarana</option><option>Keuangan</option></select></div><div class="field full"><label>Pesan <span class="req">*</span></label><textarea class="textarea" name="isi" required placeholder="Tuliskan pesan Anda..."></textarea></div></div>' +
          '<button class="btn btn-primary btn-block" type="submit">Kirim Pesan ' + icon('arrow', 16) + '</button></form><div id="contact-result"></div></div>' +
      '</div></section>';
    $('#contact-form').onsubmit = async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const payload = { nama: fd.get('nama'), kontak: fd.get('kontak'), kategori: fd.get('kategori'), isi: fd.get('isi') };
      try {
        const row = await Api.createTicket(payload);
        await Api.log('Kirim Pesan Kontak', row.tiket + ' · ' + payload.kategori);
        $('#contact-result').innerHTML = '<div class="alert alert-success" style="margin-top:16px">' + icon('check', 18) + '<div><b>Terkirim!</b> Nomor tiket Anda <b>' + esc(row.tiket) + '</b>. Simpan nomor ini untuk melacak balasan di halaman Pengaduan.</div></div>';
        e.target.reset();
      } catch (err) { toast(err.message, 'err'); }
    };
  }

  /* ---------------- PENGADUAN ---------------- */
  async function pengaduan() {
    $('#app').innerHTML = pageHero('Pengaduan &amp; Lacak Tiket', 'Sampaikan laporan atau pertanyaan, lalu pantau penyelesaiannya secara transparan.', crumb('Pengaduan')) +
      '<section class="section"><div class="container" style="max-width:1000px">' +
        '<div class="tabs" id="ad-tabs"><button class="tab active" data-t="baru">Kirim Pengaduan</button><button class="tab" data-t="lacak">Lacak Tiket</button></div>' +
        '<div id="ad-pane-baru" class="grid-2" style="align-items:start">' +
          '<div class="card"><span class="eyebrow">Formulir</span><h3 style="font-family:var(--font-display);font-size:24px">Kami mendengarkan.</h3><p class="muted small">Setiap laporan dicatat dengan nomor tiket dan ditangani oleh petugas terkait.</p>' +
            '<form id="ad-form"><div class="field"><label>Nama <span class="req">*</span></label><input class="input" name="nama" required placeholder="Nama lengkap"></div><div class="field"><label>Kontak (email/WA) <span class="req">*</span></label><input class="input" name="kontak" required placeholder="Email atau nomor WhatsApp"></div><div class="field"><label>Kategori</label><select class="select" name="kategori"><option>PPDB</option><option>Akademik</option><option>Keuangan</option><option>Sarana</option><option>Umum</option></select></div><div class="field"><label>Isi pengaduan <span class="req">*</span></label><textarea class="textarea" name="isi" required placeholder="Jelaskan secara jelas dan santun..."></textarea></div><button class="btn btn-primary btn-block" type="submit">Kirim Pengaduan</button></form>' +
            '<div id="ad-result"></div></div>' +
          '<div class="card" style="background:var(--green-950);color:#fff;border:0"><span class="eyebrow light">Alur Layanan</span><h3 style="color:#fff;font-family:var(--font-display);font-size:24px">Apa yang terjadi selanjutnya?</h3><div style="display:flex;flex-direction:column;gap:16px;margin-top:20px">' +
            [['1', 'Tiket dibuat', 'Anda menerima nomor tiket untuk pelacakan.'], ['2', 'Verifikasi & disposisi', 'Petugas meneruskan ke unit terkait.'], ['3', 'Tindak lanjut', 'Unit menangani dan memberi balasan.'], ['4', 'Selesai', 'Anda dapat melihat riwayat balasan kapan saja.']].map(x => '<div style="display:flex;gap:12px"><span style="width:30px;height:30px;border-radius:50%;background:rgba(255,255,255,.1);color:var(--gold);display:flex;align-items:center;justify-content:center;font-weight:800;font-size:12px;flex:none">' + x[0] + '</span><div><b style="font-size:13px">' + x[1] + '</b><div style="font-size:11.5px;color:rgba(255,255,255,.6)">' + x[2] + '</div></div></div>').join('') +
            '</div></div>' +
        '</div>' +
        '<div id="ad-pane-lacak" class="card hide" style="max-width:560px;margin:0 auto">' +
          '<span class="eyebrow">Lacak Tiket</span><h3 style="font-family:var(--font-display);font-size:24px">Pantau tindak lanjut.</h3><p class="muted small">Masukkan nomor tiket dan kontak yang Anda gunakan saat mengirim pengaduan.</p>' +
          '<form id="track-form"><div class="field"><label>Nomor Tiket</label><input class="input" name="tiket" placeholder="TKT-2026-0001" required></div><div class="field"><label>Kontak</label><input class="input" name="kontak" placeholder="Email atau nomor WA" required></div><button class="btn btn-primary btn-block" type="submit">Lacak Tiket</button></form><div id="track-result"></div></div>' +
      '</div></section>';
    $$('#ad-tabs .tab').forEach(t => t.onclick = () => {
      $$('#ad-tabs .tab').forEach(x => x.classList.remove('active')); t.classList.add('active');
      $('#ad-pane-baru').classList.toggle('hide', t.dataset.t !== 'baru');
      $('#ad-pane-lacak').classList.toggle('hide', t.dataset.t !== 'lacak');
    });
    $('#ad-form').onsubmit = async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      try {
        const row = await Api.createTicket({ nama: fd.get('nama'), kontak: fd.get('kontak'), kategori: fd.get('kategori'), isi: fd.get('isi') });
        await Api.log('Kirim Pengaduan', row.tiket);
        $('#ad-result').innerHTML = '<div class="alert alert-success" style="margin-top:16px">' + icon('check', 18) + '<div><b>Tiket ' + esc(row.tiket) + ' dibuat.</b> Simpan nomor ini dan lacak melalui tab “Lacak Tiket”.</div></div>';
        e.target.reset();
      } catch (err) { toast(err.message, 'err'); }
    };
    $('#track-form').onsubmit = async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const row = await Api.trackTicket(fd.get('tiket'), fd.get('kontak'));
      if (!row) { $('#track-result').innerHTML = '<div class="alert alert-danger" style="margin-top:16px">' + icon('info', 18) + ' Tiket tidak ditemukan. Periksa nomor tiket dan kontak.</div>'; return; }
      $('#track-result').innerHTML = '<div style="margin-top:18px;padding-top:16px;border-top:1px solid var(--line)">' +
        '<div style="display:flex;justify-content:space-between;gap:10px;align-items:center"><b>' + esc(row.tiket) + '</b>' + statusBadge(row.status) + '</div>' +
        '<p class="small muted" style="margin:8px 0">' + esc(row.kategori) + ' · ' + dateID(row.tanggal) + '</p><p style="font-size:13px">' + esc(row.isi) + '</p>' +
        '<div class="riwayat-item"><b>Tiket diterima</b><span>' + dateID(row.tanggal) + '</span></div>' +
        (row.balasan || []).map(b => '<div class="riwayat-item"><b>' + esc(b.oleh) + '</b><span>' + window.UI.dateTime(b.waktu) + '</span><p style="font-size:12.5px;margin:6px 0 0;color:var(--muted)">' + esc(b.isi) + '</p></div>').join('') +
        (!row.balasan || !row.balasan.length ? '<p class="small muted">Petugas sedang menindaklanjuti laporan Anda.</p>' : '') + '</div>';
    };
  }

  /* ---------------- boot ---------------- */
  const PAGES = { home, profil, guru, fasilitas, ekstrakurikuler, alumni, perpustakaan, unduhan, berita, kontak, pengaduan };

  async function boot() {
    await Api.init();
    try { await loadAll(); } catch (e) { console.error(e); toast('Gagal memuat data: ' + e.message, 'err'); return; }
    window.__siteSettings = S;
    document.title = (S.nama || 'SMPK Santa Maria') + ' — ' + (S.slogan || 'Cerdas, Terampil dan Berkarakter');
    mountHeader(); mountFooter(); window.UI.bindTheme();
    const page = document.body.dataset.page;
    if (PAGES[page]) {
      try { await PAGES[page](); } catch (e) { console.error(e); $('#app').innerHTML = '<section class="section"><div class="container"><div class="alert alert-danger">' + icon('info', 18) + ' Terjadi kesalahan saat memuat halaman: ' + esc(e.message) + '</div></div></section>'; }
    }
    initReveal();
  }
  document.addEventListener('DOMContentLoaded', boot);
})();
