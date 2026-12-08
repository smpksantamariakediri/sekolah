/* =========================================================
   PANEL ADMIN — modul PPDB, keuangan, akademik, dokumen, laporan
   ========================================================= */
(function () {
  const A = window.ADMIN;
  const { $, $$, esc, rupiah, num, dateID, dateShort, dateTime, icon, logo, avatar, toast, modal,
    confirmDialog, statusBadge, emptyState, printDoc, downloadCSV } = A.h;
  const S = () => A.settings();
  const PP = () => A.pp();
  const ME = () => A.state.me;
  const can = A.can, allow = A.allow, head = A.pageHead;

  const APP_DOCS = { kk: 'Kartu Keluarga', akta: 'Akta Kelahiran', ijazah: 'Ijazah/SKL', rapor: 'Rapor IV–VI', foto: 'Pas Foto 3×4', prestasi: 'Sertifikat Prestasi' };
  const realUrl = (u) => !!u && !/^demo:/.test(String(u));

  /* =========================================================
     DATA PENDAFTAR
     ========================================================= */
  A.register('pendaftar', async function (host) {
    const [rows, tags] = await Promise.all([Api.list('pendaftar'), Api.list('tagihan')]);
    const st = A.state.pendaftarView || { q: '', status: 'Semua' };
    A.state.pendaftarView = st;
    const statuses = ['Semua', 'submitted', 'verified', 'accepted', 'waiting', 'not_accepted', 'rejected', 'reregistered', 'draft'];
    const headActions = can('verifikasi') ? '<a class="btn btn-soft btn-sm" href="#verifikasi">' + icon('shield', 15) + ' Verifikasi Berkas</a>' : '';
    host.innerHTML = head('Data Pendaftar PPDB', rows.length + ' akun pendaftar tahun ajaran ' + (PP().tahun || '2027/2028'), headActions) +
      '<div class="toolbar"><div class="search-box">' + icon('search', 16) + '<input class="input" id="pd-q" placeholder="Cari nama, nomor pendaftaran, email..." value="' + esc(st.q) + '"></div>' +
      '<select class="select" id="pd-status">' + statuses.map(s => '<option value="' + s + '" ' + (st.status === s ? 'selected' : '') + '>' + (s === 'Semua' ? 'Semua status' : (window.MASTER.STATUS_LABEL[s] || s)) + '</option>').join('') + '</select>' +
      '<span class="small muted" id="pd-count"></span></div>' +
      '<div class="table-wrap"><table class="data"><thead><tr><th>No. Pendaftaran</th><th>Nama</th><th>Program / Jalur</th><th>Gelombang</th><th>Tanggal</th><th>Status</th><th style="text-align:right">Aksi</th></tr></thead><tbody id="pd-body"></tbody></table></div>';

    function paint() {
      const q = st.q.toLowerCase();
      const list = rows.filter(r => (st.status === 'Semua' || r.status === st.status) &&
        (!q || (r.nama + r.noPendaftaran + r.email + r.asalSekolah).toLowerCase().includes(q)));
      $('#pd-count').textContent = list.length + ' data';
      $('#pd-body').innerHTML = list.length ? list.map(r => {
        const t = tags.find(x => x.pendaftarId === r.id && x.jenis === 'Biaya Pendaftaran PPDB');
        const payBadge = t ? (t.status === 'Lunas' ? '<span class="badge badge-green">Lunas</span>' : t.status === 'Menunggu Verifikasi' ? '<span class="badge badge-amber">Cek bayar</span>' : '<span class="badge badge-gray">Belum bayar</span>') : '';
        return '<tr><td class="primary-cell">' + esc(r.noPendaftaran) + '</td><td><b>' + esc(r.nama) + '</b><span class="sub">' + esc(r.email) + '</span></td>' +
          '<td>' + esc(r.program || '-') + '<span class="sub">' + esc(r.jalur || '-') + '</span></td><td>' + esc(r.gelombang || '-') + '</td>' +
          '<td class="nowrap">' + dateShort(r.tanggalDaftar) + '</td><td>' + statusBadge(r.status) + ' ' + payBadge + '</td>' +
          '<td><div class="actions"><button class="btn btn-xs btn-ghost" data-view="' + r.id + '">' + icon('eye', 14) + ' Detail</button>' +
          (r.status === 'submitted' && allow('verify') ? '<button class="btn btn-xs btn-soft" data-verify="' + r.id + '">Verifikasi</button>' : '') + '</div></td></tr>';
      }).join('') : '<tr><td colspan="7">' + emptyState('Tidak ada pendaftar sesuai filter.', 'users') + '</td></tr>';
      $$('[data-view]').forEach(b => b.onclick = () => openApplicant(rows.find(r => r.id === b.dataset.view), host));
      $$('[data-verify]').forEach(b => b.onclick = () => verifyForm(rows.find(r => r.id === b.dataset.verify), host));
    }
    $('#pd-q').oninput = (e) => { st.q = e.target.value; paint(); };
    $('#pd-status').onchange = (e) => { st.status = e.target.value; paint(); };
    paint();
  });

  function docList(pd) {
    return Object.keys(APP_DOCS).map(k => {
      const d = pd.dokumen && pd.dokumen[k];
      return '<div class="dl-item" style="padding:9px 0;border-bottom:1px solid var(--line)"><div class="dl-ic" style="background:' + (d ? 'var(--green-50)' : 'var(--surface-2)') + ';color:' + (d ? 'var(--green)' : 'var(--muted)') + '">' + icon(d ? 'check' : 'close', 16) + '</div>' +
        '<div class="dl-info"><b style="font-size:12px">' + APP_DOCS[k] + '</b><span class="small muted">' + (d ? esc(d.nama || 'Tersimpan') : 'Belum diunggah') + '</span></div>' +
        (d && realUrl(d.url) ? '<a class="btn btn-xs btn-ghost" href="' + esc(d.url) + '" target="_blank" rel="noopener">Lihat</a>' : '') + '</div>';
    }).join('');
  }

  function openApplicant(pd, host) {
    if (!pd) return;
    const m = modal({
      title: 'Pendaftar ' + esc(pd.noPendaftaran), size: 'xwide',
      body: '<div class="split-2"><div><div style="display:flex;gap:14px;align-items:center;margin-bottom:14px">' + avatar(pd.nama, 54) + '<div><h3 style="font-family:var(--font-display);font-size:24px;margin:0">' + esc(pd.nama) + '</h3><div class="small muted">' + esc(pd.email) + ' · ' + esc(pd.hp) + '</div></div></div>' +
        '<table class="info-table"><tbody>' +
        [['NIK', pd.nik], ['Jenis kelamin', pd.jk], ['Tempat, tanggal lahir', (pd.tempatLahir || '-') + ', ' + dateID(pd.tanggalLahir)], ['Agama', pd.agama], ['Alamat', pd.alamat], ['Asal sekolah', pd.asalSekolah], ['Nama ayah', pd.namaAyah], ['Nama ibu', pd.namaIbu], ['Pekerjaan ortu', pd.pekerjaanOrtu], ['WhatsApp ortu', pd.hpOrtu], ['Program / jalur', (pd.program || '-') + ' / ' + (pd.jalur || '-')], ['Gelombang', pd.gelombang], ['Nilai rapor', pd.nilaiRapor], ['Prestasi', pd.prestasi], ['Jarak', (pd.jarak || 0) + ' km'], ['Skor seleksi', pd.skor], ['Peringkat', pd.peringkat], ['Verifikator', pd.verifikator]]
          .map(x => '<tr><th style="width:36%">' + x[0] + '</th><td>' + (esc(x[1]) || '-') + '</td></tr>').join('') + '</tbody></table>' +
        (pd.catatan ? '<div class="alert alert-warn" style="margin-top:12px">' + icon('info', 17) + '<div>' + esc(pd.catatan) + '</div></div>' : '') + '</div>' +
        '<div><h4 style="font-size:12px;margin:0 0 6px">Dokumen</h4>' + docList(pd) + '<div style="margin-top:16px;display:flex;gap:8px;flex-wrap:wrap">' +
        (pd.status === 'submitted' && allow('verify') ? '<button class="btn btn-primary btn-sm" data-acc>Terima Berkas</button><button class="btn btn-danger btn-sm" data-rej>Tolak</button>' : '') +
        '<button class="btn btn-ghost btn-sm" data-print-card>' + icon('print', 15) + ' Kartu Peserta</button></div></div></div>',
      footer: '<button class="btn btn-ghost" data-x>Tutup</button>'
    });
    $('[data-x]', m.el).onclick = m.close;
    const acc = $('[data-acc]', m.el), rej = $('[data-rej]', m.el);
    if (acc) acc.onclick = async () => {
      await Api.update('pendaftar', pd.id, { status: 'verified', verifikator: ME().nama, catatan: '' });
      await Api.notify('Calon Peserta Didik', 'Berkas terverifikasi', 'Berkas pendaftaran ' + pd.noPendaftaran + ' telah diverifikasi panitia.');
      await Api.log('Verifikasi Berkas', pd.noPendaftaran + ' diterima');
      m.close(); toast('Berkas diverifikasi.'); A.loadCounts(); A.renderPage();
    };
    if (rej) rej.onclick = () => rejectForm(pd, host, m);
    $('[data-print-card]', m.el).onclick = () => printParticipantCard(pd);
  }

  function verifyForm(pd, host, oldModal) {
    if (!pd) return;
    if (oldModal) oldModal.close();
    openApplicant(pd, host);
  }

  function rejectForm(pd, host, oldModal) {
    const m = modal({
      title: 'Tolak Berkas ' + esc(pd.noPendaftaran),
      body: '<p class="small muted">Tuliskan alasan agar pendaftar dapat memperbaiki berkasnya.</p><div class="field"><label>Catatan untuk pendaftar</label><textarea class="textarea" id="rej-note" placeholder="Contoh: Ijazah belum diunggah dan alamat di luar zonasi."></textarea></div>',
      footer: '<button class="btn btn-ghost" data-x>Batal</button><button class="btn btn-danger" data-ok>Tolak Berkas</button>'
    });
    $('[data-x]', m.el).onclick = m.close;
    $('[data-ok]', m.el).onclick = async () => {
      const note = $('#rej-note', m.el).value.trim();
      if (!note) return toast('Catatan wajib diisi.', 'err');
      await Api.update('pendaftar', pd.id, { status: 'rejected', verifikator: ME().nama, catatan: note });
      await Api.notify('Calon Peserta Didik', 'Berkas perlu diperbaiki', 'Pendaftaran ' + pd.noPendaftaran + ': ' + note);
      await Api.log('Tolak Berkas', pd.noPendaftaran + ' · ' + note);
      m.close(); if (oldModal) oldModal.close();
      toast('Berkas ditolak dan pendaftar diberi notifikasi.');
      A.loadCounts(); A.renderPage();
    };
  }

  A.register('verifikasi', async function (host) {
    const rows = await Api.list('pendaftar');
    const submitted = rows.filter(p => p.status === 'submitted');
    const verified = rows.filter(p => p.status === 'verified');
    const rejected = rows.filter(p => p.status === 'rejected');
    host.innerHTML = head('Verifikasi Berkas', 'Periksa kelengkapan dokumen sebelum seleksi.') +
      '<div class="kpis" style="grid-template-columns:repeat(3,1fr)">' +
        [['Menunggu Verifikasi', submitted.length, 'shield', ''], ['Terverifikasi', verified.length, 'check', 'gold'], ['Ditolak / Perbaikan', rejected.length, 'info', 'red']]
          .map(k => '<div class="kpi ' + k[3] + '"><div class="kpi-label">' + k[0] + '<span class="kpi-ic">' + icon(k[2], 17) + '</span></div><div class="kpi-value">' + k[1] + '</div><div class="kpi-sub">pendaftar</div></div>').join('') + '</div>' +
      '<div class="panel"><div class="panel-head"><div><h3>Antrean verifikasi</h3><p>Pendaftar yang telah mengirim formulir dan dokumen</p></div></div><div class="table-wrap" style="border:0"><table class="data"><thead><tr><th>Pendaftar</th><th>Program / Jalur</th><th>Dokumen</th><th>Dikirim</th><th style="text-align:right">Aksi</th></tr></thead><tbody>' +
      (submitted.length ? submitted.map(p => {
        const docs = Object.keys(APP_DOCS).filter(k => p.dokumen && p.dokumen[k]).length;
        return '<tr><td class="primary-cell">' + esc(p.nama) + '<span class="sub">' + esc(p.noPendaftaran) + '</span></td><td>' + esc(p.program || '-') + '<span class="sub">' + esc(p.jalur || '-') + '</span></td>' +
          '<td>' + docs + '/6 <div class="bar-track" style="height:6px;max-width:110px"><div class="bar-fill" style="width:' + Math.round(docs / 6 * 100) + '%"></div></div></td>' +
          '<td class="nowrap">' + dateShort(p.submittedAt) + '</td><td><div class="actions"><button class="btn btn-xs btn-primary" data-v="' + p.id + '">Periksa Berkas</button></div></td></tr>';
      }).join('') : '<tr><td colspan="5">' + emptyState('Tidak ada berkas yang menunggu verifikasi.', 'shield') + '</td></tr>') +
      '</tbody></table></div></div>' +
      (rejected.length ? '<div class="panel" style="margin-top:16px"><div class="panel-head"><div><h3>Ditolak / perlu perbaikan</h3><p>Pendaftar dapat memperbaiki melalui portal</p></div></div><div class="table-wrap" style="border:0"><table class="data"><thead><tr><th>Pendaftar</th><th>Catatan</th><th>Verifikator</th><th style="text-align:right">Aksi</th></tr></thead><tbody>' +
        rejected.map(p => '<tr><td class="primary-cell">' + esc(p.nama) + '<span class="sub">' + esc(p.noPendaftaran) + '</span></td><td>' + esc(p.catatan) + '</td><td>' + esc(p.verifikator) + '</td><td><div class="actions"><button class="btn btn-xs btn-ghost" data-v="' + p.id + '">Lihat</button></div></td></tr>').join('') +
        '</tbody></table></div></div>' : '');
    $$('[data-v]').forEach(b => b.onclick = () => openApplicant(rows.find(r => r.id === b.dataset.v), host));
  });

  /* =========================================================
     SELEKSI OTOMATIS
     ========================================================= */
  A.register('seleksi', async function (host) {
    const quotas = await Api.list('kuota');
    const results = A.state.selection || null;
    const commitAllowed = allow('commit');
    const count = (k) => results ? results.filter(r => r.keputusan === k).length : 0;
    host.innerHTML = head('Seleksi Otomatis', 'Peringkat dihitung dari nilai rapor (70%), prestasi, dan jarak domisili. Pratinjau wajib diperiksa sebelum disimpan.', '') +
      '<div class="alert alert-info" style="margin-bottom:16px">' + icon('award', 18) + '<div><b>Rumus skor:</b> rapor × 70% + bonus prestasi (provinsi 25 · kota 20 · lainnya 12) + bonus jarak (maks. 12). Kuota per program × jalur menentukan peringkat diterima; 3 peringkat berikutnya menjadi cadangan.</div></div>' +
      '<div class="panel" style="margin-bottom:16px"><div class="panel-head"><div><h3>Kuota tersedia</h3><p>Total kuota PPDB</p></div><span class="badge badge-green">' + quotas.reduce((a, q) => a + Number(q.kuota || 0), 0) + ' kursi</span></div><div class="panel-body"><div class="quick-actions" style="grid-template-columns:repeat(4,1fr)">' +
      window.MASTER.PROGRAMS.map(p => { const q = quotas.filter(x => x.program === p).reduce((a, x) => a + Number(x.kuota || 0), 0); return '<div class="mini-stat"><span>' + esc(p) + '</span><b>' + q + '</b></div>'; }).join('') +
      '</div></div></div>' +
      '<div class="toolbar"><button class="btn btn-primary" id="preview-btn">' + icon('chart', 16) + ' Hitung Pratinjau Seleksi</button>' +
      (results ? '<button class="btn btn-gold" id="commit-btn" ' + (commitAllowed ? '' : 'disabled title="Hanya Ketua PPDB / Administrator"') + '>' + icon('check', 16) + ' Simpan Hasil Seleksi</button>' : '') + '</div>' +
      '<div id="sel-out"></div>';

    function paint() {
      if (!results) { $('#sel-out').innerHTML = '<div class="panel">' + emptyState('Belum ada pratinjau. Klik “Hitung Pratinjau Seleksi”.', 'award') + '</div>'; return; }
      $('#sel-out').innerHTML = '<div class="kpis" style="grid-template-columns:repeat(4,1fr)">' +
        [['Diterima', count('accepted'), 'green'], ['Cadangan', count('waiting'), 'violet'], ['Tidak Diterima', count('not_accepted'), 'red'], ['Total Dinilai', results.length, 'blue']]
          .map(k => '<div class="kpi"><div class="kpi-label">' + k[0] + '</div><div class="kpi-value">' + k[1] + '</div></div>').join('') + '</div>' +
        '<div class="panel"><div class="panel-head"><div><h3>Pratinjau peringkat</h3><p>Urut program, jalur, lalu skor tertinggi</p></div><span class="badge badge-amber">Pratinjau — belum disimpan</span></div><div class="table-wrap" style="border:0;max-height:560px;overflow:auto"><table class="data preview-table"><thead><tr><th>#</th><th>Pendaftar</th><th>Program</th><th>Jalur</th><th>Rapor</th><th>Prestasi</th><th>Skor</th><th>Kuota</th><th>Keputusan</th></tr></thead><tbody>' +
        results.map(r => '<tr><td>' + r.peringkat + '</td><td class="primary-cell">' + esc(r.nama) + '<span class="sub">' + esc(r.noPendaftaran) + '</span></td><td>' + esc(r.program) + '</td><td>' + esc(r.jalur) + '</td><td>' + r.nilaiRapor + '</td><td>' + esc(r.prestasi || '-') + '</td><td><b>' + r.skor + '</b></td><td>' + r.kuota + '</td><td>' + statusBadge(r.keputusan) + '</td></tr>').join('') +
        '</tbody></table></div></div>';
    }
    paint();

    $('#preview-btn').onclick = async () => {
      $('#sel-out').innerHTML = '<div class="panel">' + emptyState('Menghitung peringkat...', 'clock') + '</div>';
      A.state.selection = await Api.previewSelection();
      A.renderPage();
    };
    const cb = $('#commit-btn');
    if (cb) cb.onclick = () => {
      const m = modal({
        title: 'Simpan Hasil Seleksi',
        body: '<p>Akan menyimpan hasil untuk <b>' + results.length + '</b> pendaftar: <b>' + count('accepted') + ' diterima</b>, ' + count('waiting') + ' cadangan, ' + count('not_accepted') + ' tidak diterima.</p>' +
          '<p class="small muted">Tagihan daftar ulang otomatis diterbitkan bagi pendaftar yang diterima.</p><label class="radio-card"><input type="checkbox" id="announce" checked><span><b>Umumkan hasil sekarang</b><span>Pendaftar dapat melihat hasil melalui portal dan halaman cek hasil.</span></span></label>',
        footer: '<button class="btn btn-ghost" data-x>Batal</button><button class="btn btn-primary" data-ok>Simpan Hasil</button>'
      });
      $('[data-x]', m.el).onclick = m.close;
      $('[data-ok]', m.el).onclick = async () => {
        try {
          const announce = $('#announce', m.el).checked;
          const r = await Api.commitSelection(results, announce);
          A.state.settings = (await Api.list('pengaturan'))[0] || A.state.settings;
          A.state.selection = null;
          m.close();
          toast(r.accepted + ' pendaftar diterima. Hasil tersimpan.');
          A.loadCounts(); A.renderPage();
        } catch (e) { toast(e.message, 'err'); }
      };
    };
  });

  /* =========================================================
     KEUANGAN
     ========================================================= */
  function printReceipt(t, pd, pay) {
    const p = pd || {};
    const html = '<h1 class="judul">Kuitansi Pembayaran</h1><p class="sub">PPDB ' + esc(PP().tahun || '2027/2028') + '</p><div class="kuitansi">' +
      '<div class="no"><b>No. ' + esc(t.noKuitansi || '-') + '</b><span>' + dateID((pay && pay.tanggal) || t.tanggal) + '</span></div>' +
      '<p>Telah diterima dari <b>' + esc(p.nama || t.noPendaftaran) + '</b> (' + esc(t.noPendaftaran) + ') sejumlah:</p>' +
      '<p style="font-size:18pt;font-weight:700;margin:10px 0">' + rupiah(t.nominal) + '</p>' +
      '<p>Untuk pembayaran: <b>' + esc(t.jenis) + '</b> · metode ' + esc((pay && pay.metode) || t.metode || '-') + '</p>' +
      '<table style="margin-top:12px"><tr><th>Program</th><td>' + esc(p.program || '-') + '</td><th>Jalur</th><td>' + esc(p.jalur || '-') + '</td></tr><tr><th>Gelombang</th><td>' + esc(p.gelombang || '-') + '</td><th>Status</th><td>LUNAS</td></tr></table></div>';
    printDoc({ title: 'Kuitansi ' + (t.noKuitansi || ''), html, settings: S(), jabatan: 'Bendahara', nama: (pay && pay.diterimaOleh) || 'Bendahara Sekolah', ttd: true });
  }

  async function paymentsPage(host) {
    const [tags, pays, pds] = await Promise.all([Api.list('tagihan'), Api.list('pembayaran'), Api.list('pendaftar')]);
    const tab = A.state.payTab || (A.state.page === 'tagihan' ? 'tagihan' : 'verifikasi');
    const pending = pays.filter(p => p.status === 'Menunggu Verifikasi');
    const unpaid = tags.filter(t => t.status === 'Belum Dibayar' || t.status === 'Ditolak');
    const byId = (id) => tags.find(t => t.id === id) || {};
    const prod = (id) => pds.find(p => p.id === id) || {};
    const tLabel = (id) => byId(id).jenis || '-';
    host.innerHTML = head('Keuangan PPDB', 'Tagihan otomatis, verifikasi bukti transfer, pembayaran tunai, dan kuitansi bernomor.') +
      '<div class="kpis" style="grid-template-columns:repeat(4,1fr)">' +
      [['Total Tagihan', rupiah(tags.reduce((a, t) => a + Number(t.nominal || 0), 0)), 'file', ''], ['Sudah Lunas', rupiah(tags.filter(t => t.status === 'Lunas').reduce((a, t) => a + Number(t.nominal || 0), 0)), 'check', 'gold'], ['Tunggakan', unpaid.length + ' tagihan', 'info', 'red'], ['Menunggu Verifikasi', pending.length + ' bukti', 'clock', 'blue']]
        .map(k => '<div class="kpi ' + k[3] + '"><div class="kpi-label">' + k[0] + '<span class="kpi-ic">' + icon(k[2], 17) + '</span></div><div class="kpi-value" style="font-size:22px">' + k[1] + '</div></div>').join('') + '</div>' +
      '<div class="tabs" id="pay-tabs"><button class="tab ' + (tab === 'tagihan' ? 'active' : '') + '" data-t="tagihan">Tagihan (' + tags.length + ')</button>' +
      '<button class="tab ' + (tab === 'verifikasi' ? 'active' : '') + '" data-t="verifikasi">Verifikasi Pembayaran (' + pending.length + ')</button>' +
      '<button class="tab ' + (tab === 'kuitansi' ? 'active' : '') + '" data-t="kuitansi">Kuitansi</button></div><div id="pay-body"></div>';

    function paint() {
      const body = $('#pay-body');
      if (tab === 'tagihan') {
        body.innerHTML = '<div class="panel"><div class="panel-head"><div><h3>Daftar tagihan</h3><p>Tagihan terbit otomatis dari pendaftaran & daftar ulang</p></div></div><div class="table-wrap" style="border:0"><table class="data"><thead><tr><th>No. Pendaftaran</th><th>Pendaftar</th><th>Jenis</th><th>Nominal</th><th>Jatuh tempo</th><th>Status</th><th style="text-align:right">Aksi</th></tr></thead><tbody>' +
          (tags.length ? tags.map(t => {
            const p = prod(t.pendaftarId);
            return '<tr><td class="primary-cell">' + esc(t.noPendaftaran) + '</td><td>' + esc(p.nama || '-') + '</td><td>' + esc(t.jenis) + '</td><td>' + rupiah(t.nominal) + '</td><td class="nowrap">' + dateShort(t.jatuhTempo) + '</td><td>' + statusBadge(t.status) + (t.noKuitansi ? '<span class="sub">' + esc(t.noKuitansi) + '</span>' : '') + '</td>' +
              '<td><div class="actions">' + (t.status !== 'Lunas' && allow('payCash') ? '<button class="btn btn-xs btn-soft" data-cash="' + t.id + '">Tunai</button>' : '') +
              (t.status === 'Lunas' ? '<button class="btn btn-xs btn-ghost" data-receipt="' + t.id + '">' + icon('print', 13) + ' Kuitansi</button>' : '') + '</div></td></tr>';
          }).join('') : '<tr><td colspan="7">' + emptyState('Belum ada tagihan.', 'file') + '</td></tr>') + '</tbody></table></div></div>';
      } else if (tab === 'verifikasi') {
        body.innerHTML = '<div class="panel"><div class="panel-head"><div><h3>Bukti pembayaran</h3><p>Periksa nominal dan bukti sebelum memverifikasi</p></div></div><div class="table-wrap" style="border:0"><table class="data"><thead><tr><th>Pendaftar</th><th>Tagihan</th><th>Metode</th><th>Nominal</th><th>Bukti</th><th>Tanggal</th><th>Status</th><th style="text-align:right">Aksi</th></tr></thead><tbody>' +
          (pays.length ? pays.slice().sort((a, b) => (a.status === 'Menunggu Verifikasi' ? -1 : 1) - (b.status === 'Menunggu Verifikasi' ? -1 : 1)).map(p => {
            const t = byId(p.tagihanId); const pd = prod(p.pendaftarId);
            return '<tr><td class="primary-cell">' + esc(p.noPendaftaran) + '<span class="sub">' + esc(pd.nama || '-') + '</span></td><td>' + esc(t.jenis || '-') + '</td><td>' + esc(p.metode) + '</td><td>' + rupiah(p.nominal) + '</td>' +
              '<td>' + (realUrl(p.bukti) ? '<a class="btn btn-xs btn-ghost" href="' + esc(p.bukti) + '" target="_blank" rel="noopener">' + icon('eye', 13) + ' Bukti</a>' : '<span class="small muted">Tunai</span>') + '</td>' +
              '<td class="nowrap">' + dateShort(p.tanggal) + '</td><td>' + statusBadge(p.status) + '</td>' +
              '<td><div class="actions">' + (p.status === 'Menunggu Verifikasi' && allow('payVerify') ? '<button class="btn btn-xs btn-primary" data-okpay="' + p.id + '">Verifikasi</button><button class="btn btn-xs btn-ghost" data-rejpay="' + p.id + '">Tolak</button>' : '') +
              (p.status === 'Terverifikasi' && t.id ? '<button class="btn btn-xs btn-ghost" data-receipt="' + t.id + '">' + icon('print', 13) + '</button>' : '') + '</div></td></tr>';
          }).join('') : '<tr><td colspan="8">' + emptyState('Belum ada pembayaran.', 'wallet') + '</td></tr>') + '</tbody></table></div></div>';
      } else {
        const lunas = tags.filter(t => t.status === 'Lunas');
        body.innerHTML = '<div class="panel"><div class="panel-head"><div><h3>Kuitansi bernomor</h3><p>' + lunas.length + ' kuitansi diterbitkan</p></div></div><div class="table-wrap" style="border:0"><table class="data"><thead><tr><th>No. Kuitansi</th><th>Pendaftar</th><th>Jenis</th><th>Nominal</th><th>Metode</th><th style="text-align:right">Aksi</th></tr></thead><tbody>' +
          (lunas.length ? lunas.map(t => { const p = prod(t.pendaftarId); return '<tr><td class="primary-cell">' + esc(t.noKuitansi || '-') + '</td><td>' + esc(p.nama || t.noPendaftaran) + '</td><td>' + esc(t.jenis) + '</td><td>' + rupiah(t.nominal) + '</td><td>' + esc(t.metode || '-') + '</td><td><div class="actions"><button class="btn btn-xs btn-ghost" data-receipt="' + t.id + '">' + icon('print', 13) + ' Cetak</button></div></td></tr>'; }).join('') : '<tr><td colspan="6">' + emptyState('Belum ada kuitansi.', 'print') + '</td></tr>') +
          '</tbody></table></div></div>';
      }
      bindPay();
    }

    function bindPay() {
      $$('#pay-tabs .tab').forEach(b => b.onclick = () => { tab = b.dataset.t; A.state.payTab = tab; $$('#pay-tabs .tab').forEach(x => x.classList.remove('active')); b.classList.add('active'); paint(); });
      $$('[data-cash]').forEach(b => b.onclick = () => cashForm(tags.find(t => t.id === b.dataset.cash), pds, host));
      $$('[data-receipt]').forEach(b => b.onclick = () => {
        const t = tags.find(x => x.id === b.dataset.receipt);
        const pay = pays.find(x => x.tagihanId === t.id && x.status === 'Terverifikasi');
        printReceipt(t, prod(t.pendaftarId), pay);
        Api.log('Cetak Kuitansi', t.noKuitansi || t.noPendaftaran);
      });
      $$('[data-okpay]').forEach(b => b.onclick = async () => {
        const p = pays.find(x => x.id === b.dataset.okpay);
        const ok = await confirmDialog('Verifikasi pembayaran?', 'Pembayaran ' + rupiah(p.nominal) + ' oleh ' + esc(p.noPendaftaran) + ' akan ditandai lunas dan kuitansi bernomor diterbitkan.', 'Ya, verifikasi', false);
        if (!ok) return;
        const r = await Api.verifyPayment(p.id, true, '');
        toast(r.siswa ? 'Pembayaran diverifikasi. Siswa baru terdaftar dengan NIS ' + r.siswa.nis + '.' : 'Pembayaran diverifikasi. Kuitansi ' + r.noKuitansi + '.');
        A.loadCounts(); A.renderPage();
      });
      $$('[data-rejpay]').forEach(b => b.onclick = () => {
        const p = pays.find(x => x.id === b.dataset.rejpay);
        const m = modal({
          title: 'Tolak Bukti Pembayaran',
          body: '<p class="small muted">Pendaftar akan melihat catatan ini pada tagihannya.</p><div class="field"><label>Alasan penolakan</label><textarea class="textarea" id="pay-note" placeholder="Contoh: nominal tidak sesuai / bukti tidak terbaca."></textarea></div>',
          footer: '<button class="btn btn-ghost" data-x>Batal</button><button class="btn btn-danger" data-ok>Tolak</button>'
        });
        $('[data-x]', m.el).onclick = m.close;
        $('[data-ok]', m.el).onclick = async () => {
          const note = $('#pay-note', m.el).value.trim();
          if (!note) return toast('Alasan wajib diisi.', 'err');
          await Api.verifyPayment(p.id, false, note); m.close(); toast('Bukti pembayaran ditolak.'); A.loadCounts(); A.renderPage();
        };
      });
    }
    paint();
  }
  A.register('pembayaran', paymentsPage);
  A.register('tagihan', paymentsPage);

  function cashForm(t, pds, host) {
    if (!t) return;
    const pd = pds.find(p => p.id === t.pendaftarId) || {};
    const m = modal({
      title: 'Pembayaran Tunai',
      body: '<div class="alert alert-info">' + icon('wallet', 17) + '<div>' + esc(pd.nama || '') + ' · ' + esc(t.jenis) + ' · tagihan ' + rupiah(t.nominal) + '</div></div>' +
        '<div class="field"><label>Nominal diterima</label><input class="input" type="number" id="cash-amount" value="' + Number(t.nominal) + '"></div>' +
        '<div class="field"><label>Catatan</label><input class="input" id="cash-note" value="Dibayar tunai di sekolah"></div>' +
        '<p class="small muted">Kuitansi bernomor dibuat otomatis. Pembayaran daftar ulang akan langsung mendaftarkan siswa baru.</p>',
      footer: '<button class="btn btn-ghost" data-x>Batal</button><button class="btn btn-primary" data-ok>Simpan & Terbitkan Kuitansi</button>'
    });
    $('[data-x]', m.el).onclick = m.close;
    $('[data-ok]', m.el).onclick = async () => {
      try {
        const r = await Api.payCash(t.id, Number($('#cash-amount', m.el).value) || t.nominal, $('#cash-note', m.el).value);
        m.close(); toast('Pembayaran tunai dicatat. Kuitansi ' + r.noKuitansi + '.');
        if (r.siswa) toast('Siswa baru terdaftar dengan NIS ' + r.siswa.nis + '.');
        A.loadCounts(); A.renderPage();
      } catch (e) { toast(e.message, 'err'); }
    };
  }

  /* =========================================================
     KELAS, KENAIKAN & KELULUSAN
     ========================================================= */
  A.register('kelas', async function (host) {
    const [classes, students] = await Promise.all([Api.list('kelas'), Api.list('siswa')]);
    const active = students.filter(s => s.status === 'Aktif');
    const manage = allow('classManage');
    host.innerHTML = head('Kelas, Kenaikan & Kelulusan', 'Kelola rombel, naik kelas massal, dan kelulusan yang otomatis membuat data alumni.',
      (manage ? '<button class="btn btn-soft btn-sm" id="promote-btn">' + icon('arrow', 15) + ' Naik Kelas Massal</button><button class="btn btn-primary btn-sm" id="grad-btn">' + icon('graduation', 15) + ' Kelulusan Massal</button>' : '')) +
      '<div class="grid-3">' + classes.map(c => {
        const n = active.filter(s => s.kelas === c.nama).length;
        return '<div class="card"><div style="display:flex;justify-content:space-between;align-items:flex-start"><div><span class="eyebrow">Kelas ' + esc(c.tingkat) + '</span><h3 style="font-family:var(--font-display);font-size:26px;margin:6px 0 2px">' + esc(c.nama) + '</h3><p class="small muted" style="margin:0">Wali: ' + esc(c.wali || '-') + '</p></div>' +
          (manage ? '<button class="icon-btn" data-edit-class="' + c.id + '">' + icon('edit', 16) + '</button>' : '') + '</div>' +
          '<div class="bar-row" style="margin-top:14px;grid-template-columns:1fr 40px"><div class="bar-track"><div class="bar-fill" style="width:' + Math.min(100, Math.round(n / (c.kapasitas || 32) * 100)) + '%"></div></div><b>' + n + '/' + (c.kapasitas || 32) + '</b></div>' +
          '<p class="small muted" style="margin:8px 0 0">' + n + ' siswa aktif · tahun ' + esc(c.tahunAjaran || '-') + '</p></div>';
      }).join('') + '</div>' +
      '<div class="panel" style="margin-top:16px"><div class="panel-head"><div><h3>Rekap siswa per kelas</h3><p>Hanya siswa berstatus aktif</p></div><button class="btn btn-soft btn-sm" id="add-class" ' + (manage ? '' : 'disabled') + '>' + icon('plus', 15) + ' Tambah Kelas</button></div><div class="table-wrap" style="border:0"><table class="data"><thead><tr><th>Kelas</th><th>Tingkat</th><th>Wali kelas</th><th>Siswa</th><th>Kapasitas</th></tr></thead><tbody>' +
      classes.map(c => { const n = active.filter(s => s.kelas === c.nama).length; return '<tr><td class="primary-cell">' + esc(c.nama) + '</td><td>' + esc(c.tingkat) + '</td><td>' + esc(c.wali) + '</td><td>' + n + '</td><td>' + (c.kapasitas || 32) + '</td></tr>'; }).join('') +
      '</tbody></table></div></div>';

    if ($('#add-class')) $('#add-class').onclick = () => classForm(null, classes, host);
    $$('[data-edit-class]').forEach(b => b.onclick = () => classForm(classes.find(c => c.id === b.dataset.editClass), classes, host));
    if ($('#promote-btn')) $('#promote-btn').onclick = () => promoteForm(classes, active, host);
    if ($('#grad-btn')) $('#grad-btn').onclick = () => graduateForm(classes, active, host);
  });

  function classForm(row, classes, host) {
    const m = modal({
      title: row ? 'Ubah Kelas' : 'Tambah Kelas',
      body: '<form id="class-form"><div class="form-grid-2"><div class="field"><label>Nama kelas</label><input class="input" name="nama" required value="' + esc(row ? row.nama : '') + '" placeholder="Contoh: 7D"></div>' +
        '<div class="field"><label>Tingkat</label><select class="select" name="tingkat">' + ['VII', 'VIII', 'IX'].map(t => '<option ' + (row && row.tingkat === t ? 'selected' : '') + '>' + t + '</option>').join('') + '</select></div>' +
        '<div class="field"><label>Wali kelas</label><input class="input" name="wali" value="' + esc(row ? row.wali : '') + '"></div>' +
        '<div class="field"><label>Kapasitas</label><input class="input" type="number" name="kapasitas" value="' + Number(row ? row.kapasitas : 32) + '"></div></div></form>',
      footer: '<button class="btn btn-ghost" data-x>Batal</button><button class="btn btn-primary" data-ok>Simpan</button>'
    });
    $('[data-x]', m.el).onclick = m.close;
    $('[data-ok]', m.el).onclick = async () => {
      const form = $('#class-form', m.el); if (!form.reportValidity()) return;
      const fd = new FormData(form);
      const payload = { nama: fd.get('nama'), tingkat: fd.get('tingkat'), wali: fd.get('wali'), kapasitas: Number(fd.get('kapasitas')) || 32, jumlah: 0, tahunAjaran: PP().tahun || '2027/2028' };
      if (row) await Api.update('kelas', row.id, payload); else await Api.insert('kelas', payload);
      await Api.log(row ? 'Ubah Kelas' : 'Tambah Kelas', payload.nama);
      m.close(); toast('Kelas tersimpan.'); A.renderPage();
    };
  }

  function promoteForm(classes, students, host) {
    const m = modal({
      title: 'Naik Kelas Massal',
      body: '<p class="small muted">Semua siswa aktif pada kelas asal akan dipindahkan ke kelas tujuan beserta tingkatnya.</p>' +
        '<div class="field"><label>Kelas asal</label><select class="select" id="prom-src">' + classes.map(c => '<option value="' + c.id + '">' + esc(c.nama) + ' (' + esc(c.tingkat) + ')</option>').join('') + '</select></div>' +
        '<div class="field"><label>Kelas tujuan</label><select class="select" id="prom-dst">' + classes.map(c => '<option value="' + c.id + '">' + esc(c.nama) + ' (' + esc(c.tingkat) + ')</option>').join('') + '</select></div>',
      footer: '<button class="btn btn-ghost" data-x>Batal</button><button class="btn btn-primary" data-ok>Proses Kenaikan</button>'
    });
    $('[data-x]', m.el).onclick = m.close;
    $('[data-ok]', m.el).onclick = async () => {
      const src = classes.find(c => c.id === $('#prom-src', m.el).value);
      const dst = classes.find(c => c.id === $('#prom-dst', m.el).value);
      if (!src || !dst || src.id === dst.id) return toast('Pilih kelas asal dan tujuan yang berbeda.', 'err');
      const list = students.filter(s => s.kelas === src.nama);
      if (!list.length) return toast('Tidak ada siswa aktif di kelas asal.', 'err');
      for (const s of list) await Api.update('siswa', s.id, { kelas: dst.nama, tingkat: dst.tingkat });
      await Api.log('Kenaikan Kelas Massal', src.nama + ' → ' + dst.nama + ' (' + list.length + ' siswa)');
      m.close(); toast(list.length + ' siswa naik dari ' + src.nama + ' ke ' + dst.nama + '.');
      A.renderPage();
    };
  }

  function graduateForm(classes, students, host) {
    const ninth = classes.filter(c => c.tingkat === 'IX');
    const m = modal({
      title: 'Kelulusan Massal',
      body: '<p class="small muted">Siswa akan berstatus <b>Lulus</b>, kelas dikosongkan, dan otomatis ditambahkan ke data alumni.</p>' +
        '<div class="field"><label>Kelas</label><select class="select" id="grad-class">' + (ninth.length ? ninth.map(c => '<option value="' + c.id + '">' + esc(c.nama) + ' · ' + students.filter(s => s.kelas === c.nama).length + ' siswa</option>').join('') : '<option value="">Tidak ada kelas IX</option>') + '</select></div>' +
        '<div class="field"><label>Tahun lulus</label><input class="input" id="grad-year" value="' + new Date().getFullYear() + '"></div>' +
        '<div class="alert alert-warn">' + icon('info', 17) + '<div>Tindakan ini mengubah status siswa secara massal. Pastikan data sudah benar.</div></div>',
      footer: '<button class="btn btn-ghost" data-x>Batal</button><button class="btn btn-danger" data-ok>Proses Kelulusan</button>'
    });
    $('[data-x]', m.el).onclick = m.close;
    $('[data-ok]', m.el).onclick = async () => {
      const cls = classes.find(c => c.id === $('#grad-class', m.el).value);
      if (!cls) return toast('Pilih kelas IX.', 'err');
      const year = $('#grad-year', m.el).value || String(new Date().getFullYear());
      const ok = await confirmDialog('Proses kelulusan ' + cls.nama + '?', 'Siswa aktif di kelas ini akan diluluskan dan ditambahkan ke alumni ' + year + '.', 'Ya, luluskan', true);
      if (!ok) return;
      const list = students.filter(s => s.kelas === cls.nama && s.status === 'Aktif');
      for (const s of list) {
        await Api.update('siswa', s.id, { status: 'Lulus', kelas: '', tingkat: 'Alumni' });
        await Api.insert('alumni', { nama: s.nama, tahunLulus: year, pekerjaan: '-', instansi: '-', pesan: '' });
      }
      await Api.log('Kelulusan Massal', cls.nama + ' · ' + list.length + ' siswa lulus');
      m.close(); toast(list.length + ' siswa diluluskan dan masuk data alumni.');
      A.renderPage();
    };
  }

  /* =========================================================
     CETAK DOKUMEN
     ========================================================= */
  A.register('dokumen', async function (host) {
    const [students, pds, arsip] = await Promise.all([Api.list('siswa'), Api.list('pendaftar'), Api.list('arsip')]);
    const active = students.filter(s => s.status === 'Aktif');
    const peserta = pds.filter(p => p.submittedAt && !['draft', 'rejected'].includes(p.status));
    host.innerHTML = head('Cetak Dokumen', 'Surat keterangan bernomor, kartu pelajar, dan kartu peserta PPDB. Setiap dokumen tercatat pada e-arsip privat.') +
      '<div class="split-2"><div class="form-card"><h3>Surat Keterangan Siswa</h3><p class="small muted">Nomor surat dibuat otomatis dan arsip tersimpan privat.</p>' +
        '<div class="field"><label>Pilih siswa</label><select class="select" id="sk-siswa">' + active.map(s => '<option value="' + s.id + '">' + esc(s.nama) + ' · ' + esc(s.nis) + ' · ' + esc(s.kelas) + '</option>').join('') + '</select></div>' +
        '<div class="field"><label>Keperluan surat</label><input class="input" id="sk-keperluan" value="Pengajuan beasiswa" placeholder="Contoh: pengajuan beasiswa"></div>' +
        '<button class="btn btn-primary btn-block" id="sk-print">' + icon('print', 16) + ' Cetak Surat Keterangan</button></div>' +
      '<div class="form-card"><h3>Kartu Pelajar</h3><p class="small muted">Kartu siswa aktif dengan barcode NIS.</p>' +
        '<div class="field"><label>Pilih siswa</label><select class="select" id="kp-siswa">' + students.map(s => '<option value="' + s.id + '">' + esc(s.nama) + ' · ' + esc(s.nis) + '</option>').join('') + '</select></div>' +
        '<button class="btn btn-primary btn-block" id="kp-print">' + icon('print', 16) + ' Cetak Kartu Pelajar</button>' +
        '<h3 style="margin-top:22px">Kartu Peserta PPDB</h3><div class="field"><label>Pilih pendaftar</label><select class="select" id="pp-print-sel">' + peserta.map(p => '<option value="' + p.id + '">' + esc(p.nama) + ' · ' + esc(p.noPendaftaran) + '</option>').join('') + '</select></div>' +
        '<button class="btn btn-soft btn-block" id="pp-print">' + icon('print', 16) + ' Cetak Kartu Peserta</button></div></div>' +
      '<div class="panel" style="margin-top:16px"><div class="panel-head"><div><h3>Arsip dokumen terakhir</h3><p>' + arsip.length + ' arsip privat</p></div><a href="#arsip" class="btn btn-xs btn-ghost">Buka E-Arsip</a></div><div class="table-wrap" style="border:0"><table class="data"><thead><tr><th>Dokumen</th><th>Kategori</th><th>Tanggal</th></tr></thead><tbody>' +
      arsip.slice(-5).reverse().map(a => '<tr><td>' + esc(a.judul) + '</td><td>' + esc(a.kategori) + '</td><td>' + dateShort(a.tanggal) + '</td></tr>').join('') +
      '</tbody></table></div></div>';

    $('#sk-print').onclick = async () => {
      const s = students.find(x => x.id === $('#sk-siswa').value);
      if (!s) return toast('Pilih siswa.', 'err');
      const no = 'SK/' + new Date().getFullYear() + '/' + String(arsip.filter(a => a.kategori === 'Surat').length + 1).padStart(4, '0');
      const keperluan = $('#sk-keperluan').value || 'keperluan administrasi';
      const html = '<h1 class="judul">Surat Keterangan Siswa</h1><p class="sub">Nomor: ' + esc(no) + '</p>' +
        '<p>Yang bertanda tangan di bawah ini Kepala ' + esc(S().nama || 'SMP Katolik Santa Maria Kediri') + ', menerangkan bahwa:</p>' +
        '<table><tr><th>Nama</th><td>' + esc(s.nama) + '</td></tr><tr><th>NIS / NISN</th><td>' + esc(s.nis) + ' / ' + esc(s.nisn || '-') + '</td></tr><tr><th>Kelas</th><td>' + esc(s.kelas || '-') + ' (' + esc(s.tingkat || '-') + ')</td></tr><tr><th>Jenis kelamin</th><td>' + esc(s.jk || '-') + '</td></tr><tr><th>Tahun masuk</th><td>' + esc(s.tahunMasuk || '-') + '</td></tr><tr><th>Status</th><td>' + esc(s.status) + '</td></tr></table>' +
        '<p style="margin-top:14px">Adalah benar siswa aktif pada sekolah kami. Surat keterangan ini dibuat untuk keperluan <b>' + esc(keperluan) + '</b>.</p><p>Demikian surat ini dibuat untuk dapat dipergunakan sebagaimana mestinya.</p>';
      printDoc({ title: 'Surat Keterangan ' + s.nama, html, settings: S(), jabatan: 'Kepala Sekolah', nama: S().kepala || 'Yohanes Sucipto, S.Ag' });
      await Api.insert('arsip', { judul: 'Surat Keterangan ' + s.nama + ' — ' + keperluan + ' (' + no + ')', kategori: 'Surat', pemilik: s.nama, akses: 'Internal', tanggal: new Date().toISOString().slice(0, 10), file: '', ukuran: '-' });
      await Api.log('Cetak Surat Keterangan', s.nama + ' · ' + no);
    };
    $('#kp-print').onclick = () => { const s = students.find(x => x.id === $('#kp-siswa').value); if (s) A.printStudentCard(s); };
    $('#pp-print').onclick = () => { const p = pds.find(x => x.id === $('#pp-print-sel').value); if (p) printParticipantCard(p); };
  });

  function printParticipantCard(p) {
    const photo = p.dokumen && p.dokumen.foto && realUrl(p.dokumen.foto.url) ? p.dokumen.foto.url : '';
    const html = '<div style="display:flex;justify-content:center;padding-top:10px"><div class="kartu"><div class="foto">' + (photo ? '<img src="' + esc(photo) + '" style="width:100%;height:100%;object-fit:cover">' : 'Foto<br>3×4') + '</div>' +
      '<div style="flex:1"><h4>SMP KATOLIK SANTA MARIA</h4><div class="mini">KARTU PESERTA PPDB ' + esc(PP().tahun || '2027/2028') + '</div>' +
      '<div class="row"><b>' + esc(p.nama) + '</b></div><div class="row">' + esc(p.noPendaftaran) + '</div>' +
      '<div class="row">' + esc(p.program || '-') + ' · Jalur ' + esc(p.jalur || '-') + '</div><div class="row">' + esc(p.gelombang || '-') + ' · ' + esc(p.asalSekolah || '-') + '</div>' +
      window.UI.barcode(p.noPendaftaran) + '<div class="mini">Wajib dibawa saat verifikasi berkas</div></div></div></div>';
    printDoc({ title: 'Kartu Peserta ' + p.noPendaftaran, html, settings: S(), kop: false, ttd: false, footer: false });
    Api.log('Cetak Kartu Peserta', p.noPendaftaran);
  }

  /* =========================================================
     14 LAPORAN
     ========================================================= */
  const REPORTS = [
    { key: 'rekap-ppdb', title: 'Rekap PPDB per Program & Jalur', desc: 'Kuota, pendaftar, dan hasil seleksi.', build: async () => {
      const [kuota, pd] = await Promise.all([Api.list('kuota'), Api.list('pendaftar')]);
      return { headers: ['Program', 'Jalur', 'Kuota', 'Pendaftar', 'Diterima', 'Cadangan', 'Tidak Diterima'], rows: kuota.map(q => [q.program, q.jalur, q.kuota, pd.filter(p => p.program === q.program && p.jalur === q.jalur).length, pd.filter(p => p.program === q.program && p.jalur === q.jalur && p.status === 'accepted').length, pd.filter(p => p.program === q.program && p.jalur === q.jalur && p.status === 'waiting').length, pd.filter(p => p.program === q.program && p.jalur === q.jalur && p.status === 'not_accepted').length]) };
    } },
    { key: 'pendaftar', title: 'Daftar Pendaftar', desc: 'Seluruh akun pendaftar PPDB.', build: async () => {
      const pd = await Api.list('pendaftar');
      return { headers: ['No. Pendaftaran', 'Nama', 'Asal SD', 'Program', 'Jalur', 'Gelombang', 'Status', 'Tanggal'], rows: pd.map(p => [p.noPendaftaran, p.nama, p.asalSekolah, p.program, p.jalur, p.gelombang, window.MASTER.STATUS_LABEL[p.status] || p.status, dateShort(p.tanggalDaftar)]) };
    } },
    { key: 'verifikasi', title: 'Verifikasi Berkas', desc: 'Status verifikasi dan catatan panitia.', build: async () => {
      const pd = (await Api.list('pendaftar')).filter(p => p.status !== 'draft');
      return { headers: ['No. Pendaftaran', 'Nama', 'Status', 'Verifikator', 'Catatan', 'Dikirim'], rows: pd.map(p => [p.noPendaftaran, p.nama, window.MASTER.STATUS_LABEL[p.status] || p.status, p.verifikator || '-', p.catatan || '-', dateShort(p.submittedAt)]) };
    } },
    { key: 'hasil', title: 'Hasil Seleksi PPDB', desc: 'Skor dan peringkat pendaftar.', build: async () => {
      const pd = (await Api.list('pendaftar')).filter(p => ['accepted', 'waiting', 'not_accepted', 'reregistered'].includes(p.status)).sort((a, b) => (a.peringkat || 999) - (b.peringkat || 999));
      return { headers: ['Peringkat', 'No. Pendaftaran', 'Nama', 'Program', 'Jalur', 'Nilai Rapor', 'Skor', 'Keputusan'], rows: pd.map(p => [p.peringkat || '-', p.noPendaftaran, p.nama, p.program, p.jalur, p.nilaiRapor, p.skor, window.MASTER.STATUS_LABEL[p.status] || p.status]) };
    } },
    { key: 'siswa-baru', title: 'Siswa Baru (Daftar Ulang)', desc: 'Pendaftar yang telah daftar ulang dan memiliki NIS.', build: async () => {
      const [pd, sw] = await Promise.all([Api.list('pendaftar'), Api.list('siswa')]);
      return { headers: ['NIS', 'Nama', 'No. Pendaftaran', 'Program', 'Jalur', 'Asal SD', 'Wali'], rows: pd.filter(p => p.status === 'reregistered').map(p => { const s = sw.find(x => x.asalPendaftar === p.id); return [s ? s.nis : '-', p.nama, p.noPendaftaran, p.program, p.jalur, p.asalSekolah, p.namaAyah]; }) };
    } },
    { key: 'siswa-kelas', title: 'Data Siswa per Kelas', desc: 'Daftar siswa aktif beserta kelasnya.', build: async () => {
      const sw = (await Api.list('siswa')).sort((a, b) => String(a.kelas).localeCompare(String(b.kelas)) || a.nama.localeCompare(b.nama));
      return { headers: ['NIS', 'Nama', 'JK', 'Kelas', 'Tingkat', 'Tahun Masuk', 'Status', 'Kontak'], rows: sw.map(s => [s.nis, s.nama, s.jk, s.kelas || '-', s.tingkat, s.tahunMasuk, s.status, s.kontak]) };
    } },
    { key: 'tagihan', title: 'Tagihan PPDB', desc: 'Tagihan pendaftaran dan daftar ulang.', build: async () => {
      const [tags, pd] = await Promise.all([Api.list('tagihan'), Api.list('pendaftar')]);
      return { headers: ['No. Pendaftaran', 'Nama', 'Jenis', 'Nominal', 'Jatuh Tempo', 'Status', 'Kuitansi'], rows: tags.map(t => [t.noPendaftaran, (pd.find(p => p.id === t.pendaftarId) || {}).nama || '-', t.jenis, rupiah(t.nominal), dateShort(t.jatuhTempo), t.status, t.noKuitansi || '-']) };
    } },
    { key: 'penerimaan', title: 'Penerimaan Pembayaran', desc: 'Pembayaran yang telah diverifikasi bendahara.', build: async () => {
      const [pays, tags, pd] = await Promise.all([Api.list('pembayaran'), Api.list('tagihan'), Api.list('pendaftar')]);
      const list = pays.filter(p => p.status === 'Terverifikasi');
      return { headers: ['Tanggal', 'Kuitansi', 'No. Pendaftaran', 'Nama', 'Jenis', 'Metode', 'Nominal', 'Diterima Oleh'], rows: list.map(p => { const t = tags.find(x => x.id === p.tagihanId) || {}; return [dateShort(p.tanggal), p.noKuitansi || t.noKuitansi || '-', p.noPendaftaran, (pd.find(x => x.id === p.pendaftarId) || {}).nama || '-', t.jenis || '-', p.metode, rupiah(p.nominal), p.diterimaOleh || '-']; }) };
    } },
    { key: 'tunggakan', title: 'Tunggakan PPDB', desc: 'Tagihan yang belum dibayar atau ditolak.', build: async () => {
      const [tags, pd] = await Promise.all([Api.list('tagihan'), Api.list('pendaftar')]);
      const list = tags.filter(t => t.status !== 'Lunas');
      return { headers: ['No. Pendaftaran', 'Nama', 'Jenis', 'Nominal', 'Jatuh Tempo', 'Status', 'Kontak'], rows: list.map(t => { const p = pd.find(x => x.id === t.pendaftarId) || {}; return [t.noPendaftaran, p.nama || '-', t.jenis, rupiah(t.nominal), dateShort(t.jatuhTempo), t.status, p.hp || '-']; }) };
    } },
    { key: 'guru', title: 'Data Guru & Tenaga Kependidikan', desc: 'Seluruh pendidik dan tenaga kependidikan.', build: async () => {
      const g = await Api.list('guru');
      return { headers: ['No', 'Nama', 'Jabatan', 'Bidang/Tugas', 'Tampil'], rows: g.map((x, i) => [i + 1, x.nama, x.jabatan, x.bidang || '-', x.tampil]) };
    } },
    { key: 'peminjaman', title: 'Peminjaman Perpustakaan', desc: 'Sirkulasi peminjaman dan pengembalian buku.', build: async () => {
      const p = await Api.list('peminjaman');
      return { headers: ['Buku', 'Peminjam', 'Kelas', 'Pinjam', 'Jatuh Tempo', 'Kembali', 'Status', 'Denda'], rows: p.map(x => [x.judul, x.anggota, x.kelas, dateShort(x.tanggalPinjam), dateShort(x.jatuhTempo), x.tanggalKembali ? dateShort(x.tanggalKembali) : '-', x.status, rupiah(x.denda)]) };
    } },
    { key: 'denda', title: 'Denda Perpustakaan', desc: 'Denda keterlambatan pengembalian buku.', build: async () => {
      const p = (await Api.list('peminjaman')).filter(x => Number(x.denda) > 0);
      return { headers: ['Buku', 'Peminjam', 'Kelas', 'Jatuh Tempo', 'Kembali', 'Denda'], rows: p.map(x => [x.judul, x.anggota, x.kelas, dateShort(x.jatuhTempo), x.tanggalKembali ? dateShort(x.tanggalKembali) : '-', rupiah(x.denda)]) };
    } },
    { key: 'pengaduan', title: 'Rekap Pengaduan', desc: 'Tiket pengaduan dan status penanganan.', build: async () => {
      const p = await Api.list('pengaduan');
      return { headers: ['Tiket', 'Nama', 'Kategori', 'Tanggal', 'Status', 'Jumlah Balasan'], rows: p.map(x => [x.tiket, x.nama, x.kategori, dateShort(x.tanggal), x.status, (x.balasan || []).length]) };
    } },
    { key: 'log', title: 'Log Aktivitas Sistem', desc: 'Jejak audit 100 aktivitas terakhir.', build: async () => {
      const l = (await Api.list('logAktivitas')).slice(0, 100);
      return { headers: ['Waktu', 'Pengguna', 'Peran', 'Aksi', 'Detail'], rows: l.map(x => [dateTime(x.waktu), x.user, x.role, x.aksi, x.detail]), landscape: true };
    } }
  ];

  A.register('laporan', async function (host) {
    const active = A.state.report || null;
    if (!active) {
      host.innerHTML = head('14 Laporan', 'Laporan siap tampil, dicetak (PDF ber-kop), dan diekspor CSV.') +
        '<div class="grid-3">' + REPORTS.map((r, i) => '<div class="card"><div style="display:flex;justify-content:space-between;align-items:flex-start"><span class="eyebrow">Laporan ' + (i + 1) + '</span><span class="kpi-ic">' + icon('chart', 16) + '</span></div><h3 style="font-size:15px;margin:10px 0 4px">' + esc(r.title) + '</h3><p class="small muted" style="min-height:32px">' + esc(r.desc) + '</p><button class="btn btn-soft btn-sm btn-block" data-report="' + r.key + '">Tampilkan</button></div>').join('') + '</div>';
      $$('[data-report]').forEach(b => b.onclick = async () => {
        const def = REPORTS.find(r => r.key === b.dataset.report);
        host.innerHTML = emptyState('Menyiapkan laporan...', 'clock');
        const data = await def.build();
        A.state.report = { def, data };
        A.renderPage();
      });
      return;
    }
    const { def, data } = active;
    host.innerHTML = head(def.title, def.desc, '<button class="btn btn-ghost btn-sm" id="back-reports">' + icon('arrow', 15) + ' Semua Laporan</button><button class="btn btn-soft btn-sm" id="csv-report">' + icon('download', 15) + ' CSV</button><button class="btn btn-primary btn-sm" id="print-report">' + icon('print', 15) + ' Cetak / PDF</button>') +
      '<div class="panel"><div class="panel-head"><div><h3>' + esc(def.title) + '</h3><p>' + data.rows.length + ' baris · dicetak ' + dateTime(new Date()) + '</p></div></div><div class="table-wrap" style="border:0"><table class="data"><thead><tr>' + data.headers.map(h => '<th>' + esc(h) + '</th>').join('') + '</tr></thead><tbody>' +
      (data.rows.length ? data.rows.map(r => '<tr>' + r.map(c => '<td>' + esc(c) + '</td>').join('') + '</tr>').join('') : '<tr><td colspan="' + data.headers.length + '">' + emptyState('Tidak ada data.', 'info') + '</td></tr>') +
      '</tbody></table></div></div>';
    $('#back-reports').onclick = () => { A.state.report = null; A.renderPage(); };
    $('#csv-report').onclick = () => downloadCSV(def.key, data.headers, data.rows);
    $('#print-report').onclick = () => {
      const table = '<table><thead><tr>' + data.headers.map(h => '<th>' + esc(h) + '</th>').join('') + '</tr></thead><tbody>' +
        data.rows.map(r => '<tr>' + r.map(c => '<td>' + esc(c) + '</td>').join('') + '</tr>').join('') + '</tbody></table>';
      printDoc({
        title: def.title, landscape: !!(data.landscape || data.headers.length > 6),
        html: '<h1 class="judul">' + esc(def.title) + '</h1><p class="sub">' + esc(S().nama || '') + ' · Tahun Ajaran ' + esc(PP().tahun || '') + '</p><div class="meta"><span>Dicetak: ' + dateTime(new Date()) + '</span><span>Oleh: ' + esc(ME().nama) + '</span></div>' + table,
        settings: S(), jabatan: 'Kepala Sekolah', nama: S().kepala || 'Yohanes Sucipto, S.Ag'
      });
      Api.log('Cetak Laporan', def.title);
    };
  });

})();
