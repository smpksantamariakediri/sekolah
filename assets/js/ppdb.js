/* =========================================================
   PPDB — informasi publik & pendaftaran akun
   ========================================================= */
(function () {
  const { $, $$, esc, rupiah, dateID, icon, logo, toast, mountHeader, mountFooter,
    initReveal, statusBadge, emptyState } = window.UI;
  let S = {};

  const STATUS_TEXT = {
    accepted: ['Selamat!', 'Ananda dinyatakan DITERIMA.'],
    waiting: ['Cadangan', 'Ananda masuk daftar cadangan.'],
    not_accepted: ['Belum Beruntung', 'Ananda belum diterima pada seleksi ini.'],
    reregistered: ['Daftar Ulang Selesai', 'Ananda sudah terdaftar sebagai siswa.'],
    verified: ['Terverifikasi', 'Berkas ananda telah diverifikasi panitia.'],
    submitted: ['Menunggu Verifikasi', 'Berkas ananda sedang diperiksa panitia.'],
    rejected: ['Berkas Ditolak', 'Silakan perbaiki berkas melalui portal.'],
    draft: ['Draft', 'Pendaftaran belum dikirim.']
  };

  async function loadSettings() {
    await Api.init();
    const rows = await Api.list('pengaturan');
    S = rows[0] || {};
    window.__siteSettings = S;
    mountHeader(); mountFooter(); window.UI.bindTheme();
    document.title = 'PPDB ' + ((S.ppdb && S.ppdb.tahun) || '2027/2028') + ' — ' + (S.nama || 'SMPK Santa Maria Kediri');
  }

  /* ---------------- halaman informasi ---------------- */
  async function info() {
    await loadSettings();
    const [kuota, jalur, gelombang, syarat] = await Promise.all([
      Api.list('kuota'), Api.list('jalur'), Api.list('gelombang'), Api.list('syarat')
    ]);
    const ppdb = S.ppdb || {};
    const totalKuota = kuota.reduce((a, k) => a + Number(k.kuota || 0), 0);
    const biayaMin = Math.min.apply(null, gelombang.map(g => Number(g.biaya || 0)));
    const gelAktif = gelombang.filter(g => g.aktif !== 'Tidak');

    $('#app').innerHTML =
      '<section class="ppdb-hero"><div class="container ppdb-hero-grid">' +
        '<div><span class="eyebrow light">Penerimaan Peserta Didik Baru ' + esc(ppdb.tahun || '2027/2028') + '</span>' +
        '<h1>Langkah pertama ananda, masa depan yang bermakna.</h1>' +
        '<p>Bergabunglah bersama keluarga besar SMP Katolik Santa Maria Kediri. Pendaftaran online, verifikasi berkas, pembayaran, hingga daftar ulang — semua dalam satu portal yang transparan.</p>' +
        '<div class="hero-actions" style="margin-top:26px"><a class="btn btn-gold" href="daftar.html">Daftar Sekarang ' + icon('arrow', 18) + '</a><a class="btn btn-outline-light" href="portal.html">Masuk Portal</a></div>' +
        '<p class="small" style="margin-top:18px;opacity:.75">' + icon('clock', 15) + ' Gelombang 1: ' + dateID(gelAktif[0] && gelAktif[0].mulai) + ' – ' + dateID(gelAktif[0] && gelAktif[0].selesai) + '</p></div>' +
        '<div class="ppdb-status"><span class="live"><i></i> Pendaftaran ' + (ppdb.buka === false ? 'Ditutup' : 'Dibuka') + '</span>' +
          '<h3>' + (ppdb.buka === false ? 'Terima kasih atas antusiasme Anda.' : 'Dibuka untuk tahun ajaran ' + esc(ppdb.tahun || '2027/2028')) + '</h3>' +
          '<p>' + (ppdb.buka === false ? 'Pantau pengumuman resmi sekolah untuk jadwal berikutnya.' : 'Kuota terbatas. Lengkapi berkas lebih awal untuk proses yang lebih lancar.') + '</p>' +
          '<div class="ppdb-mini"><div><span>Total kuota</span><b>' + totalKuota + ' siswa</b></div><div><span>Biaya pendaftaran</span><b>' + rupiah(biayaMin) + '</b></div><div><span>Jalur</span><b>4 jalur</b></div><div><span>Program</span><b>3 program</b></div></div>' +
          (ppdb.hasilDiumumkan ? '<a class="btn btn-gold btn-block" style="margin-top:16px" href="#cek-hasil">Cek Hasil Seleksi</a>' : '') +
        '</div>' +
      '</div></section>' +

      '<section class="section"><div class="container"><div class="section-head reveal"><span class="eyebrow">Alur Pendaftaran</span><h2>Lima langkah, satu tujuan.</h2><p>Seluruh proses dapat diselesaikan dari rumah melalui ponsel atau komputer.</p></div>' +
        '<div class="steps-row reveal">' +
          [['Buat akun', 'Daftarkan email dan nomor WhatsApp aktif.'], ['Isi formulir', 'Lengkapi data diri dan pilihan program.'], ['Unggah berkas', 'Foto/scan dokumen sesuai persyaratan.'], ['Bayar & verifikasi', 'Transfer biaya pendaftaran, unggah bukti.'], ['Pengumuman', 'Cek hasil, lalu lakukan daftar ulang.']]
            .map((x, i) => '<div class="step-card"><div class="step-num">' + (i + 1) + '</div><h4>' + x[0] + '</h4><p>' + x[1] + '</p></div>').join('') +
        '</div></div></section>' +

      '<section class="section" style="background:var(--surface-2)"><div class="container"><div class="section-head reveal"><span class="eyebrow">Jalur Pendaftaran</span><h2>Pilih jalur yang paling sesuai.</h2></div>' +
        '<div class="jalur-grid reveal">' + jalur.filter(j => j.aktif !== 'Tidak').map((j, i) =>
          '<div class="jalur-card"><div class="no">0' + (i + 1) + '</div><h4>' + esc(j.nama) + '</h4><p>' + esc(j.deskripsi) + '</p></div>').join('') + '</div></div></section>' +

      '<section class="section"><div class="container"><div class="section-head reveal"><span class="eyebrow">Kuota</span><h2>Kuota per program dan jalur.</h2><p>Jumlah dapat menyesuaikan kebijakan panitia dan hasil verifikasi.</p></div>' +
        '<div class="card reveal" style="padding:8px"><div class="table-wrap"><table class="data"><thead><tr><th>Program</th>' +
          ['Zonasi', 'Afirmasi', 'Prestasi', 'Perpindahan Orang Tua'].map(j => '<th class="nowrap">' + j + '</th>').join('') + '<th>Total</th></tr></thead><tbody>' +
          (window.MASTER.PROGRAMS).map(p => {
            const cells = ['Zonasi', 'Afirmasi', 'Prestasi', 'Perpindahan Orang Tua'].map(j => {
              const q = kuota.find(k => k.program === p && k.jalur === j);
              return '<td><b>' + (q ? q.kuota : 0) + '</b><div class="small muted">terisi ' + (q ? q.terisi || 0 : 0) + '</div></td>';
            }).join('');
            const tot = kuota.filter(k => k.program === p).reduce((a, k) => a + Number(k.kuota || 0), 0);
            return '<tr><td><b>' + esc(p) + '</b></td>' + cells + '<td><b>' + tot + '</b></td></tr>';
          }).join('') +
        '</tbody></table></div></div></div></section>' +

      '<section class="section" style="background:var(--surface-2)"><div class="container grid-2" style="align-items:start">' +
        '<div class="reveal"><span class="eyebrow">Persyaratan</span><h2 style="font-size:30px;margin:8px 0 16px">Berkas yang perlu disiapkan.</h2><div style="display:flex;flex-direction:column;gap:10px">' +
          syarat.filter(s => s.aktif !== 'Tidak').map(s => '<div class="dl-item" style="padding:14px 16px;border:1px solid var(--line);border-radius:12px;background:var(--surface)"><div class="dl-ic">' + icon('file', 20) + '</div><div class="dl-info"><b>' + esc(s.nama) + '</b><span class="small muted">' + esc(s.keterangan) + '</span></div>' + (s.wajib === 'Ya' ? '<span class="badge badge-green">Wajib</span>' : '<span class="badge badge-gray">Opsional</span>') + '</div>').join('') +
        '</div></div>' +
        '<div class="reveal"><span class="eyebrow">Jadwal</span><h2 style="font-size:30px;margin:8px 0 16px">Gelombang pendaftaran.</h2><div class="card"><div class="timeline">' +
          gelombang.map(g => '<div class="tl-item"><h4>' + esc(g.nama) + (g.aktif !== 'Tidak' ? ' <span class="badge badge-green">Aktif</span>' : '') + '</h4><p>' + dateID(g.mulai) + ' – ' + dateID(g.selesai) + ' · Biaya ' + rupiah(g.biaya) + '</p></div>').join('') +
          '<div class="tl-item"><h4>Pengumuman hasil</h4><p>Diumumkan melalui portal PPDB dan halaman ini.</p></div>' +
          '<div class="tl-item"><h4>Daftar ulang</h4><p>Dilakukan online melalui portal setelah dinyatakan diterima.</p></div>' +
        '</div></div><div class="alert alert-info" style="margin-top:16px">' + icon('info', 18) + '<div>Calon peserta didik yang diterima wajib melakukan daftar ulang sesuai jadwal. Jika tidak, kuota dapat dialihkan ke daftar cadangan.</div></div></div>' +
      '</div></section>' +

      '<section class="section" id="cek-hasil"><div class="container grid-2" style="align-items:start">' +
        '<div class="reveal"><span class="eyebrow">Pengumuman</span><h2 style="font-size:32px;margin:8px 0 10px">Cek hasil seleksi.</h2><p class="muted" style="font-size:14px">Masukkan nomor pendaftaran dan NIK yang digunakan saat mendaftar. Hasil hanya dapat dilihat oleh pemilik data.</p>' +
          '<div class="alert alert-warn" style="margin-top:18px">' + icon('shield', 18) + '<div>Jaga kerahasiaan nomor pendaftaran dan NIK Anda. Panitia tidak pernah meminta kata sandi melalui pesan singkat.</div></div>' +
          '<div class="card" style="margin-top:18px;background:var(--green-950);color:#fff;border:0"><span class="eyebrow light">Butuh bantuan?</span><h3 style="color:#fff;font-family:var(--font-display);font-size:22px;margin:6px 0">Hubungi panitia PPDB</h3><p style="font-size:13px;color:rgba(255,255,255,.7)">WhatsApp ' + esc(ppdb.kontak || S.kontak || '0878-0594-8650') + '<br>Senin–Jumat, 07.00–15.00 WIB</p></div></div>' +
        '<div class="check-result reveal"><h3 style="margin:0 0 4px;font-family:var(--font-display);font-size:22px">Formulir pengecekan</h3><p class="small muted" style="margin:0 0 18px">Data diproses sesuai kebijakan privasi sekolah.</p>' +
          '<form id="cek-form"><div class="field"><label>Nomor Pendaftaran <span class="req">*</span></label><input class="input" name="no" placeholder="PPDB-2027-0001" required></div><div class="field"><label>NIK <span class="req">*</span></label><input class="input" name="nik" inputmode="numeric" placeholder="16 digit NIK" required></div><button class="btn btn-primary btn-block" type="submit">Lihat Hasil ' + icon('search', 16) + '</button></form>' +
          '<div id="cek-out" style="margin-top:18px"></div>' +
          '<p class="small muted" style="margin-top:18px">Coba demo: <b>PPDB-2027-0001</b> dengan NIK <b>3571015201140001</b></p>' +
        '</div>' +
      '</div></section>' +

      '<section class="section" style="background:var(--surface-2)"><div class="container" style="max-width:820px"><div class="section-head reveal"><span class="eyebrow">FAQ</span><h2>Pertanyaan yang sering diajukan.</h2></div><div class="reveal" style="display:flex;flex-direction:column;gap:10px">' +
        [['Apakah pendaftaran bisa dilakukan tanpa datang ke sekolah?', 'Ya. Pendaftaran, unggah berkas, pembayaran, hingga daftar ulang dilakukan online. Kunjungan sekolah hanya diperlukan bila panitia meminta verifikasi tambahan.'],
        ['Bagaimana jika belum memiliki ijazah SD?', 'Lulusan tahun berjalan dapat mengunggah Surat Keterangan Lulus sementara. Ijazah asli diserahkan saat daftar ulang.'],
        ['Apakah bisa memilih lebih dari satu program?', 'Calon peserta didik memilih satu program dan satu jalur. Pilihan dapat diubah sebelum berkas dikirim.'],
        ['Bagaimana cara membayar biaya pendaftaran?', 'Pembayaran dilakukan melalui transfer bank ke rekening resmi sekolah, lalu unggah bukti transfer di portal. Pembayaran tunai dapat dilakukan di sekolah.'],
        ['Kapan hasil seleksi diumumkan?', 'Hasil diumumkan sesuai jadwal gelombang. Anda dapat memeriksanya di halaman ini atau melalui portal pendaftar.']]
          .map(x => '<details class="faq-item"><summary>' + x[0] + '</summary><p>' + x[1] + '</p></details>').join('') +
      '</div></div></section>';

    $('#cek-form').onsubmit = async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const out = $('#cek-out');
      out.innerHTML = '<div class="empty">' + icon('clock', 28) + '<p>Memeriksa data...</p></div>';
      try {
        const r = await Api.checkResult(fd.get('no'), fd.get('nik'));
        if (!r) { out.innerHTML = '<div class="alert alert-danger">' + icon('info', 18) + '<div>Data tidak ditemukan. Periksa kembali nomor pendaftaran dan NIK.</div></div>'; return; }
        if (!r.diumumkan) { out.innerHTML = '<div class="alert alert-warn">' + icon('clock', 18) + '<div><b>Hasil belum diumumkan.</b> Pantau halaman ini atau portal pendaftar sesuai jadwal.</div></div>'; return; }
        const st = STATUS_TEXT[r.status] || [window.MASTER.STATUS_LABEL[r.status] || r.status, ''];
        const cls = ['accepted', 'waiting', 'not_accepted'].includes(r.status) ? r.status : 'waiting';
        out.innerHTML = '<div class="result-card ' + cls + '"><span class="eyebrow light">Hasil Seleksi</span><div class="big">' + esc(st[0]) + '</div><p>' + esc(r.nama) + ' · ' + esc(r.program) + ' · Jalur ' + esc(r.jalur) + '</p><div class="code">' + esc(r.noPendaftaran) + '</div><div style="display:flex;gap:10px;justify-content:center;margin-top:16px;flex-wrap:wrap"><a class="btn btn-gold btn-sm" href="portal.html">Buka Portal</a><a class="btn btn-outline-light btn-sm" href="pengaduan.html">Ajukan Pertanyaan</a></div></div>' +
          '<p class="small muted center" style="margin-top:10px">' + esc(st[1]) + ' Status: ' + statusBadge(r.status) + '</p>';
      } catch (err) { out.innerHTML = '<div class="alert alert-danger">' + icon('info', 18) + ' ' + esc(err.message) + '</div>'; }
    };
    initReveal();
  }

  /* ---------------- halaman daftar akun ---------------- */
  async function register() {
    await loadSettings();
    if (Api.isApplicant()) { location.href = 'portal.html'; return; }
    const ppdb = S.ppdb || {};
    document.body.innerHTML =
      '<div class="auth-wrap">' +
        '<div class="auth-brand">' +
          '<div>' + logo('auth-logo') + '<h1>Mulai perjalanan belajar ananda.</h1><p>Buat akun pendaftar PPDB ' + esc(ppdb.tahun || '2027/2028') + ' ' + esc(S.nama || 'SMP Katolik Santa Maria Kediri') + '. Satu akun untuk seluruh proses penerimaan.</p>' +
          '<div class="auth-features"><div>' + icon('check', 18) + ' Formulir bertahap yang mudah diisi</div><div>' + icon('check', 18) + ' Unggah dokumen langsung dari ponsel</div><div>' + icon('check', 18) + ' Pantau verifikasi dan pembayaran</div><div>' + icon('check', 18) + ' Cek hasil seleksi secara mandiri</div></div></div>' +
          '<p class="small" style="position:relative;z-index:1">© ' + new Date().getFullYear() + ' ' + esc(S.nama || 'SMPK Santa Maria Kediri') + ' · <a href="index.html" style="color:var(--gold)">Kembali ke situs</a></p>' +
        '</div>' +
        '<div class="auth-panel"><div class="auth-box">' +
          '<span class="eyebrow">Pendaftaran Akun</span><h2>Buat akun pendaftar.</h2><p class="lead">Sudah memiliki akun? <a href="portal.html" style="color:var(--green);font-weight:700">Masuk ke portal</a></p>' +
          '<form id="reg-form">' +
            '<div class="field"><label>Nama lengkap calon peserta didik <span class="req">*</span></label><input class="input" name="nama" required placeholder="Sesuai akta kelahiran"></div>' +
            '<div class="field"><label>Email aktif <span class="req">*</span></label><input class="input" type="email" name="email" required placeholder="nama@email.com"></div>' +
            '<div class="field"><label>Nomor WhatsApp <span class="req">*</span></label><input class="input" name="hp" inputmode="tel" required placeholder="08xxxxxxxxxx"></div>' +
            '<div class="form-grid-2"><div class="field"><label>Kata sandi <span class="req">*</span></label><input class="input" type="password" name="password" minlength="6" required placeholder="Minimal 6 karakter"></div>' +
            '<div class="field"><label>Ulangi kata sandi <span class="req">*</span></label><input class="input" type="password" name="password2" minlength="6" required placeholder="Ulangi kata sandi"></div></div>' +
            '<label class="radio-card" style="margin-bottom:14px"><input type="checkbox" name="setuju" required><span><b>Setuju dengan ketentuan</b><span>Saya menyatakan data yang saya isi benar dan menyetujui pemrosesan data untuk keperluan PPDB.</span></span></label>' +
            '<button class="btn btn-primary btn-block btn-lg" type="submit">Buat Akun & Lanjutkan ' + icon('arrow', 18) + '</button>' +
          '</form>' +
          '<div id="reg-msg" style="margin-top:14px"></div>' +
          '<p class="small muted" style="margin-top:18px">Dengan mendaftar, Anda menyetujui kebijakan privasi sekolah. Data hanya digunakan untuk proses penerimaan peserta didik.</p>' +
        '</div></div>' +
      '</div>';

    $('#reg-form').onsubmit = async (e) => {
      e.preventDefault();
      const btn = $('button[type=submit]', e.target);
      const fd = new FormData(e.target);
      if (fd.get('password') !== fd.get('password2')) { $('#reg-msg').innerHTML = '<div class="alert alert-danger">' + icon('info', 18) + '<div>Kata sandi dan ulangannya tidak sama.</div></div>'; return; }
      btn.disabled = true; btn.textContent = 'Memproses...';
      try {
        await Api.registerApplicant({ nama: fd.get('nama').trim(), email: fd.get('email').trim(), hp: fd.get('hp').trim(), password: fd.get('password') });
        toast('Akun berhasil dibuat. Selamat datang!');
        location.href = 'portal.html';
      } catch (err) {
        $('#reg-msg').innerHTML = '<div class="alert alert-danger">' + icon('info', 18) + '<div>' + esc(err.message) + '</div></div>';
        btn.disabled = false; btn.innerHTML = 'Buat Akun & Lanjutkan ' + icon('arrow', 18);
      }
    };
  }

  document.addEventListener('DOMContentLoaded', async () => {
    const page = document.body.dataset.page;
    try {
      if (page === 'ppdb') await info();
      else if (page === 'daftar') await register();
    } catch (e) {
      console.error(e);
      const app = $('#app') || document.body;
      app.innerHTML = '<section class="section"><div class="container"><div class="alert alert-danger">' + icon('info', 18) + ' Gagal memuat halaman: ' + esc(e.message) + '</div></div></section>';
    }
  });
})();
