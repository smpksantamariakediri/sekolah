/* =========================================================
   PORTAL PENDAFTAR PPDB
   ========================================================= */
(function () {
  const { $, $$, esc, rupiah, dateID, dateTime, icon, logo, toast, modal, confirmDialog,
    statusBadge, emptyState, barcode, printDoc, mountHeader, mountFooter } = window.UI;

  let S = {};
  let ME = null;
  let TAGIHAN = [];
  let PEMBAYARAN = [];
  let SISWA = null;
  let NOTIFS = [];
  let GEL = [];
  let TAB = 'ringkasan';
  let STEP = 1;
  let DOCS = {};

  const PP = () => S.ppdb || {};
  const TAHUN = () => PP().tahun || '2027/2028';
  const REQUIRED_DOCS = ['kk', 'akta', 'ijazah', 'rapor', 'foto'];
  const DOC_META = {
    kk: { label: 'Kartu Keluarga', hint: 'Foto/scan KK asli', ic: 'users' },
    akta: { label: 'Akta Kelahiran', hint: 'Foto/scan akta', ic: 'file' },
    ijazah: { label: 'Ijazah / SKL SD', hint: 'Boleh menyusul bila lulus tahun ini', ic: 'graduation' },
    rapor: { label: 'Rapor Kelas IV–VI', hint: 'Gabungkan dalam satu PDF', ic: 'book' },
    foto: { label: 'Pas Foto 3×4', hint: 'Latar merah/biru, terbaru', ic: 'idcard' },
    prestasi: { label: 'Sertifikat Prestasi', hint: 'Wajib untuk jalur Prestasi', ic: 'award' }
  };
  const LOCKED = ['submitted', 'verified', 'accepted', 'waiting', 'not_accepted', 'reregistered'];
  const isLocked = () => LOCKED.includes(ME.status);
  const canEdit = () => ['draft', 'rejected'].includes(ME.status);
  const isRealUrl = (u) => /^(data:|https?:)/.test(String(u || ''));
  const unread = () => NOTIFS.filter(n => !(n.readBy || []).includes(ME.id)).length;
  const firstName = () => String(ME.nama || '').split(' ')[0];

  async function boot() {
    await Api.init();
    try {
      const rows = await Api.list('pengaturan');
      S = rows[0] || {};
      window.__siteSettings = S;
      GEL = (await Api.list('gelombang')).filter(g => g.aktif !== 'Tidak');
    } catch (e) { console.error(e); }
    document.title = 'Portal PPDB ' + TAHUN() + ' — ' + (S.nama || 'SMPK Santa Maria Kediri');
    if (Api.isApplicant()) {
      await loadMe();
      if (ME) { await refreshData(); renderApp(); return; }
    }
    renderLogin();
  }

  async function loadMe() {
    const u = Api.me();
    if (!u) { ME = null; return; }
    ME = await Api.getApplicant(u.id);
    if (!ME) ME = u;
    DOCS = Object.assign({}, ME.dokumen || {});
  }

  async function refreshData() {
    try {
      const [tags, pays, notifs] = await Promise.all([Api.list('tagihan'), Api.list('pembayaran'), Api.list('notifikasi')]);
      TAGIHAN = tags.filter(t => t.pendaftarId === ME.id);
      PEMBAYARAN = pays.filter(p => p.pendaftarId === ME.id).sort((a, b) => new Date(b.tanggal) - new Date(a.tanggal));
      NOTIFS = notifs.filter(n => n.targetRole === 'Calon Peserta Didik' || n.targetRole === 'all')
        .sort((a, b) => new Date(b.tanggal) - new Date(a.tanggal));
      if (ME.status === 'reregistered') {
        const students = await Api.list('siswa');
        SISWA = students.find(x => x.asalPendaftar === ME.id) || null;
      }
    } catch (e) { console.error(e); }
  }

  /* ---------------- login ---------------- */
  function renderLogin() {
    document.body.innerHTML =
      '<div class="auth-wrap">' +
        '<div class="auth-brand">' +
          '<div>' + logo('auth-logo') +
            '<h1>Portal Pendaftar PPDB</h1>' +
            '<p>Satu akun untuk mengikuti seluruh proses penerimaan peserta didik baru ' + esc(S.nama || 'SMP Katolik Santa Maria Kediri') + ' tahun ajaran ' + esc(TAHUN()) + '.</p>' +
            '<div class="auth-features">' +
              '<div>' + icon('check', 18) + ' Lengkapi formulir dan unggah dokumen</div>' +
              '<div>' + icon('check', 18) + ' Pantau verifikasi berkas & pembayaran</div>' +
              '<div>' + icon('check', 18) + ' Cetak kartu peserta dan cek hasil</div>' +
              '<div>' + icon('check', 18) + ' Daftar ulang online dan terima NIS</div>' +
            '</div>' +
          '</div>' +
          '<p class="small" style="position:relative;z-index:1">© ' + new Date().getFullYear() + ' ' + esc(S.nama || 'SMPK Santa Maria Kediri') + ' · <a href="index.html" style="color:var(--gold)">Kembali ke situs</a></p>' +
        '</div>' +
        '<div class="auth-panel"><div class="auth-box">' +
          '<button class="icon-btn theme-toggle" style="float:right" aria-label="Ganti tema">' + icon('sun') + '</button>' +
          '<span class="eyebrow">Portal PPDB ' + esc(TAHUN()) + '</span><h2>Masuk ke portal.</h2>' +
          '<p class="lead">Gunakan email dan kata sandi yang Anda buat saat mendaftar.</p>' +
          '<form id="login-form">' +
            '<div class="field"><label>Email</label><input class="input" type="email" name="email" required placeholder="nama@email.com" autocomplete="username"></div>' +
            '<div class="field"><label>Kata sandi</label><input class="input" type="password" name="password" required placeholder="Kata sandi" autocomplete="current-password"></div>' +
            '<button class="btn btn-primary btn-block btn-lg" type="submit">Masuk ' + icon('arrow', 18) + '</button>' +
          '</form>' +
          '<div id="login-msg" style="margin-top:14px"></div>' +
          '<p class="small muted" style="margin-top:16px">Belum memiliki akun? <a href="daftar.html" style="color:var(--green);font-weight:700">Daftar PPDB</a> · <a href="pengaduan.html" style="color:var(--green)">Butuh bantuan?</a></p>' +
          '<details class="demo-accounts"><summary>Akun demo pendaftar</summary>' +
            '<div class="demo-list"><button class="chip-btn" data-demo="aurelia.widodo@email.com">Aurelia · diterima</button><button class="chip-btn" data-demo="klaudia.sari@email.com">Klaudia · perbaikan berkas</button></div>' +
            '<p class="small muted" style="margin:10px 0 0">Kata sandi demo: <b>calon123</b></p>' +
          '</details>' +
        '</div></div>' +
      '</div>';
    window.UI.bindTheme();
    const tb = $('.theme-toggle');
    if (tb) tb.innerHTML = document.documentElement.dataset.theme === 'dark' ? icon('moon') : icon('sun');
    $$('[data-demo]').forEach(b => b.onclick = () => {
      $('input[name=email]').value = b.dataset.demo;
      $('input[name=password]').value = 'calon123';
      $('input[name=password]').focus();
    });
    $('#login-form').onsubmit = async (e) => {
      e.preventDefault();
      const btn = $('button[type=submit]', e.target);
      const fd = new FormData(e.target);
      btn.disabled = true; btn.textContent = 'Memproses...';
      try {
        await Api.loginApplicant(String(fd.get('email')).trim(), fd.get('password'));
        await loadMe();
        await refreshData();
        renderApp();
      } catch (err) {
        $('#login-msg').innerHTML = '<div class="alert alert-danger">' + icon('info', 18) + '<div>' + esc(err.message) + '</div></div>';
        btn.disabled = false; btn.innerHTML = 'Masuk ' + icon('arrow', 18);
      }
    };
  }

  /* ---------------- shell ---------------- */
  function tabBtn(key, label, iconName) {
    const active = TAB === key ? 'active' : '';
    const dot = (key === 'notifikasi' && unread()) ? '<span class="dot"></span>' : '';
    return '<button class="portal-tab ' + active + '" data-tab="' + key + '">' + icon(iconName, 17) + ' ' + label + dot + '</button>';
  }

  function renderApp() {
    const stBadge = statusBadge(ME.status);
    document.body.innerHTML =
      '<div class="portal-top"><div class="portal-top-in container">' +
        '<a class="portal-brand" href="index.html">' + logo() + '<div><b>PPDB ' + esc(TAHUN()) + '</b><span>Portal Pendaftar</span></div></a>' +
        '<div class="portal-actions">' +
          '<button class="icon-btn notif-btn" data-act="notif" aria-label="Notifikasi">' + icon('bell') + (unread() ? '<span class="badge-dot">' + unread() + '</span>' : '') + '</button>' +
          '<button class="icon-btn theme-toggle" aria-label="Ganti tema">' + (document.documentElement.dataset.theme === 'dark' ? icon('moon') : icon('sun')) + '</button>' +
          '<a class="btn btn-sm btn-ghost" href="index.html">Situs</a>' +
          '<button class="btn btn-sm btn-ghost" data-act="logout">' + icon('logout', 16) + ' Keluar</button>' +
        '</div>' +
      '</div></div>' +
      '<div class="portal-shell">' +
        '<div class="portal-head"><div><span class="eyebrow">Portal Pendaftar</span><h1>Selamat datang, ' + esc(firstName()) + '.</h1>' +
          '<p>No. Pendaftaran <b>' + esc(ME.noPendaftaran) + '</b> · ' + stBadge + '</p></div>' +
          '<button class="btn btn-soft btn-sm" data-act="password">' + icon('lock', 16) + ' Ubah kata sandi</button>' +
        '</div>' +
        '<div class="portal-tabs">' +
          tabBtn('ringkasan', 'Ringkasan', 'home') +
          tabBtn('formulir', 'Formulir', 'edit') +
          tabBtn('pembayaran', 'Pembayaran', 'wallet') +
          tabBtn('kartu', 'Kartu Peserta', 'idcard') +
          tabBtn('hasil', 'Hasil Seleksi', 'award') +
          tabBtn('notifikasi', 'Notifikasi', 'bell') +
        '</div>' +
        '<div class="portal-grid"><div id="tab-main"></div><div class="portal-side" id="tab-side"></div></div>' +
      '</div>';

    $$('.portal-tab').forEach(b => b.onclick = () => go(b.dataset.tab));
    $('[data-act=logout]').onclick = () => {
      Api.logout();
      ME = null;
      location.href = 'portal.html';
    };
    $('[data-act=notif]').onclick = () => go('notifikasi');
    $('[data-act=password]').onclick = openPassword;
    window.UI.bindTheme();
    renderTab();
  }

  async function go(tab) {
    TAB = tab;
    if (tab === 'notifikasi' && unread()) {
      try { await Api.markNotificationsRead('Calon Peserta Didik'); await refreshData(); } catch (e) {}
    }
    renderApp();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function openPassword() {
    const m = modal({
      title: 'Ubah Kata Sandi',
      body: '<p class="small muted">Gunakan kata sandi yang kuat dan tidak dipakai di layanan lain.</p>' +
        '<form id="pw-form"><div class="field"><label>Kata sandi saat ini</label><input class="input" type="password" name="old" required></div>' +
        '<div class="field"><label>Kata sandi baru</label><input class="input" type="password" name="baru" minlength="6" required></div>' +
        '<div class="field"><label>Ulangi kata sandi baru</label><input class="input" type="password" name="ulang" minlength="6" required></div></form>' +
        '<div id="pw-msg"></div>',
      footer: '<button class="btn btn-ghost" data-x>Batal</button><button class="btn btn-primary" data-save>Simpan</button>'
    });
    $('[data-x]', m.el).onclick = m.close;
    $('[data-save]', m.el).onclick = async () => {
      const fd = new FormData($('#pw-form', m.el));
      if (fd.get('baru') !== fd.get('ulang')) { $('#pw-msg', m.el).innerHTML = '<div class="alert alert-danger">Ulangi kata sandi baru dengan tepat.</div>'; return; }
      try {
        await Api.changePassword(fd.get('old'), fd.get('baru'));
        m.close(); toast('Kata sandi berhasil diubah.');
      } catch (err) { $('#pw-msg', m.el).innerHTML = '<div class="alert alert-danger">' + esc(err.message) + '</div>'; }
    };
  }

  function renderTab() {
    let out;
    switch (TAB) {
      case 'formulir': out = viewForm(); break;
      case 'pembayaran': out = viewPayment(); break;
      case 'kartu': out = viewCard(); break;
      case 'hasil': out = viewResult(); break;
      case 'notifikasi': out = viewNotifs(); break;
      default: out = viewHome();
    }
    $('#tab-main').innerHTML = out.main;
    $('#tab-side').innerHTML = out.side || sideHelp();
    if (out.after) out.after();
  }

  /* ---------------- sidebars ---------------- */
  function sideIdentity() {
    return '<div class="id-card"><span class="lbl">Nomor Pendaftaran</span><div class="no">' + esc(ME.noPendaftaran) + '</div>' +
      '<div class="nm">' + esc(ME.nama) + '</div><div class="sub">' + esc(ME.program || 'Program belum dipilih') + (ME.jalur ? ' · ' + esc(ME.jalur) : '') + '</div>' +
      '<div class="sub" style="margin-top:8px">' + esc(ME.gelombang || '-') + ' · ' + statusBadge(ME.status) + '</div></div>';
  }

  function sideHelp() {
    const wa = String(S.wa || window.CONFIG.WHATSAPP).replace(/\D/g, '');
    return '<div class="card"><h3 style="font-size:15px;margin-bottom:4px">Butuh bantuan?</h3><p class="small muted">Panitia PPDB siap membantu pada hari kerja 07.00–15.00 WIB.</p>' +
      '<a class="btn btn-soft btn-block btn-sm" href="https://wa.me/' + wa + '" target="_blank" rel="noopener">' + icon('wha', 16) + ' WhatsApp Panitia</a>' +
      '<a class="btn btn-ghost btn-block btn-sm" style="margin-top:8px" href="pengaduan.html">Kirim Pengaduan</a></div>' +
      '<div class="card" style="background:var(--green-50);border-color:var(--green-100)"><b style="font-size:12.5px">Privasi & keamanan</b><p class="small muted" style="margin:6px 0 0">Data Anda hanya digunakan untuk proses PPDB. Jangan bagikan kata sandi kepada siapa pun.</p></div>';
  }

  /* ---------------- ringkasan ---------------- */
  function progressStage() {
    if (ME.status === 'draft') return 0;
    if (ME.status === 'submitted') return 1;
    if (ME.status === 'verified' || ME.status === 'rejected') return 2;
    if (ME.status === 'reregistered') return 4;
    return 3;
  }

  function statusSteps() {
    const labels = ['Akun', 'Formulir', 'Verifikasi', 'Hasil', 'Daftar Ulang'];
    const stage = progressStage();
    return '<div class="status-steps">' + labels.map((l, i) => {
      const cls = i < stage ? 'done' : i === stage ? 'active' : '';
      return '<div class="status-step ' + cls + '"><b>' + l + '</b></div>';
    }).join('') + '</div>';
  }

  function completeness() {
    const items = [
      ['Data diri', !!(ME.nik && ME.jk && ME.alamat && ME.asalSekolah && ME.tempatLahir && ME.tanggalLahir), 'formulir'],
      ['Data orang tua', !!(ME.namaAyah && ME.namaIbu && ME.hpOrtu), 'formulir'],
      ['Program & jalur', !!(ME.program && ME.jalur && ME.gelombang), 'formulir'],
      ['Dokumen wajib', REQUIRED_DOCS.every(k => ME.dokumen && ME.dokumen[k]), 'formulir'],
      ['Biaya pendaftaran', TAGIHAN.some(t => t.jenis === 'Biaya Pendaftaran PPDB' && t.status === 'Lunas'), 'pembayaran'],
      ['Berkas dikirim', !!ME.submittedAt, 'formulir']
    ];
    return items.map(x => '<div class="dl-item" style="padding:11px 0;border-bottom:1px solid var(--line)">' +
      '<div class="dl-ic" style="background:' + (x[1] ? 'var(--green-50)' : 'var(--surface-2)') + ';color:' + (x[1] ? 'var(--green)' : 'var(--muted)') + '">' + icon(x[1] ? 'check' : 'clock', 18) + '</div>' +
      '<div class="dl-info"><b style="font-size:12.5px">' + x[0] + '</b><span class="small muted">' + (x[1] ? 'Lengkap' : 'Perlu dilengkapi') + '</span></div>' +
      (!x[1] ? '<button class="btn btn-xs btn-ghost" data-go="' + x[2] + '">Lengkapi</button>' : '') + '</div>').join('');
  }

  function viewHome() {
    let alert = '';
    if (ME.status === 'draft') alert = '<div class="alert alert-warn">' + icon('info', 18) + '<div><b>Pendaftaran belum dikirim.</b> Lengkapi formulir dan unggah dokumen untuk melanjutkan.</div></div>';
    else if (ME.status === 'submitted') alert = '<div class="alert alert-info">' + icon('clock', 18) + '<div><b>Berkas sedang menunggu verifikasi.</b> Panitia akan memeriksa kelengkapan dokumen Anda.</div></div>';
    else if (ME.status === 'verified') alert = '<div class="alert alert-info">' + icon('shield', 18) + '<div><b>Berkas terverifikasi.</b> Ikuti pengumuman hasil seleksi melalui portal ini.</div></div>';
    else if (ME.status === 'rejected') alert = '<div class="alert alert-danger">' + icon('info', 18) + '<div><b>Berkas perlu diperbaiki.</b> ' + esc(ME.catatan || 'Silakan lengkapi dokumen dan kirim ulang.') + '</div></div>';
    else if (ME.status === 'accepted') alert = '<div class="alert alert-success">' + icon('award', 18) + '<div><b>Selamat, ananda diterima!</b> Silakan selesaikan daftar ulang melalui menu Pembayaran atau Hasil Seleksi.</div></div>';
    else if (ME.status === 'waiting') alert = '<div class="alert alert-warn">' + icon('clock', 18) + '<div><b>Ananda masuk daftar cadangan.</b> Pantau portal untuk informasi kuota yang tersedia.</div></div>';
    else if (ME.status === 'not_accepted') alert = '<div class="alert alert-danger">' + icon('info', 18) + '<div><b>Ananda belum diterima pada seleksi ini.</b> Terima kasih atas kepercayaan Anda kepada sekolah kami.</div></div>';
    else if (ME.status === 'reregistered') alert = '<div class="alert alert-success">' + icon('graduation', 18) + '<div><b>Daftar ulang selesai.</b> Ananda resmi menjadi siswa' + (SISWA ? ' dengan NIS <b>' + esc(SISWA.nis) + '</b>' : '') + '. Sampai jumpa di MPLS!</div></div>';

    return {
      main: '<div class="card"><div style="display:flex;justify-content:space-between;align-items:flex-start;gap:16px;flex-wrap:wrap">' +
          '<div><span class="eyebrow">Status Pendaftaran</span><h3 style="font-family:var(--font-display);font-size:24px;margin:6px 0 2px">' + esc(window.MASTER.STATUS_LABEL[ME.status] || ME.status) + '</h3><p class="small muted" style="margin:0">' + esc(ME.program || '-') + ' · Jalur ' + esc(ME.jalur || '-') + ' · ' + esc(ME.gelombang || '-') + '</p></div>' +
          '<div style="text-align:right"><span class="lbl small muted">Nomor pendaftaran</span><div style="font-weight:800;letter-spacing:.04em">' + esc(ME.noPendaftaran) + '</div></div>' +
        '</div>' + statusSteps() + alert + '</div>' +
        '<div class="grid-2" style="margin-top:16px;align-items:start">' +
          '<div class="card"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px"><h3 style="font-size:15px;margin:0">Kelengkapan pendaftaran</h3><span class="badge badge-gray">' + [ME.nik, ME.namaAyah, ME.program, REQUIRED_DOCS.every(k => ME.dokumen && ME.dokumen[k]), TAGIHAN.some(t => t.jenis === 'Biaya Pendaftaran PPDB' && t.status === 'Lunas')].filter(Boolean).length + '/5</span></div>' + completeness() + '</div>' +
          '<div class="card"><h3 style="font-size:15px;margin-bottom:12px">Akses cepat</h3>' +
            [['formulir', 'edit', 'Formulir pendaftaran', canEdit() ? 'Lengkapi data dan dokumen' : 'Lihat data yang telah dikirim'], ['pembayaran', 'wallet', 'Pembayaran', 'Unggah bukti transfer & kuitansi'], ['kartu', 'idcard', 'Kartu peserta', 'Cetak atau simpan dalam PDF'], ['hasil', 'award', 'Hasil seleksi', PP().hasilDiumumkan ? 'Lihat pengumuman' : 'Belum diumumkan']]
              .map(x => '<button class="quick-action" data-go="' + x[0] + '" style="width:100%;margin-bottom:8px"><div class="dl-ic">' + icon(x[1], 18) + '</div><div class="dl-info" style="text-align:left"><b>' + x[2] + '</b><span class="small muted">' + x[3] + '</span></div>' + icon('chevron', 16) + '</button>').join('') +
          '</div>' +
        '</div>',
      side: sideIdentity() + sideHelp(),
      after: bindGo
    };
  }

  function bindGo() {
    $$('[data-go]').forEach(b => b.onclick = () => go(b.dataset.go));
  }

  /* ---------------- formulir ---------------- */
  function viewForm() {
    if (isLocked()) return { main: readOnlyForm(), side: sideIdentity() + sideHelp() };
    DOCS = Object.assign({}, ME.dokumen || DOCS);
    const wz = [['1', 'Data Diri'], ['2', 'Orang Tua & Pilihan'], ['3', 'Dokumen & Kirim']];
    return {
      main: '<div class="card"><span class="eyebrow">Formulir PPDB</span><h3 style="font-family:var(--font-display);font-size:24px;margin:6px 0 2px">Lengkapi data ananda.</h3><p class="small muted">Data tersimpan setiap kali Anda menekan “Simpan & Lanjut”.</p>' +
        '<div class="wizard-steps">' + wz.map((w, i) => '<div class="wz-step ' + (STEP === i + 1 ? 'active' : STEP > i + 1 ? 'done' : '') + '"><b>' + (STEP > i + 1 ? '✓' : w[0]) + '</b> ' + w[1] + '</div>').join('') + '</div>' +
        '<form id="wz-form"><div id="wz-body"></div>' +
        '<div class="toolbar" style="margin-top:22px;justify-content:space-between"><button type="button" class="btn btn-ghost" data-back ' + (STEP === 1 ? 'style="visibility:hidden"' : '') + '>‹ Kembali</button>' +
        '<button type="submit" class="btn btn-primary">' + (STEP === 3 ? 'Kirim Pendaftaran ' + icon('check', 17) : 'Simpan & Lanjut ' + icon('arrow', 17)) + '</button></div></form></div>',
      side: sideIdentity() + '<div class="card"><h3 style="font-size:14px;margin:0 0 8px">Tips pengisian</h3><p class="small muted" style="margin:0 0 8px">Isi data sesuai akta kelahiran dan kartu keluarga.</p><p class="small muted" style="margin:0">Dokumen foto/scan akan dikompres otomatis. PDF maksimal 1,6 MB pada mode demo.</p></div>' + sideHelp(),
      after: bindForm
    };
  }

  function step1Body() {
    return '<div class="form-grid-2">' +
      '<div class="field"><label>Nama lengkap <span class="req">*</span></label><input class="input" value="' + esc(ME.nama) + '" readonly></div>' +
      '<div class="field"><label>NIK <span class="req">*</span></label><input class="input" name="nik" inputmode="numeric" minlength="16" maxlength="16" value="' + esc(ME.nik) + '" required placeholder="16 digit sesuai KK"></div>' +
      '<div class="field"><label>Jenis kelamin <span class="req">*</span></label><select class="select" name="jk" required><option value="">Pilih</option><option ' + (ME.jk === 'Laki-laki' ? 'selected' : '') + '>Laki-laki</option><option ' + (ME.jk === 'Perempuan' ? 'selected' : '') + '>Perempuan</option></select></div>' +
      '<div class="field"><label>Agama</label><select class="select" name="agama"><option value="">Pilih</option>' + ['Katolik', 'Kristen', 'Islam', 'Hindu', 'Buddha', 'Konghucu'].map(a => '<option ' + (ME.agama === a ? 'selected' : '') + '>' + a + '</option>').join('') + '</select></div>' +
      '<div class="field"><label>Tempat lahir <span class="req">*</span></label><input class="input" name="tempatLahir" value="' + esc(ME.tempatLahir) + '" required placeholder="Kota/kabupaten"></div>' +
      '<div class="field"><label>Tanggal lahir <span class="req">*</span></label><input class="input" type="date" name="tanggalLahir" value="' + esc(ME.tanggalLahir) + '" required></div>' +
      '<div class="field" style="grid-column:1/-1"><label>Alamat lengkap <span class="req">*</span></label><textarea class="textarea" name="alamat" required placeholder="Jalan, RT/RW, kelurahan, kecamatan">' + esc(ME.alamat) + '</textarea></div>' +
      '<div class="field"><label>Asal sekolah SD <span class="req">*</span></label><input class="input" name="asalSekolah" value="' + esc(ME.asalSekolah) + '" required placeholder="Nama SD"></div>' +
      '<div class="field"><label>NPSN sekolah asal</label><input class="input" name="npsn" value="' + esc(ME.npsn) + '" placeholder="8 digit NPSN"></div>' +
      '<div class="field"><label>Nomor WhatsApp aktif <span class="req">*</span></label><input class="input" name="hp" inputmode="tel" value="' + esc(ME.hp) + '" required></div>' +
    '</div>';
  }

  function step2Body() {
    return '<div class="field"><label>Program <span class="req">*</span></label><div class="radio-cards">' +
        window.MASTER.PROGRAMS.map(p => '<label class="radio-card"><input type="radio" name="program" value="' + p + '" ' + (ME.program === p ? 'checked' : '') + ' required><span><b>' + p + '</b><span>' + ({ 'Reguler': 'Pembelajaran Kurikulum Merdeka dengan penguatan karakter.', 'Bilingual': 'Penguatan bahasa Inggris dalam pembelajaran harian.', 'Kelas Prestasi': 'Pendampingan intensif olimpiade dan prestasi akademik.' }[p] || '') + '</span></span></label>').join('') +
      '</div></div>' +
      '<div class="field"><label>Jalur pendaftaran <span class="req">*</span></label><div class="radio-cards">' +
        window.MASTER.JALUR.map(j => '<label class="radio-card"><input type="radio" name="jalur" value="' + j + '" ' + (ME.jalur === j ? 'checked' : '') + ' required><span><b>' + j + '</b><span>' + ({ 'Zonasi': 'Prioritas domisili terdekat sekolah.', 'Afirmasi': 'Keluarga ekonomi tidak mampu / disabilitas.', 'Prestasi': 'Berdasarkan prestasi akademik atau non-akademik.', 'Perpindahan Orang Tua': 'Anak dari orang tua pindah tugas/domisili.' }[j] || '') + '</span></span></label>').join('') +
      '</div></div>' +
      '<div class="form-grid-2">' +
        '<div class="field"><label>Gelombang <span class="req">*</span></label><select class="select" name="gelombang" required><option value="">Pilih gelombang</option>' + GEL.map(g => '<option ' + (ME.gelombang === g.nama ? 'selected' : '') + '>' + esc(g.nama) + '</option>').join('') + '</select></div>' +
        '<div class="field"><label>Nilai rata-rata rapor</label><input class="input" type="number" name="nilaiRapor" min="0" max="100" step="0.01" value="' + Number(ME.nilaiRapor || 0) + '" placeholder="0–100"></div>' +
        '<div class="field"><label>Prestasi terbaik (opsional)</label><input class="input" name="prestasi" value="' + esc(ME.prestasi) + '" placeholder="Contoh: Juara 1 OSN IPA Kota"></div>' +
        '<div class="field"><label>Jarak rumah ke sekolah (km)</label><input class="input" type="number" name="jarak" min="0" step="0.1" value="' + Number(ME.jarak || 0) + '"></div>' +
      '</div>' +
      '<div class="form-grid-2"><div class="field"><label>Nama ayah <span class="req">*</span></label><input class="input" name="namaAyah" value="' + esc(ME.namaAyah) + '" required></div>' +
      '<div class="field"><label>Nama ibu <span class="req">*</span></label><input class="input" name="namaIbu" value="' + esc(ME.namaIbu) + '" required></div>' +
      '<div class="field"><label>Pekerjaan orang tua</label><input class="input" name="pekerjaanOrtu" value="' + esc(ME.pekerjaanOrtu) + '"></div>' +
      '<div class="field"><label>WhatsApp orang tua <span class="req">*</span></label><input class="input" name="hpOrtu" inputmode="tel" value="' + esc(ME.hpOrtu) + '" required></div></div>';
  }

  function uploadBox(key, d) {
    const meta = DOC_META[key];
    const req = REQUIRED_DOCS.includes(key);
    const link = d && isRealUrl(d.url) ? '<a href="' + esc(d.url) + '" target="_blank" rel="noopener">Lihat</a>' : '';
    return '<div class="upload"><label>' + icon(meta.ic, 20) + '<div><b>' + meta.label + (req ? ' <span class="req">*</span>' : ' <span class="badge badge-gray">Opsional</span>') + '</b><div class="small muted">' + meta.hint + '</div></div>' +
      '<input type="file" data-doc="' + key + '" accept="image/*,.pdf"></label>' +
      '<div class="file">' + (d ? icon('check', 13) + ' ' + esc(d.nama || 'Berkas tersimpan') + ' · ' + link : 'Belum diunggah') + '</div>' +
      '<div style="margin-top:6px">' + (d ? '<button type="button" class="btn btn-xs btn-ghost" data-rmdoc="' + key + '">Hapus</button>' : '') + '</div></div>';
  }

  function step3Body() {
    const missing = REQUIRED_DOCS.filter(k => !DOCS[k]);
    return '<div class="alert alert-info" style="margin-bottom:16px">' + icon('upload', 18) + '<div>Unggah foto atau scan dokumen. Format JPG, PNG, atau PDF. Pastikan tulisan terbaca jelas.</div></div>' +
      '<div class="upload-grid">' + Object.keys(DOC_META).map(k => uploadBox(k, DOCS[k])).join('') + '</div>' +
      '<div class="card" style="margin-top:18px;background:var(--surface-2)"><h4 style="font-size:13px;margin:0 0 10px">Ringkasan pilihan</h4>' +
        '<div class="form-grid-3"><div><span class="small muted">Program</span><div><b>' + esc(ME.program || '-') + '</b></div></div><div><span class="small muted">Jalur</span><div><b>' + esc(ME.jalur || '-') + '</b></div></div><div><span class="small muted">Gelombang</span><div><b>' + esc(ME.gelombang || '-') + '</b></div></div></div></div>' +
      '<label class="radio-card" style="margin-top:16px"><input type="checkbox" name="setuju" required><span><b>Saya menyatakan data dan berkas yang saya kirim benar.</b><span>Saya memahami bahwa data palsu dapat menggugurkan pendaftaran, dan menyetujui pemrosesan data untuk keperluan PPDB.</span></span></label>' +
      (missing.length ? '<p class="small" style="color:var(--red);margin-top:10px">Dokumen belum lengkap: ' + missing.map(k => DOC_META[k].label).join(', ') + '</p>' : '');
  }

  function renderStepBody() {
    const body = $('#wz-body');
    if (!body) return;
    body.innerHTML = STEP === 1 ? step1Body() : STEP === 2 ? step2Body() : step3Body();
    const back = $('[data-back]');
    if (back) back.onclick = () => { STEP = Math.max(1, STEP - 1); renderTab(); };
    $$('[data-doc]').forEach(inp => inp.onchange = () => handleDoc(inp.dataset.doc, inp.files[0], inp));
    $$('[data-rmdoc]').forEach(b => b.onclick = async () => {
      DOCS[b.dataset.rmdoc] = null;
      try { ME = await Api.updateApplicant({ dokumen: DOCS }); } catch (e) { toast(e.message, 'err'); }
      renderTab();
    });
  }

  async function handleDoc(key, file, input) {
    if (!file) return;
    if (!(file.type.startsWith('image/') || file.type === 'application/pdf')) return toast('Gunakan berkas gambar atau PDF.', 'err');
    const box = input.closest('.upload');
    const info = $('.file', box);
    if (info) info.textContent = 'Mengunggah ' + file.name + '...';
    try {
      const up = await Api.upload(file, 'dokumen-ppdb');
      DOCS[key] = { nama: up.name || file.name, url: up.url };
      ME = await Api.updateApplicant({ dokumen: DOCS });
      toast(DOC_META[key].label + ' berhasil diunggah.');
      renderTab();
    } catch (err) {
      toast(err.message, 'err');
      if (info) info.textContent = 'Gagal mengunggah. Coba lagi.';
    }
  }

  function bindForm() {
    renderStepBody();
    const form = $('#wz-form');
    if (!form) return;
    form.onsubmit = async (e) => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      const fd = new FormData(form);
      try {
        if (STEP === 1) {
          ME = await Api.updateApplicant({
            nik: String(fd.get('nik') || '').trim(), jk: fd.get('jk'), agama: fd.get('agama'),
            tempatLahir: fd.get('tempatLahir'), tanggalLahir: fd.get('tanggalLahir'), alamat: fd.get('alamat'),
            asalSekolah: fd.get('asalSekolah'), npsn: fd.get('npsn'), hp: fd.get('hp')
          });
          STEP = 2; renderTab();
          toast('Data diri tersimpan.');
        } else if (STEP === 2) {
          ME = await Api.updateApplicant({
            program: fd.get('program'), jalur: fd.get('jalur'), gelombang: fd.get('gelombang'),
            nilaiRapor: Number(fd.get('nilaiRapor')) || 0, prestasi: fd.get('prestasi'), jarak: Number(fd.get('jarak')) || 0,
            namaAyah: fd.get('namaAyah'), namaIbu: fd.get('namaIbu'), pekerjaanOrtu: fd.get('pekerjaanOrtu'), hpOrtu: fd.get('hpOrtu')
          });
          STEP = 3; renderTab();
          toast('Data orang tua dan pilihan tersimpan.');
        } else {
          const missing = REQUIRED_DOCS.filter(k => !DOCS[k]);
          if (missing.length) return toast('Lengkapi dokumen: ' + missing.map(k => DOC_META[k].label).join(', '), 'err');
          ME = await Api.updateApplicant({ dokumen: DOCS });
          await Api.submitApplication(ME.id);
          await loadMe(); await refreshData();
          STEP = 1;
          toast('Pendaftaran berhasil dikirim. Silakan lanjutkan pembayaran.');
          TAB = 'pembayaran'; renderApp();
        }
      } catch (err) { toast(err.message, 'err'); }
    };
  }

  function readOnlyForm() {
    const row = (l, v) => '<tr><th style="width:38%">' + l + '</th><td>' + (esc(v) || '-') + '</td></tr>';
    const docs = Object.keys(DOC_META).map(k => {
      const d = ME.dokumen && ME.dokumen[k];
      return '<div class="dl-item" style="padding:10px 0;border-bottom:1px solid var(--line)"><div class="dl-ic" style="background:' + (d ? 'var(--green-50)' : 'var(--surface-2)') + ';color:' + (d ? 'var(--green)' : 'var(--muted)') + '">' + icon(d ? 'check' : 'close', 17) + '</div><div class="dl-info"><b style="font-size:12.5px">' + DOC_META[k].label + '</b><span class="small muted">' + (d ? esc(d.nama || 'Tersimpan') : 'Belum diunggah') + '</span></div>' + (d && isRealUrl(d.url) ? '<a class="btn btn-xs btn-ghost" href="' + esc(d.url) + '" target="_blank" rel="noopener">Lihat</a>' : '') + '</div>';
    }).join('');
    return '<div class="alert alert-info">' + icon('lock', 18) + '<div><b>Formulir telah dikirim dan dikunci.</b> Perubahan data dapat diajukan melalui panitia PPDB.</div></div>' +
      '<div class="card"><div style="display:flex;justify-content:space-between;align-items:center"><h3 style="font-size:15px;margin:0">Data pendaftaran</h3>' + statusBadge(ME.status) + '</div>' +
      '<table class="info-table" style="margin-top:10px"><tbody>' + row('Nama lengkap', ME.nama) + row('NIK', ME.nik) + row('Jenis kelamin', ME.jk) + row('Tempat, tanggal lahir', (ME.tempatLahir || '-') + ', ' + dateID(ME.tanggalLahir)) + row('Agama', ME.agama) + row('Alamat', ME.alamat) + row('Asal sekolah', ME.asalSekolah) + row('Nama ayah', ME.namaAyah) + row('Nama ibu', ME.namaIbu) + row('Program / jalur', (ME.program || '-') + ' / ' + (ME.jalur || '-')) + row('Gelombang', ME.gelombang) + row('Nilai rapor', ME.nilaiRapor) + row('Prestasi', ME.prestasi) + row('Waktu kirim', ME.submittedAt ? dateTime(ME.submittedAt) : '-') + '</tbody></table></div>' +
      '<div class="card" style="margin-top:16px"><h3 style="font-size:15px;margin:0 0 6px">Dokumen</h3>' + docs + (ME.catatan && ME.status === 'rejected' ? '<div class="alert alert-danger" style="margin-top:12px">' + esc(ME.catatan) + '</div>' : '') + '</div>';
  }

  /* ---------------- pembayaran ---------------- */
  function bankCard() {
    const bank = window.CONFIG.BANK || {};
    return '<div class="card" style="background:var(--green-950);color:#fff;border:0"><span class="eyebrow light">Rekening Resmi</span><h3 style="color:#fff;font-family:var(--font-display);font-size:20px;margin:8px 0 2px">' + esc(bank.nama || 'Bank BSI') + '</h3><div style="font-size:20px;font-weight:800;letter-spacing:.06em">' + esc(bank.nomor || '-') + '</div><p class="small" style="color:rgba(255,255,255,.65);margin:6px 0 0">a.n. ' + esc(bank.atasNama || S.nama || 'SMPK Santa Maria Kediri') + '</p></div>';
  }

  function tagihanCard(t) {
    const unpaid = t.status === 'Belum Dibayar' || t.status === 'Ditolak';
    const lastPay = PEMBAYARAN.find(p => p.tagihanId === t.id);
    return '<div class="tagihan-card"><div class="tagihan-top"><div><h4>' + esc(t.jenis) + '</h4><div class="small muted">' + (t.jenis === 'Daftar Ulang' ? 'Daftar ulang siswa baru' : 'Biaya pendaftaran') + ' · jatuh tempo ' + dateID(t.jatuhTempo) + '</div></div>' +
      '<div style="text-align:right"><div class="nominal">' + rupiah(t.nominal) + '</div>' + statusBadge(t.status) + '</div></div>' +
      (t.noKuitansi ? '<p class="small muted" style="margin:10px 0 0">Kuitansi: <b>' + esc(t.noKuitansi) + '</b> · ' + esc(t.metode || '') + '</p>' : '') +
      (t.status === 'Menunggu Verifikasi' ? '<div class="alert alert-warn" style="margin:12px 0 0;padding:10px 12px">' + icon('clock', 16) + '<div class="small">Bukti pembayaran sedang diverifikasi bendahara.</div></div>' : '') +
      (t.status === 'Ditolak' && lastPay && lastPay.catatan ? '<div class="alert alert-danger" style="margin:12px 0 0;padding:10px 12px">' + icon('info', 16) + '<div class="small">' + esc(lastPay.catatan) + '</div></div>' : '') +
      '<div class="toolbar" style="margin-top:12px">' +
        (unpaid ? '<label class="btn btn-primary btn-sm">' + icon('upload', 15) + ' Unggah bukti transfer<input type="file" class="pay-proof" data-id="' + t.id + '" accept="image/*,.pdf" hidden></label><span class="small muted">atau bayar tunai di sekolah</span>' : '') +
        (t.status === 'Lunas' ? '<button class="btn btn-soft btn-sm" data-print-pay="' + t.id + '">' + icon('print', 15) + ' Cetak kuitansi</button>' : '') +
        (lastPay && isRealUrl(lastPay.bukti) ? '<a class="btn btn-ghost btn-sm" target="_blank" rel="noopener" href="' + esc(lastPay.bukti) + '">Lihat bukti</a>' : '') +
      '</div></div>';
  }

  function viewPayment() {
    const tagihan = TAGIHAN.slice().sort((a, b) => new Date(a.tanggal) - new Date(b.tanggal));
    const unpaid = tagihan.filter(t => t.status === 'Belum Dibayar' || t.status === 'Ditolak');
    const hasDU = tagihan.some(t => t.jenis === 'Daftar Ulang');
    const showMakeDU = ME.status === 'accepted' && !hasDU;
    return {
      main: (unpaid.length ? bankCard() + '<div class="alert alert-info" style="margin:14px 0">' + icon('info', 18) + '<div>Transfer sesuai nominal, lalu unggah bukti. Verifikasi dilakukan bendahara pada hari kerja.</div></div>' : '') +
        '<div class="card"><h3 style="font-size:15px;margin:0 0 12px">Tagihan</h3>' +
          (tagihan.length ? tagihan.map(tagihanCard).join('') : emptyState('Belum ada tagihan. Tagihan terbit setelah Anda mengirim formulir.', 'wallet')) +
          (showMakeDU ? '<div class="alert alert-success" style="margin-top:12px">' + icon('award', 18) + '<div><b>Selamat, ananda diterima!</b> Ajukan daftar ulang untuk menerima tagihan daftar ulang.</div></div><button class="btn btn-primary btn-block" id="make-du">' + icon('graduation', 17) + ' Ajukan Daftar Ulang</button>' : '') +
        '</div>' +
        '<div class="card" style="margin-top:16px"><h3 style="font-size:15px;margin:0 0 12px">Riwayat pembayaran</h3>' +
          (PEMBAYARAN.length ? '<div class="table-wrap"><table class="data"><thead><tr><th>Tanggal</th><th>Jenis</th><th>Metode</th><th>Nominal</th><th>Status</th></tr></thead><tbody>' +
            PEMBAYARAN.map(p => '<tr><td class="nowrap">' + dateID(p.tanggal) + '</td><td>' + esc((TAGIHAN.find(t => t.id === p.tagihanId) || {}).jenis || '-') + '</td><td>' + esc(p.metode) + '</td><td>' + rupiah(p.nominal) + '</td><td>' + statusBadge(p.status) + '</td></tr>').join('') +
            '</tbody></table></div>' : '<p class="small muted" style="margin:0">Belum ada pembayaran tercatat.</p>') +
        '</div>',
      side: sideHelp(),
      after: bindPayment
    };
  }

  function bindPayment() {
    $$('.pay-proof').forEach(inp => inp.onchange = async () => {
      const file = inp.files[0];
      if (!file) return;
      try {
        await Api.uploadProof(inp.dataset.id, file, 'Transfer Bank');
        await refreshData();
        toast('Bukti pembayaran diunggah. Menunggu verifikasi bendahara.');
        renderTab();
      } catch (err) { toast(err.message, 'err'); }
    });
    $$('[data-print-pay]').forEach(b => b.onclick = () => printReceipt(b.dataset.printPay));
    const mk = $('#make-du');
    if (mk) mk.onclick = submitDU;
  }

  async function submitDU() {
    const ok = await confirmDialog('Ajukan daftar ulang?', 'Tagihan daftar ulang sebesar ' + rupiah(PP().biayaDaftarUlang || 750000) + ' akan diterbitkan. Setelah pembayaran diverifikasi, ananda otomatis menjadi siswa.', 'Ya, ajukan', false);
    if (!ok) return;
    try {
      await Api.createTagihan(ME, 'Daftar Ulang', PP().biayaDaftarUlang || 750000);
      await refreshData();
      toast('Tagihan daftar ulang diterbitkan.');
      go('pembayaran');
    } catch (err) { toast(err.message, 'err'); }
  }

  function printReceipt(tagihanId) {
    const t = TAGIHAN.find(x => x.id === tagihanId);
    if (!t) return;
    const pay = PEMBAYARAN.find(p => p.tagihanId === t.id && p.status === 'Terverifikasi') || {};
    const html = '<h1 class="judul">Kuitansi Pembayaran</h1><p class="sub">PPDB ' + esc(TAHUN()) + '</p><div class="kuitansi">' +
      '<div class="no"><b>No. ' + esc(t.noKuitansi || pay.noKuitansi || '-') + '</b><span>' + dateID(pay.tanggal || t.tanggal) + '</span></div>' +
      '<p>Telah diterima dari <b>' + esc(ME.nama) + '</b> (' + esc(ME.noPendaftaran) + ') sejumlah:</p>' +
      '<p style="font-size:18pt;font-weight:700;margin:10px 0">' + rupiah(t.nominal) + '</p>' +
      '<p>Untuk pembayaran: <b>' + esc(t.jenis) + '</b> · metode ' + esc(pay.metode || t.metode || 'Transfer Bank') + '</p>' +
      '<table style="margin-top:12px"><tr><th>Program</th><td>' + esc(ME.program || '-') + '</td><th>Jalur</th><td>' + esc(ME.jalur || '-') + '</td></tr><tr><th>Gelombang</th><td>' + esc(ME.gelombang || '-') + '</td><th>Status</th><td>LUNAS</td></tr></table>' +
      '</div>';
    printDoc({ title: 'Kuitansi ' + (t.noKuitansi || ''), html, settings: S, jabatan: 'Bendahara', nama: pay.diterimaOleh || 'Bendahara Sekolah', ttd: true });
  }

  /* ---------------- kartu peserta ---------------- */
  function photoUrl() {
    const f = ME.dokumen && ME.dokumen.foto;
    return f && isRealUrl(f.url) ? f.url : '';
  }

  function viewCard() {
    if (!ME.submittedAt && ME.status === 'draft') {
      return { main: '<div class="card">' + emptyState('Kartu peserta tersedia setelah formulir dikirim.', 'idcard') + '<button class="btn btn-primary btn-block" data-go="formulir">Lengkapi Formulir</button></div>', side: sideIdentity() + sideHelp(), after: bindGo };
    }
    const photo = photoUrl();
    return {
      main: '<div class="card"><div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap"><div><span class="eyebrow">Kartu Peserta</span><h3 style="font-family:var(--font-display);font-size:22px;margin:6px 0 2px">Tunjukkan saat tes/verifikasi.</h3></div><button class="btn btn-primary btn-sm" id="print-card">' + icon('print', 16) + ' Cetak / PDF</button></div>' +
      '<div class="kartu-peserta-wrap"><div class="kartu-peserta"><div class="kp-head">' + logo() + '<div><b>SMP KATOLIK SANTA MARIA</b><span>Kartu Peserta PPDB ' + esc(TAHUN()) + '</span></div></div>' +
        '<div class="kp-body"><div class="kp-foto">' + (photo ? '<img src="' + esc(photo) + '" alt="Foto peserta">' : 'Foto<br>3×4') + '</div>' +
        '<div><h4>' + esc(ME.nama) + '</h4><div class="kp-no">' + esc(ME.noPendaftaran) + '</div><div class="kp-rows">' +
          '<div><b>Program</b><span>' + esc(ME.program || '-') + '</span></div><div><b>Jalur</b><span>' + esc(ME.jalur || '-') + '</span></div><div><b>Gelombang</b><span>' + esc(ME.gelombang || '-') + '</span></div><div><b>Asal SD</b><span>' + esc(ME.asalSekolah || '-') + '</span></div><div><b>TTL</b><span>' + esc(ME.tempatLahir || '-') + ', ' + dateID(ME.tanggalLahir) + '</span></div>' +
        '</div></div></div><div class="kp-foot"><span>Wajib dibawa saat verifikasi · ' + esc(S.slogan || 'Cerdas, Terampil dan Berkarakter') + '</span>' + barcode(ME.noPendaftaran) + '</div></div></div></div>',
      side: sideIdentity() + '<div class="card"><h3 style="font-size:14px;margin:0 0 8px">Catatan</h3><p class="small muted" style="margin:0">Simpan kartu ini dalam bentuk PDF. Kartu berlaku selama proses PPDB berlangsung.</p></div>' + sideHelp(),
      after: () => { const b = $('#print-card'); if (b) b.onclick = printCard; }
    };
  }

  function printCard() {
    const photo = photoUrl();
    const bars = barcode(ME.noPendaftaran);
    const html = '<div style="display:flex;justify-content:center;padding-top:10px"><div class="kartu"><div class="foto">' + (photo ? '<img src="' + esc(photo) + '" style="width:100%;height:100%;object-fit:cover" alt="Foto">' : 'Foto<br>3×4') + '</div>' +
      '<div style="flex:1"><h4>SMP KATOLIK SANTA MARIA</h4><div class="mini">KARTU PESERTA PPDB ' + esc(TAHUN()) + '</div>' +
      '<div class="row"><b>' + esc(ME.nama) + '</b></div><div class="row">' + esc(ME.noPendaftaran) + '</div>' +
      '<div class="row">' + esc(ME.program || '-') + ' · Jalur ' + esc(ME.jalur || '-') + '</div><div class="row">' + esc(ME.gelombang || '-') + ' · ' + esc(ME.asalSekolah || '-') + '</div>' +
      bars + '<div class="mini">Wajib dibawa saat verifikasi berkas</div></div></div></div>';
    printDoc({ title: 'Kartu Peserta ' + ME.noPendaftaran, html, settings: S, kop: false, ttd: false, footer: false });
  }

  /* ---------------- hasil seleksi ---------------- */
  function viewResult() {
    let main;
    if (!PP().hasilDiumumkan) {
      main = '<div class="card"><span class="eyebrow">Hasil Seleksi</span><h3 style="font-family:var(--font-display);font-size:24px;margin:6px 0 10px">Belum diumumkan.</h3><p class="muted" style="font-size:13px">Hasil seleksi akan tersedia sesuai jadwal. Pantau portal dan notifikasi.</p><div class="timeline" style="margin-top:16px"><div class="tl-item"><h4>Batas pendaftaran</h4><p>Sesuai jadwal gelombang yang dipilih.</p></div><div class="tl-item"><h4>Verifikasi berkas</h4><p>Panitia memeriksa kelengkapan dokumen.</p></div><div class="tl-item"><h4>Pengumuman hasil</h4><p>Diumumkan melalui portal PPDB.</p></div></div></div>';
    } else if (ME.status === 'accepted' || ME.status === 'waiting' || ME.status === 'not_accepted' || ME.status === 'reregistered') {
      const cls = ME.status === 'reregistered' ? 'accepted' : ME.status;
      const title = { accepted: 'DITERIMA', waiting: 'CADANGAN', not_accepted: 'BELUM DITERIMA', reregistered: 'DAFTAR ULANG SELESAI' }[ME.status];
      let body = '';
      if (ME.status === 'accepted') {
        const du = TAGIHAN.find(t => t.jenis === 'Daftar Ulang');
        body = '<p>' + (du && du.status === 'Lunas' ? 'Pembayaran daftar ulang telah diterima. NIS akan segera diterbitkan.' : du ? 'Selesaikan pembayaran daftar ulang sebesar ' + rupiah(du.nominal) + '.' : 'Ajukan daftar ulang untuk menerima tagihan.') + '</p>' +
          '<div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:14px">' + (du ? '<button class="btn btn-gold btn-sm" data-go="pembayaran">Buka Pembayaran</button>' : '<button class="btn btn-gold btn-sm" data-make-du>Ajukan Daftar Ulang</button>') + '<button class="btn btn-outline-light btn-sm" data-go="kartu">Kartu Peserta</button></div>';
      } else if (ME.status === 'waiting') {
        body = '<p>Ananda berada di daftar cadangan. Kami akan menghubungi Anda apabila terdapat kuota yang tersedia.</p><div style="margin-top:12px"><button class="btn btn-gold btn-sm" data-go="ringkasan">Kembali ke Ringkasan</button></div>';
      } else if (ME.status === 'not_accepted') {
        body = '<p>Terima kasih telah mempercayakan pendidikan ananda. Tetap semangat dan silakan hubungi panitia untuk informasi gelombang berikutnya.</p><div style="margin-top:12px"><a class="btn btn-gold btn-sm" href="pengaduan.html">Hubungi Panitia</a></div>';
      } else {
        body = '<p>Ananda resmi terdaftar sebagai siswa' + (SISWA ? ' dengan NIS <b>' + esc(SISWA.nis) + '</b>' : '') + '.</p><div style="margin-top:12px"><a class="btn btn-gold btn-sm" href="index.html">Kembali ke Situs</a></div>';
      }
      main = '<div class="card"><div class="result-card ' + cls + '"><span class="eyebrow light">Hasil Seleksi PPDB ' + esc(TAHUN()) + '</span><div class="big">' + title + '</div><p>' + esc(ME.nama) + ' · ' + esc(ME.program || '-') + ' · Jalur ' + esc(ME.jalur || '-') + '</p><div class="code">' + esc(ME.noPendaftaran) + '</div></div>' +
        '<div style="margin-top:16px;text-align:center">' + body + '</div>' +
        (ME.skor || ME.peringkat ? '<p class="small muted center" style="margin-top:14px">Skor seleksi: <b>' + Number(ME.skor || 0) + '</b> · Peringkat: <b>' + (ME.peringkat || '-') + '</b></p>' : '') +
        '</div>';
    } else {
      main = '<div class="card">' + emptyState('Hasil seleksi belum tersedia untuk status pendaftaran Anda saat ini.', 'clock') + '<button class="btn btn-primary btn-block" data-go="ringkasan">Kembali ke Ringkasan</button></div>';
    }
    return {
      main, side: sideIdentity() + sideHelp(),
      after: () => { bindGo(); const mk = $('[data-make-du]'); if (mk) mk.onclick = submitDU; }
    };
  }

  /* ---------------- notifikasi ---------------- */
  function viewNotifs() {
    return {
      main: '<div class="card"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px"><h3 style="font-size:15px;margin:0">Notifikasi</h3><span class="badge badge-gray">' + NOTIFS.length + ' pesan</span></div>' +
        (NOTIFS.length ? NOTIFS.map(n => '<div class="notif-item ' + (!(n.readBy || []).length ? 'unread' : '') + '">' + icon('bell', 18) + '<div style="flex:1"><h4>' + esc(n.judul) + '</h4><p>' + esc(n.isi) + '</p><time>' + dateTime(n.tanggal) + ' · ' + esc(n.oleh || 'Sistem') + '</time></div></div>').join('') : emptyState('Belum ada notifikasi.', 'bell')) +
        '</div>',
      side: sideIdentity() + sideHelp()
    };
  }

  document.addEventListener('DOMContentLoaded', boot);
})();
