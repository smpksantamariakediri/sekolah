/* =========================================================
   UI KIT — komponen, header/footer, notifikasi, cetak, ekspor
   ========================================================= */
(function () {
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const rupiah = (n) => 'Rp ' + Number(n || 0).toLocaleString('id-ID');
  const num = (n) => Number(n || 0).toLocaleString('id-ID');
  const dateID = (v, opt) => {
    if (!v) return '-';
    const d = new Date(v);
    if (isNaN(d)) return String(v);
    return d.toLocaleDateString('id-ID', opt || { day: 'numeric', month: 'long', year: 'numeric' });
  };
  const dateShort = (v) => dateID(v, { day: '2-digit', month: 'short', year: 'numeric' });
  const dateTime = (v) => { const d = new Date(v); return isNaN(d) ? '-' : d.toLocaleString('id-ID', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }); };
  const initials = (name) => String(name || '?').replace(/[^A-Za-zÀ-ÿ ]/g, '').split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase();
  const slugify = (s) => String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const uid = (p) => (p || 'row') + '_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  const clamp = (n, a, b) => Math.max(a, Math.min(b, n));
  const colorFor = (name) => {
    const palette = ['#166534', '#0E7490', '#9F1239', '#B45309', '#4C1D95', '#0F766E', '#1D4ED8', '#BE185D'];
    let h = 0; String(name || '').split('').forEach(c => h = (h * 31 + c.charCodeAt(0)) % 997);
    return palette[h % palette.length];
  };
  const STATUS_COLORS = {
    draft: 'gray', submitted: 'amber', verified: 'blue', rejected: 'red', accepted: 'green',
    waiting: 'violet', not_accepted: 'red', reregistered: 'teal', Aktif: 'green', Lunas: 'green',
    'Belum Dibayar': 'red', 'Menunggu Verifikasi': 'amber', Terverifikasi: 'green', Ditolak: 'red',
    Dipinjam: 'blue', Terlambat: 'red', Dikembalikan: 'gray', Selesai: 'green', Diproses: 'amber', Baru: 'blue',
    Terbit: 'green', Ya: 'green', Tidak: 'gray'
  };
  const statusBadge = (status, label) => '<span class="badge badge-' + (STATUS_COLORS[status] || 'gray') + '">' + esc(label || window.MASTER.STATUS_LABEL[status] || status) + '</span>';

  /* ---------------- ikon ---------------- */
  const ICONS = {
    pin: '<path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11Z"/><circle cx="12" cy="10" r="2.5"/>',
    phone: '<path d="M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    chevron: '<path d="m9 6 6 6-6 6"/>',
    down: '<path d="m6 9 6 6 6-6"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4"/>',
    moon: '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v18H6.5A2.5 2.5 0 0 1 4 18.5v-13Z"/><path d="M8 7h8M8 11h6"/>',
    users: '<circle cx="9" cy="8" r="3"/><path d="M3 20a6 6 0 0 1 12 0"/><path d="M16 5a3 3 0 0 1 0 6M18 20a6 6 0 0 0-2-4.5"/>',
    graduation: '<path d="m2 9 10-5 10 5-10 5L2 9Z"/><path d="M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5"/>',
    award: '<circle cx="12" cy="9" r="5"/><path d="m8.5 13-2 8 5.5-3 5.5 3-2-8"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="m21 15-4.5-4.5L7 20"/>',
    download: '<path d="M12 3v12m0 0 4-4m-4 4-4-4"/><path d="M4 17v3h16v-3"/>',
    upload: '<path d="M12 17V5m0 0 4 4m-4-4L8 9"/><path d="M4 17v3h16v-3"/>',
    heart: '<path d="M20.8 5.6a5.5 5.5 0 0 0-7.8 0L12 6.6l-1-1a5.5 5.5 0 1 0-7.8 7.8L12 22l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"/>',
    check: '<path d="m5 12 5 5L20 7"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    lock: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
    logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5M21 12H9"/>',
    home: '<path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10"/>',
    bell: '<path d="M18 9a6 6 0 1 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 21h4"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    wallet: '<rect x="3" y="6" width="18" height="14" rx="2"/><path d="M3 10h18M16 15h.01"/>',
    file: '<path d="M6 2h8l4 4v16H6V2Z"/><path d="M14 2v5h5M9 13h6M9 17h6"/>',
    print: '<path d="M6 9V3h12v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M6 14h12v7H6z"/>',
    edit: '<path d="M4 20h4L19 9l-4-4L4 16v4Z"/><path d="m14 6 4 4"/>',
    trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    filter: '<path d="M3 5h18l-7 8v6l-4-2v-4L3 5Z"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
    building: '<path d="M4 21V5l8-3v19M12 21h8V9l-8-3"/><path d="M7 8h2M7 12h2M7 16h2M15 11h2M15 15h2"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5 5-2Z"/>',
    basket: '<circle cx="12" cy="12" r="9"/><path d="M5 9h14M5 15h14M9 4l-2 16M15 4l2 16"/>',
    ball: '<circle cx="12" cy="12" r="9"/><path d="m12 7 4 3-1.5 5h-5L8 10l4-3ZM12 3v4M4.5 9 8 10M19.5 9 16 10M7 19l2.5-4M17 19l-2.5-4"/>',
    music: '<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',
    robot: '<rect x="4" y="8" width="16" height="12" rx="3"/><path d="M12 4v4M9 14h.01M15 14h.01M9 17h6M2 12h2M20 12h2"/>',
    news: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 8h6M7 12h10M7 16h10M17 8h.01"/>',
    dance: '<circle cx="12" cy="4" r="2"/><path d="M12 7v6l-3 7M12 9l4 3 3-2M12 13l3 7"/>',
    mic: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4M8 22h8"/>',
    classroom: '<path d="M3 4h18v12H3z"/><path d="M8 20h8M12 16v4M7 8h4M15 8h2"/>',
    computer: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
    flask: '<path d="M9 3h6M10 3v6L4.5 19a2 2 0 0 0 1.8 3h11.4a2 2 0 0 0 1.8-3L14 9V3"/><path d="M7.5 14h9"/>',
    hall: '<path d="M3 21V8l9-5 9 5v13H3Z"/><path d="M9 21v-6h6v6M8 11h.01M16 11h.01"/>',
    chapel: '<path d="M12 2v5M9 4h6"/><path d="M4 21V11l8-4 8 4v10H4Z"/><path d="M10 21v-5h4v5"/>',
    sport: '<circle cx="12" cy="12" r="9"/><path d="M12 3a15 15 0 0 0 0 18M12 3a15 15 0 0 1 0 18M3 12h18"/>',
    health: '<path d="M12 21S3 14 3 8a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6-9 13-9 13Z"/><path d="M12 8v6M9 11h6"/>',
    trophy: '<path d="M8 21h8M12 17v4M6 4h12v5a6 6 0 0 1-12 0V4Z"/><path d="M6 6H3v2a3 3 0 0 0 3 3M18 6h3v2a3 3 0 0 1-3 3"/>',
    wha: '<path d="M20 12a8 8 0 0 1-11.9 7L4 20l1-4.1A8 8 0 1 1 20 12Z"/><path d="M9 9c0 4 2 5 5 6 .8.2 1.5-.3 1.7-1l-1.6-1-1 .7c-1-.6-1.6-1.2-2-2.2l.7-1-1-1.6C9 8.2 9 8.6 9 9Z"/>',
    ig: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>',
    fb: '<path d="M14 21v-7h3l.5-4H14V8c0-1 .5-2 2-2h2V2.5c-.7-.1-1.8-.2-3-.2-3 0-5 1.8-5 5V10H7v4h3v7h4Z"/>',
    yt: '<rect x="2" y="5" width="20" height="14" rx="4"/><path d="m10 9 5 3-5 3V9Z"/>',
    shield: '<path d="M12 3l8 3v6c0 5-3.5 8.5-8 9-4.5-.5-8-4-8-9V6l8-3Z"/><path d="m9 12 2 2 4-4"/>',
    idcard: '<rect x="2" y="5" width="20" height="14" rx="2"/><circle cx="8" cy="11" r="2.5"/><path d="M4.5 17c.5-1.8 1.9-3 3.5-3s3 1.2 3.5 3M14 10h5M14 14h5"/>'
  };
  const icon = (name, size) => '<svg class="ic" width="' + (size || 20) + '" height="' + (size || 20) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + (ICONS[name] || ICONS.info) + '</svg>';

  const logo = (cls) => '<img src="assets/img/logo.png" alt="Logo SMP Katolik Santa Maria Kediri" class="' + (cls || 'logo-img') + '" width="72" height="84">';

  /* ---------------- toast & modal ---------------- */
  function toast(msg, type) {
    let wrap = $('#toast-wrap');
    if (!wrap) { wrap = document.createElement('div'); wrap.id = 'toast-wrap'; wrap.className = 'toast-wrap'; document.body.appendChild(wrap); }
    const el = document.createElement('div');
    el.className = 'toast toast-' + (type || 'ok');
    el.innerHTML = '<span class="toast-ic">' + icon(type === 'err' ? 'info' : 'check', 18) + '</span><div>' + msg + '</div>';
    wrap.appendChild(el);
    setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 300); }, 3400);
  }

  function modal(opts) {
    const back = document.createElement('div');
    back.className = 'modal-back';
    back.innerHTML = '<div class="modal ' + (opts.size || '') + '" role="dialog" aria-modal="true">' +
      '<div class="modal-head"><h3>' + (opts.title || '') + '</h3><button class="icon-btn modal-x" aria-label="Tutup">' + icon('close') + '</button></div>' +
      '<div class="modal-body">' + (opts.body || '') + '</div>' +
      (opts.footer ? '<div class="modal-foot">' + opts.footer + '</div>' : '') + '</div>';
    document.body.appendChild(back);
    document.body.classList.add('no-scroll');
    const close = () => { back.remove(); if (!document.querySelector('.modal-back')) document.body.classList.remove('no-scroll'); if (opts.onClose) opts.onClose(); };
    back.addEventListener('click', e => { if (e.target === back) close(); });
    $('.modal-x', back).onclick = close;
    setTimeout(() => back.classList.add('in'), 10);
    return { el: back, close, body: $('.modal-body', back), footer: $('.modal-foot', back) };
  }

  function confirmDialog(title, message, okLabel, danger) {
    return new Promise(resolve => {
      const m = modal({
        title, body: '<p class="muted">' + message + '</p>',
        footer: '<button class="btn btn-ghost" data-x>Batal</button><button class="btn ' + (danger ? 'btn-danger' : 'btn-primary') + '" data-ok>' + (okLabel || 'Ya, lanjutkan') + '</button>'
      });
      $('[data-x]', m.el).onclick = () => { m.close(); resolve(false); };
      $('[data-ok]', m.el).onclick = () => { m.close(); resolve(true); };
    });
  }

  /* ---------------- format tanggal berkas ---------------- */
  function tanggalIndo(d) {
    return new Date(d).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
  }

  /* ---------------- cetak dokumen ---------------- */
  function printDoc(opts) {
    const settings = opts.settings || (window.__siteSettings || {});
    const school = settings.nama || window.CONFIG.SCHOOL;
    const alamat = (settings.alamat || 'Jl. Brawijaya No. 63, Kota Kediri') + ' · Telp. ' + (settings.telp || '(0354) 771 234') + ' · ' + (settings.website || 'smpksantamariakdr.sch.id');
    const logoUrl = new URL('assets/img/logo.png', location.href).href;
    const kop = opts.kop === false ? '' :
      '<div class="kop"><img src="' + logoUrl + '" alt="logo"><div class="kop-txt"><div class="kop-yayasan">YAYASAN SANTA MARIA KEDIRI</div><div class="kop-sekolah">' + esc(school.toUpperCase()) + '</div><div class="kop-alamat">' + esc(alamat) + '</div></div></div><div class="kop-line"></div>';
    const ttd = opts.ttd === false ? '' : '<div class="ttd"><div>Kediri, ' + tanggalIndo(opts.tanggal || new Date()) + '</div><div class="ttd-jabatan">' + esc(opts.jabatan || 'Kepala Sekolah') + '</div><div class="ttd-space"></div><div class="ttd-nama">' + esc(opts.nama || settings.kepala || 'Yohanes Sucipto, S.Ag') + '</div></div>';
    const html = '<!doctype html><html lang="id"><head><meta charset="utf-8"><title>' + esc(opts.title || 'Dokumen') + '</title><style>' +
      '@page{size:A4 ' + (opts.landscape ? 'landscape' : 'portrait') + ';margin:14mm}' +
      '*{box-sizing:border-box}body{font-family:"Times New Roman",Georgia,serif;color:#111;font-size:12.5pt;margin:0}' +
      '.kop{display:flex;align-items:center;gap:16px}.kop img{width:74px;height:auto}' +
      '.kop-txt{flex:1;text-align:center;line-height:1.25}.kop-yayasan{font-size:10.5pt;letter-spacing:.12em;font-weight:600}' +
      '.kop-sekolah{font-size:17pt;font-weight:800;letter-spacing:.04em}.kop-alamat{font-size:9.5pt;font-weight:400}' +
      '.kop-line{border-top:2.5px solid #111;border-bottom:1px solid #111;height:3px;margin:7px 0 18px}' +
      'h1.judul{font-size:14pt;text-align:center;text-transform:uppercase;letter-spacing:.05em;margin:4px 0 4px}' +
      '.sub{text-align:center;font-size:10.5pt;margin-bottom:16px}' +
      '.meta{display:flex;justify-content:space-between;font-size:10.5pt;margin-bottom:14px}' +
      'table{width:100%;border-collapse:collapse;font-size:10.5pt}th,td{border:1px solid #444;padding:5px 7px;text-align:left;vertical-align:top}th{background:#eee}' +
      'p{margin:6px 0;line-height:1.55}.ttd{width:250px;margin-left:auto;margin-top:30px;text-align:center;font-size:11pt;line-height:1.6}.ttd-jabatan{font-weight:600}.ttd-space{height:58px}' +
      '.ttd-nama{font-weight:700;text-decoration:underline}' +
      '.kuitansi{border:1.5px solid #111;padding:18px;margin-top:10px}.kuitansi .no{display:flex;justify-content:space-between;border-bottom:1px dashed #777;padding-bottom:8px;margin-bottom:12px}' +
      '.kartu{width:85.6mm;height:54mm;border:1.5px solid #14532d;border-radius:4mm;padding:5mm;display:flex;gap:4mm;background:linear-gradient(135deg,#f0fdf4,#fff)}' +
      '.kartu .foto{width:20mm;height:26mm;background:#e5e7eb;border:1px solid #999;display:flex;align-items:center;justify-content:center;font-size:8pt;text-align:center}' +
      '.kartu h4{margin:0 0 2mm;font-size:11pt;color:#14532d}.kartu .row{font-size:7.8pt;margin:1mm 0}.kartu .mini{font-size:6.5pt;color:#444}' +
      '.barcode{margin-top:2mm;height:9mm;display:flex;gap:.4mm}.barcode i{background:#111;flex:1}' +
      '.footer-print{margin-top:26px;font-size:8pt;color:#555;text-align:center;border-top:1px solid #bbb;padding-top:6px}' +
      '</style></head><body>' + kop + (opts.html || '') + (opts.footer === false ? '' : '<div class="footer-print">Dicetak dari Sistem Informasi ' + esc(school) + ' · ' + new Date().toLocaleString('id-ID') + '</div>') + '</body></html>';
    const iframe = document.createElement('iframe');
    iframe.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0';
    document.body.appendChild(iframe);
    const doc = iframe.contentWindow.document;
    doc.open(); doc.write(html); doc.close();
    iframe.onload = () => {
      setTimeout(() => {
        iframe.contentWindow.focus();
        iframe.contentWindow.print();
        setTimeout(() => iframe.remove(), 1200);
      }, 250);
    };
  }

  /* ---------------- CSV ---------------- */
  function downloadCSV(filename, headers, rows) {
    const csv = [headers].concat(rows).map(r => r.map(v => {
      const s = String(v == null ? '' : v).replace(/"/g, '""');
      return /[",;\n]/.test(s) ? '"' + s + '"' : s;
    }).join(';')).join('\r\n');
    const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = filename.endsWith('.csv') ? filename : filename + '.csv';
    document.body.appendChild(a); a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 400);
  }

  /* ---------------- header/footer publik ---------------- */
  const NAV = [
    { href: 'index.html', label: 'Beranda', page: 'home' },
    { href: 'profil.html', label: 'Profil', page: 'profil' },
    { label: 'Akademik', page: 'akademik', children: [
      { href: 'guru.html', label: 'Guru & Staf', page: 'guru', icon: 'users' },
      { href: 'fasilitas.html', label: 'Fasilitas', page: 'fasilitas', icon: 'building' },
      { href: 'ekstrakurikuler.html', label: 'Ekstrakurikuler', page: 'ekstrakurikuler', icon: 'compass' }
    ] },
    { href: 'berita.html', label: 'Berita', page: 'berita' },
    { href: 'ppdb.html', label: 'PPDB', page: 'ppdb' },
    { label: 'Informasi', page: 'informasi', children: [
      { href: 'perpustakaan.html', label: 'Perpustakaan', page: 'perpustakaan', icon: 'book' },
      { href: 'unduhan.html', label: 'Pusat Unduhan', page: 'unduhan', icon: 'download' },
      { href: 'alumni.html', label: 'Alumni', page: 'alumni', icon: 'graduation' },
      { href: 'pengaduan.html', label: 'Pengaduan & Lacak Tiket', page: 'pengaduan', icon: 'info' },
      { href: 'kontak.html', label: 'Kontak', page: 'kontak', icon: 'pin' }
    ] }
  ];

  function mountHeader() {
    const host = $('#site-header');
    if (!host) return;
    const page = document.body.dataset.page || '';
    const s = window.__siteSettings || {};
    const wa = String(s.wa || window.CONFIG.WHATSAPP).replace(/\D/g, '');
    host.innerHTML = '<div class="topbar"><div class="container topbar-in">' +
      '<div class="topbar-left"><span class="topbar-item">' + icon('pin', 15) + ' ' + esc(s.alamat || 'Jl. Brawijaya No. 63, Kediri') + '</span><a class="topbar-item" href="https://wa.me/' + wa + '" target="_blank" rel="noopener">' + icon('wha', 15) + ' ' + esc(s.kontak || (s.ppdb && s.ppdb.kontak) || '0878-0594-8650') + '</a></div>' +
      '<div class="topbar-right"><span class="topbar-note">' + icon('shield', 14) + ' Sekolah Penggerak · Adiwiyata</span><span class="topbar-divider"></span><a href="pengaduan.html">Pengaduan</a><a href="portal.html">Portal PPDB</a></div>' +
      '</div></div>' +
      '<div class="navbar"><div class="container navbar-in">' +
      '<a class="brand" href="index.html" aria-label="Beranda">' + logo('brand-logo') + '<span class="brand-txt"><strong>SMP Katolik<br>Santa Maria</strong><small>' + esc(s.slogan || 'Cerdas, Terampil dan Berkarakter') + '</small></span></a>' +
      '<nav class="nav" id="main-nav" aria-label="Navigasi utama">' + NAV.map(n => {
        if (n.children) {
          const active = n.children.some(c => c.page === page) ? 'active' : '';
          return '<div class="nav-drop ' + active + '"><button class="nav-link" data-drop>' + n.label + ' ' + icon('down', 14) + '</button><div class="drop-menu">' +
            n.children.map(c => '<a href="' + c.href + '">' + icon(c.icon, 16) + ' ' + c.label + '</a>').join('') + '</div></div>';
        }
        return '<a class="nav-link ' + (page === n.page ? 'active' : '') + '" href="' + n.href + '">' + n.label + '</a>';
      }).join('') + '<a class="nav-mobile-cta" href="daftar.html">Daftar PPDB ' + icon('arrow', 16) + '</a></nav>' +
      '<div class="nav-actions"><button class="icon-btn theme-toggle" aria-label="Ganti tema">' + icon('sun') + '</button><a class="btn btn-primary btn-sm nav-cta" href="daftar.html">Daftar PPDB ' + icon('arrow', 16) + '</a><button class="icon-btn burger" aria-label="Menu" aria-expanded="false">' + icon('menu') + '</button></div>' +
      '</div></div>';
    const burger = $('.burger', host);
    const nav = $('#main-nav', host);
    burger && (burger.onclick = () => {
      const open = nav.classList.toggle('open');
      burger.setAttribute('aria-expanded', String(open));
      document.body.classList.toggle('menu-open', open);
    });
    $$('.nav-drop [data-drop]', host).forEach(b => b.onclick = (e) => { e.stopPropagation(); b.parentElement.classList.toggle('open'); });
    document.addEventListener('click', () => $$('.nav-drop.open').forEach(d => d.classList.remove('open')));
    const themeBtn = $('.theme-toggle', host);
    themeBtn.innerHTML = document.documentElement.dataset.theme === 'dark' ? icon('moon') : icon('sun');
  }

  function mountFooter() {
    const host = $('#site-footer');
    if (!host) return;
    const s = window.__siteSettings || {};
    const wa = String(s.wa || window.CONFIG.WHATSAPP).replace(/\D/g, '');
    host.innerHTML = '<section class="cta-band"><div class="container cta-in"><div><span class="eyebrow light">PPDB ' + esc((s.ppdb && s.ppdb.tahun) || '2027/2028') + '</span><h2>Mulai langkah pertama ananda bersama Santa Maria.</h2><p>Pendaftaran online, verifikasi berkas, hingga daftar ulang — mudah dan transparan.</p></div><div class="cta-actions"><a class="btn btn-gold" href="daftar.html">Daftar Sekarang ' + icon('arrow', 18) + '</a><a class="btn btn-outline-light" href="ppdb.html">Lihat Informasi</a></div></div></section>' +
      '<footer class="footer"><div class="container footer-grid">' +
      '<div class="foot-brand">' + logo('footer-logo') + '<h3>' + esc(s.nama || 'SMP Katolik Santa Maria Kediri') + '</h3><p>' + esc(s.motto || 'Bergerak dan Berjalan Bersama Mewujudkan Kurikulum Merdeka') + '</p><div class="sosmed"><a href="' + esc((s.sosmed && s.sosmed.instagram) || '#') + '" aria-label="Instagram">' + icon('ig', 18) + '</a><a href="' + esc((s.sosmed && s.sosmed.facebook) || '#') + '" aria-label="Facebook">' + icon('fb', 18) + '</a><a href="' + esc((s.sosmed && s.sosmed.youtube) || '#') + '" aria-label="YouTube">' + icon('yt', 18) + '</a><a href="https://wa.me/' + wa + '" aria-label="WhatsApp">' + icon('wha', 18) + '</a></div></div>' +
      '<div class="foot-col"><h4>Tautan Cepat</h4><a href="profil.html">Profil Sekolah</a><a href="guru.html">Guru & Staf</a><a href="fasilitas.html">Fasilitas</a><a href="berita.html">Berita & Artikel</a><a href="alumni.html">Alumni</a></div>' +
      '<div class="foot-col"><h4>Layanan</h4><a href="ppdb.html">PPDB Online</a><a href="portal.html">Portal Pendaftar</a><a href="perpustakaan.html">Perpustakaan</a><a href="unduhan.html">Pusat Unduhan</a><a href="pengaduan.html">Pengaduan & Tiket</a></div>' +
      '<div class="foot-col foot-contact"><h4>Hubungi Kami</h4><p>' + icon('pin', 16) + ' ' + esc(s.alamat || 'Jl. Brawijaya No. 63, Kota Kediri') + '</p><p>' + icon('phone', 16) + ' ' + esc(s.telp || '(0354) 771 234') + '</p><p>' + icon('mail', 16) + ' ' + esc(s.email || 'info@smpksantamariakdr.sch.id') + '</p><p>' + icon('clock', 16) + ' Senin–Jumat, 07.00–15.00 WIB</p><a class="btn btn-sm btn-outline map-btn" href="https://www.google.com/maps?q=SMP+Katolik+Santa+Maria+Kediri" target="_blank" rel="noopener">Lihat Peta ' + icon('arrow', 15) + '</a></div>' +
      '</div><div class="footer-bar"><div class="container footer-bar-in"><span>© ' + new Date().getFullYear() + ' ' + esc(s.nama || 'SMP Katolik Santa Maria Kediri') + '. Seluruh hak cipta dilindungi.</span><span class="footer-links"><a href="admin.html">Admin</a><span>·</span><a href="pengaduan.html">Bantuan</a><span>·</span><span>Dibangun dengan semangat Vinsensian</span></span></div></div></footer>';
  }

  function pageHero(title, subtitle, crumbs, image) {
    return '<section class="page-hero" ' + (image ? 'style="--hero-img:url(' + image + ')"' : '') + '><div class="container page-hero-in"><div class="crumbs">' + (crumbs || '') + '</div><h1>' + title + '</h1><p>' + subtitle + '</p></div><div class="page-hero-art">' + logo('hero-crest') + '</div></section>';
  }

  /* ---------------- reveal & counters ---------------- */
  function initReveal(root) {
    const els = $$('.reveal:not(.in)', root || document);
    if (!('IntersectionObserver' in window)) return els.forEach(e => e.classList.add('in'));
    const io = new IntersectionObserver(entries => entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { threshold: 0.08 });
    els.forEach(e => io.observe(e));
  }

  /* ---------------- tema ---------------- */
  function initTheme() {
    const saved = localStorage.getItem('sanmaria.theme');
    const sysDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    document.documentElement.dataset.theme = saved || (sysDark ? 'dark' : 'light');
    document.documentElement.style.colorScheme = document.documentElement.dataset.theme;
  }
  function bindTheme() {
    $$('.theme-toggle').forEach(btn => {
      btn.onclick = () => {
        const cur = document.documentElement.dataset.theme;
        const next = cur === 'dark' ? 'light' : 'dark';
        document.documentElement.dataset.theme = next;
        document.documentElement.style.colorScheme = next;
        localStorage.setItem('sanmaria.theme', next);
        $$('.theme-toggle').forEach(b => b.innerHTML = next === 'dark' ? icon('moon') : icon('sun'));
      };
    });
  }

  function pageSize(wrap, page, total, onChange) {
    const pages = Math.ceil(total / wrap.per) || 1;
    const html = '<div class="pager"><span class="muted">' + num(total) + ' data</span><div class="pager-btns">' +
      '<button class="btn btn-xs btn-ghost" data-p="' + Math.max(1, page - 1) + '" ' + (page <= 1 ? 'disabled' : '') + '>‹</button>' +
      Array.from({ length: Math.min(pages, 7) }, (_, i) => {
        let n = i + 1;
        if (pages > 7) { const start = clamp(page - 3, 1, pages - 6); n = start + i; }
        return '<button class="btn btn-xs ' + (n === page ? 'btn-primary' : 'btn-ghost') + '" data-p="' + n + '">' + n + '</button>';
      }).join('') +
      '<button class="btn btn-xs btn-ghost" data-p="' + Math.min(pages, page + 1) + '" ' + (page >= pages ? 'disabled' : '') + '>›</button></div></div>';
    wrap.innerHTML = html;
    $$('button[data-p]', wrap).forEach(b => b.onclick = () => onChange(Number(b.dataset.p)));
  }

  function barcode(seed) {
    const str = String(seed || '0');
    let bars = '';
    for (let i = 0; i < 42; i++) {
      const code = str.charCodeAt(i % str.length) + i * 7;
      bars += '<i style="width:' + (1 + (code % 3)) + 'px;margin-right:' + (1 + (code % 2)) + 'px"></i>';
    }
    return '<div class="barcode">' + bars + '</div>';
  }

  function avatar(name, size) {
    const bg = colorFor(name);
    return '<span class="avatar" style="--av:' + bg + ';width:' + (size || 48) + 'px;height:' + (size || 48) + 'px;font-size:' + Math.round((size || 48) * 0.36) + 'px">' + esc(initials(name)) + '</span>';
  }

  function emptyState(text, iconName) {
    return '<div class="empty">' + icon(iconName || 'info', 34) + '<p>' + text + '</p></div>';
  }

  window.UI = {
    $, $$, esc, rupiah, num, dateID, dateShort, dateTime, initials, slugify, uid, clamp, colorFor,
    statusBadge, icon, logo, toast, modal, confirmDialog, printDoc, downloadCSV, tanggalIndo,
    mountHeader, mountFooter, pageHero, initReveal, initTheme, bindTheme, pageSize, barcode, avatar, emptyState,
    STATUS_COLORS
  };
  window.$ = $; window.$$ = $$;

  document.addEventListener('DOMContentLoaded', function () {
    initTheme();
    mountHeader();
    mountFooter();
    bindTheme();
    initReveal();
    if (window.__siteSettings === undefined) window.__siteSettings = {};
  });
})();
