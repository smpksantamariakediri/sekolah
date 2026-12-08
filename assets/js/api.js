/* =========================================================
   LAPISAN API — mode demo (localStorage) & mode live (Apps Script)
   ========================================================= */
(function () {
  const LS_DB = 'sanmaria.db.v' + (window.CONFIG.DEMO_SEED_VERSION || 1);
  const LS_SESSION = 'sanmaria.session';
  const LS_ATTEMPTS = 'sanmaria.attempts';
  let memory = null;
  let queue = Promise.resolve();

  const clone = (v) => v == null ? v : JSON.parse(JSON.stringify(v));
  const uid = (p) => (p || 'row') + '_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  const nowISO = () => new Date().toISOString();
  const isLive = () => !!(window.CONFIG.API_URL && window.CONFIG.API_URL.trim());

  /* ---------- penyimpanan demo ---------- */
  function ensureDemo() {
    if (memory) return memory;
    let db = null;
    try { db = JSON.parse(localStorage.getItem(LS_DB)); } catch (e) { db = null; }
    if (!db || !db.tables || db.version !== window.CONFIG.DEMO_SEED_VERSION) {
      db = window.seedDatabase();
      try { localStorage.setItem(LS_DB, JSON.stringify(db)); } catch (e) { console.warn('localStorage penuh', e); }
    }
    memory = db;
    return db;
  }
  function saveDemo() {
    try { localStorage.setItem(LS_DB, JSON.stringify(memory)); }
    catch (e) {
      alert('Penyimpanan browser penuh. Hapus sebagian data galeri/dokumen, atau gunakan mode Google Sheets.');
      throw e;
    }
  }
  function tbl(name) {
    const db = ensureDemo();
    if (!db.tables[name]) db.tables[name] = [];
    return db.tables[name];
  }
  function withDemo(fn) {
    queue = queue.then(() => { const r = fn(); saveDemo(); return r; });
    return queue;
  }

  /* ---------- sesi ---------- */
  const Session = {
    get() { try { return JSON.parse(localStorage.getItem(LS_SESSION) || 'null'); } catch (e) { return null; } },
    set(v) { localStorage.setItem(LS_SESSION, JSON.stringify(v)); },
    clear() { localStorage.removeItem(LS_SESSION); },
    user() { const s = this.get(); return s ? s.user : null; },
    isStaff() { const s = this.get(); return !!(s && (s.kind === 'staff' || (s.user && s.user.role))); },
    isApplicant() { const s = this.get(); return !!(s && s.kind === 'applicant'); },
    token() { const s = this.get(); return s ? s.token || '' : ''; }
  };

  /* ---------- live request ---------- */
  async function liveGet(params) {
    const url = new URL(window.CONFIG.API_URL);
    Object.keys(params).forEach(k => url.searchParams.set(k, params[k]));
    const res = await fetch(url.toString(), { redirect: 'follow' });
    if (!res.ok) throw new Error('Gagal menghubungi server (' + res.status + ')');
    const json = await res.json();
    if (json.error) throw new Error(json.error);
    return json;
  }
  async function livePost(action, payload) {
    const body = Object.assign({ action, token: Session.token() }, payload || {});
    const res = await fetch(window.CONFIG.API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(body),
      redirect: 'follow'
    });
    if (!res.ok) throw new Error('Gagal menghubungi server (' + res.status + ')');
    const json = await res.json();
    if (json.error) throw new Error(json.error);
    return json;
  }

  const Api = {
    Session,
    isLive,
    async init() {
      if (!isLive()) ensureDemo();
      return true;
    },

    async list(table, opts) {
      opts = opts || {};
      if (isLive()) {
        const r = await liveGet({ action: 'list', table, token: Session.token() });
        return r.data || [];
      }
      let rows = clone(tbl(table));
      if (opts.where) rows = rows.filter(r => Object.keys(opts.where).every(k => r[k] === opts.where[k]));
      if (opts.sort) {
        const [key, dir] = opts.sort.split(':');
        rows.sort((a, b) => (a[key] > b[key] ? 1 : a[key] < b[key] ? -1 : 0) * (dir === 'desc' ? -1 : 1));
      }
      return rows;
    },

    async get(table, id) {
      if (isLive()) {
        const rows = await this.list(table);
        return rows.find(r => r.id === id) || null;
      }
      return clone(tbl(table).find(r => r.id === id) || null);
    },

    async insert(table, row) {
      if (isLive()) {
        const r = await livePost('save', { table, row });
        return r.row || row;
      }
      return withDemo(() => {
        const data = Object.assign({}, row);
        data.id = data.id || uid(table.toLowerCase());
        data.createdAt = data.createdAt || nowISO();
        data.updatedAt = nowISO();
        tbl(table).push(data);
        return clone(data);
      });
    },

    async update(table, id, patch) {
      if (isLive()) {
        const row = await this.get(table, id);
        const r = await livePost('save', { table, row: Object.assign({}, row, patch, { id }) });
        return r.row || patch;
      }
      return withDemo(() => {
        const row = tbl(table).find(r => r.id === id);
        if (!row) throw new Error('Data tidak ditemukan');
        Object.assign(row, patch, { updatedAt: nowISO() });
        return clone(row);
      });
    },

    async remove(table, id) {
      if (isLive()) return livePost('remove', { table, id });
      return withDemo(() => {
        const rows = tbl(table);
        const i = rows.findIndex(r => r.id === id);
        if (i >= 0) rows.splice(i, 1);
        return true;
      });
    },

    async upload(file, folder) {
      if (isLive()) {
        const dataUrl = await UiFile.toDataUrl(file);
        const r = await livePost('upload', { name: file.name, mime: file.type, data: dataUrl, folder: folder || 'umum' });
        return { url: r.url, name: file.name };
      }
      const url = await UiFile.toDataUrl(file);
      return { url, name: file.name };
    },

    /* ---------- autentikasi ---------- */
    async loginStaff(email, password) {
      const key = 'staff:' + email.toLowerCase();
      const attempt = checkAttempts(key);
      if (attempt.locked) throw new Error('Terlalu banyak percobaan. Coba lagi dalam ' + attempt.minutes + ' menit.');
      if (isLive()) {
        const r = await livePost('login', { email, password });
        Session.set({ kind: 'staff', user: r.user, token: r.token });
        resetAttempts(key);
        await this.log('Login', 'Login staf: ' + r.user.email);
        return r.user;
      }
      const user = tbl('users').find(u => String(u.email).toLowerCase() === String(email).toLowerCase());
      if (!user || user.password !== password) { addAttempt(key); throw new Error('Email atau kata sandi salah.'); }
      if (user.aktif !== 'Ya') throw new Error('Akun dinonaktifkan. Hubungi administrator.');
      resetAttempts(key);
      const safe = Object.assign({}, user); delete safe.password;
      Session.set({ kind: 'staff', user: safe, token: 'demo' });
      await this.log('Login', 'Login staf: ' + user.email);
      return safe;
    },

    async loginApplicant(email, password) {
      const key = 'app:' + email.toLowerCase();
      const attempt = checkAttempts(key);
      if (attempt.locked) throw new Error('Terlalu banyak percobaan. Coba lagi dalam ' + attempt.minutes + ' menit.');
      if (isLive()) {
        const r = await livePost('ppdbLogin', { email, password });
        Session.set({ kind: 'applicant', user: r.user, token: r.token });
        resetAttempts(key);
        return r.user;
      }
      const pd = tbl('pendaftar').find(p => String(p.email).toLowerCase() === String(email).toLowerCase());
      if (!pd || pd.password !== password) { addAttempt(key); throw new Error('Email atau kata sandi salah.'); }
      resetAttempts(key);
      const safe = Object.assign({}, pd); delete safe.password;
      Session.set({ kind: 'applicant', user: safe, token: 'demo' });
      return safe;
    },

    logout() { Session.clear(); },
    async changePassword(oldPw, newPw) {
      const s = Session.get();
      if (!s) throw new Error('Sesi berakhir');
      if (s.kind === 'staff') {
        if (isLive()) return livePost('changePassword', { old: oldPw, baru: newPw });
        const u = tbl('users').find(x => x.id === s.user.id);
        if (!u || u.password !== oldPw) throw new Error('Kata sandi lama salah');
        await this.update('users', u.id, { password: newPw });
      } else {
        if (isLive()) return livePost('portalChangePassword', { old: oldPw, baru: newPw });
        const p = tbl('pendaftar').find(x => x.id === s.user.id);
        if (!p || p.password !== oldPw) throw new Error('Kata sandi lama salah');
        await this.update('pendaftar', p.id, { password: newPw });
      }
      return true;
    },

    /* ---------- log & notifikasi ---------- */
    async log(aksi, detail) {
      const user = Session.user() || { nama: 'Pengunjung', role: 'Publik' };
      const row = { waktu: nowISO(), user: user.nama, role: user.role || 'Calon Peserta Didik', aksi: aksi || 'Aktivitas', detail: detail || '' };
      if (isLive()) { try { await livePost('log', row); } catch (e) {} return; }
      return withDemo(() => {
        const rows = tbl('logAktivitas');
        rows.unshift(Object.assign({ id: uid('log') }, row));
        if (rows.length > 400) rows.length = 400;
      });
    },

    async notify(targetRole, judul, isi) {
      const user = Session.user();
      const row = { targetRole, judul, isi, tanggal: nowISO(), readBy: [], oleh: user ? user.nama : 'Sistem' };
      if (isLive()) { return (await livePost('notify', row)).row; }
      return this.insert('notifikasi', row);
    },

    async markNotificationsRead(role) {
      if (isLive()) { try { await livePost('notifRead', { role }); } catch (e) {} return; }
      const user = Session.user();
      if (!user) return;
      const rows = tbl('notifikasi').filter(n => n.targetRole === role || n.targetRole === 'all');
      return withDemo(() => rows.forEach(n => { n.readBy = n.readBy || []; if (!n.readBy.includes(user.id)) n.readBy.push(user.id); }));
    },

    /* ---------- PPDB ---------- */
    async registerApplicant(payload) {
      if (isLive()) {
        const r = await livePost('ppdbRegister', payload);
        Session.set({ kind: 'applicant', user: r.user, token: r.token });
        return r.user;
      }
      if (tbl('pendaftar').some(p => String(p.email).toLowerCase() === String(payload.email).toLowerCase()))
        throw new Error('Email sudah terdaftar. Silakan masuk ke portal.');
      const year = (window.CONFIG.SCHOOL && new Date().getFullYear() + 1) || 2027;
      const seq = tbl('pendaftar').length + 1;
      const row = {
        id: uid('pd'), noPendaftaran: 'PPDB-' + year + '-' + String(seq).padStart(4, '0'),
        nama: payload.nama, email: payload.email, password: payload.password, hp: payload.hp,
        nik: '', jk: '', tempatLahir: '', tanggalLahir: '', alamat: '', agama: '',
        asalSekolah: '', npsn: '', namaAyah: '', namaIbu: '', pekerjaanOrtu: '', hpOrtu: '',
        program: '', jalur: '', gelombang: 'Gelombang 1', nilaiRapor: 0, prestasi: '', jarak: 0,
        dokumen: {}, catatan: '', status: 'draft', tanggalDaftar: nowISO(), submittedAt: '',
        verifikator: '', skor: 0, peringkat: 0
      };
      const saved = await this.insert('pendaftar', row);
      const safe = Object.assign({}, saved); delete safe.password;
      Session.set({ kind: 'applicant', user: safe, token: 'demo' });
      await this.log('Registrasi PPDB', 'Akun pendaftar baru: ' + payload.email);
      return safe;
    },

    async updateApplicant(patch) {
      const user = Session.user();
      if (!user) throw new Error('Sesi berakhir');
      if (isLive()) {
        const r = await livePost('portalSave', { data: patch });
        Session.set({ kind: 'applicant', user: r.user, token: Session.token() });
        return r.user;
      }
      const saved = await this.update('pendaftar', user.id, patch);
      const safe = Object.assign({}, saved); delete safe.password;
      Session.set({ kind: 'applicant', user: safe, token: 'demo' });
      return safe;
    },

    async getApplicant(id) {
      if (isLive()) return Session.user();
      return clone(tbl('pendaftar').find(p => p.id === id) || null);
    },

    me() { return Session.user(); },
    isApplicant() { return Session.isApplicant(); },
    isStaff() { return Session.isStaff(); },

    async createTagihan(pd, jenis, nominal) {
      const existing = (await this.list('tagihan')).find(t => t.pendaftarId === pd.id && t.jenis === jenis);
      if (existing) return existing;
      const year = new Date().getFullYear();
      return this.insert('tagihan', {
        pendaftarId: pd.id, noPendaftaran: pd.noPendaftaran, jenis,
        nominal: Number(nominal) || 0, jatuhTempo: new Date(Date.now() + 14 * 864e5).toISOString().slice(0, 10),
        status: 'Belum Dibayar', noKuitansi: '', tanggal: nowISO(), metode: ''
      });
    },

    async submitApplication(id) {
      const pd = await this.get('pendaftar', id);
      if (!pd) throw new Error('Data pendaftar tidak ditemukan');
      const required = ['nik', 'jk', 'alamat', 'asalSekolah', 'namaAyah', 'namaIbu', 'program', 'jalur', 'gelombang'];
      const missing = required.filter(k => !pd[k]);
      if (missing.length) throw new Error('Data belum lengkap: ' + missing.join(', '));
      if (!pd.dokumen || !pd.dokumen.kk || !pd.dokumen.akta || !pd.dokumen.foto) throw new Error('Dokumen wajib (KK, akta, foto) belum lengkap');
      const gel = (await this.list('gelombang')).find(g => g.nama === pd.gelombang);
      const biaya = gel ? gel.biaya : 150000;
      const updated = await this.update('pendaftar', id, { status: 'submitted', submittedAt: nowISO() });
      await this.createTagihan(updated, 'Biaya Pendaftaran PPDB', biaya);
      await this.log('Kirim Pendaftaran', pd.noPendaftaran + ' dikirim untuk verifikasi');
      await this.notify('Panitia/Verifikator', 'Pendaftaran baru', pd.nama + ' (' + pd.noPendaftaran + ') mengirim berkas untuk diverifikasi.');
      return updated;
    },

    async uploadProof(tagihanId, fileOrUrl, metode) {
      const t = await this.get('tagihan', tagihanId);
      if (!t) throw new Error('Tagihan tidak ditemukan');
      let bukti = fileOrUrl;
      if (fileOrUrl instanceof File) bukti = (await this.upload(fileOrUrl, 'bukti-transfer')).url;
      await this.insert('pembayaran', {
        tagihanId, pendaftarId: t.pendaftarId, noPendaftaran: t.noPendaftaran,
        metode: metode || 'Transfer Bank', nominal: t.nominal, bukti: bukti || '',
        tanggal: nowISO(), status: 'Menunggu Verifikasi', catatan: '', noKuitansi: '', diterimaOleh: ''
      });
      await this.update('tagihan', tagihanId, { status: 'Menunggu Verifikasi', metode: metode || 'Transfer Bank' });
      await this.log('Unggah Bukti Bayar', t.noPendaftaran + ' · ' + t.jenis);
      await this.notify('Bendahara', 'Bukti pembayaran baru', t.noPendaftaran + ' mengunggah bukti pembayaran ' + t.jenis + '.');
      return true;
    },

    nextKuitansi() {
      const year = new Date().getFullYear();
      let max = 0;
      try {
        tbl('tagihan').forEach(t => {
          const m = String(t.noKuitansi || '').match(/(\d+)$/);
          if (m) max = Math.max(max, Number(m[1]));
        });
      } catch (e) {}
      return 'KWT/' + year + '/' + String(max + 1).padStart(4, '0');
    },

    async verifyPayment(paymentId, accept, catatan) {
      const pay = await this.get('pembayaran', paymentId);
      if (!pay) throw new Error('Pembayaran tidak ditemukan');
      const admin = Session.user() || { nama: 'Bendahara' };
      if (!accept) {
        await this.update('pembayaran', paymentId, { status: 'Ditolak', catatan: catatan || 'Bukti tidak valid', diterimaOleh: admin.nama });
        const t = await this.get('tagihan', pay.tagihanId);
        if (t) await this.update('tagihan', t.id, { status: 'Belum Dibayar' });
        await this.log('Tolak Pembayaran', pay.noPendaftaran);
        return { ok: true };
      }
      const noKuitansi = pay.noKuitansi || this.nextKuitansi();
      await this.update('pembayaran', paymentId, { status: 'Terverifikasi', noKuitansi, diterimaOleh: admin.nama, catatan: catatan || '' });
      const t = await this.get('tagihan', pay.tagihanId);
      if (t) await this.update('tagihan', t.id, { status: 'Lunas', noKuitansi, metode: pay.metode });
      let siswa = null;
      if (t && t.jenis === 'Daftar Ulang') {
        const pd = await this.get('pendaftar', t.pendaftarId);
        if (pd) siswa = await this.enrollApplicant(pd);
      }
      await this.log('Verifikasi Pembayaran', pay.noPendaftaran + ' · ' + noKuitansi);
      try { await this.notify('Calon Peserta Didik', 'Pembayaran terverifikasi', 'Pembayaran ' + (t ? t.jenis : '') + ' untuk ' + pay.noPendaftaran + ' telah diverifikasi.'); } catch (e) {}
      return { ok: true, noKuitansi, siswa };
    },

    async payCash(tagihanId, nominal, catatan) {
      const t = await this.get('tagihan', tagihanId);
      if (!t) throw new Error('Tagihan tidak ditemukan');
      const admin = Session.user() || { nama: 'Bendahara' };
      const noKuitansi = this.nextKuitansi();
      await this.insert('pembayaran', {
        tagihanId, pendaftarId: t.pendaftarId, noPendaftaran: t.noPendaftaran,
        metode: 'Tunai', nominal: nominal || t.nominal, bukti: '', tanggal: nowISO(),
        status: 'Terverifikasi', catatan: catatan || 'Pembayaran tunai di sekolah', noKuitansi, diterimaOleh: admin.nama
      });
      await this.update('tagihan', tagihanId, { status: 'Lunas', noKuitansi, metode: 'Tunai' });
      let siswa = null;
      if (t.jenis === 'Daftar Ulang') {
        const pd = await this.get('pendaftar', t.pendaftarId);
        if (pd) siswa = await this.enrollApplicant(pd);
      }
      await this.log('Pembayaran Tunai', t.noPendaftaran + ' · ' + noKuitansi);
      return { ok: true, noKuitansi, siswa };
    },

    async generateNIS() {
      const students = await this.list('siswa');
      const year = (new Date().getFullYear() + 1).toString().slice(-2);
      let max = 0;
      students.forEach(s => { const n = Number(String(s.nis || '').slice(-4)); if (n > max) max = n; });
      return '2728' + String(max + 1).padStart(4, '0');
    },

    async enrollApplicant(pd) {
      const existing = (await this.list('siswa')).find(s => s.asalPendaftar === pd.id);
      if (existing) {
        await this.update('pendaftar', pd.id, { status: 'reregistered' });
        return existing;
      }
      const nis = await this.generateNIS();
      const siswa = await this.insert('siswa', {
        nis, nisn: pd.nik || '', nama: pd.nama, jk: pd.jk || '-', kelas: '', tingkat: 'VII',
        tahunMasuk: '2027/2028', status: 'Aktif', wali: pd.namaAyah || '', kontak: pd.hp || '',
        alamat: pd.alamat || '', asalPendaftar: pd.id, program: pd.program, foto: ''
      });
      await this.update('pendaftar', pd.id, { status: 'reregistered' });
      await this.log('Daftar Ulang', pd.noPendaftaran + ' menjadi siswa NIS ' + nis);
      return siswa;
    },

    scoreApplicant(pd) {
      const prestasiPoin = pd.prestasi ? (/provinsi/i.test(pd.prestasi) ? 25 : /kota/i.test(pd.prestasi) ? 20 : 12) : 0;
      const jarakPoin = Math.max(0, 10 - (Number(pd.jarak) || 0)) * 1.2;
      return Math.round(((Number(pd.nilaiRapor) || 0) * 0.7 + prestasiPoin + jarakPoin) * 100) / 100;
    },

    async previewSelection() {
      const rows = (await this.list('pendaftar')).filter(p => ['submitted', 'verified', 'waiting', 'not_accepted', 'accepted'].includes(p.status));
      const quotas = await this.list('kuota');
      const grouped = {};
      rows.forEach(p => { const k = (p.program || 'Reguler') + '|' + (p.jalur || '-'); (grouped[k] = grouped[k] || []).push(p); });
      const out = [];
      Object.keys(grouped).forEach(key => {
        const [program, jalur] = key.split('|');
        const q = quotas.find(x => x.program === program && x.jalur === jalur);
        const kuota = q ? Number(q.kuota) : 0;
        const list = grouped[key].map(p => Object.assign({}, p, { _skor: this.scoreApplicant(p) })).sort((a, b) => b._skor - a._skor);
        list.forEach((p, i) => {
          const keputusan = i < kuota ? 'accepted' : i < kuota + 3 ? 'waiting' : 'not_accepted';
          out.push({ id: p.id, noPendaftaran: p.noPendaftaran, nama: p.nama, program, jalur, nilaiRapor: p.nilaiRapor, prestasi: p.prestasi, skor: p._skor, peringkat: i + 1, kuota, keputusan });
        });
      });
      return out.sort((a, b) => a.program.localeCompare(b.program) || a.jalur.localeCompare(b.jalur) || a.peringkat - b.peringkat);
    },

    async commitSelection(results, announce) {
      const accepted = results.filter(r => r.keputusan === 'accepted');
      for (const r of results) {
        const pd = await this.get('pendaftar', r.id);
        if (!pd) continue;
        await this.update('pendaftar', r.id, { skor: r.skor, peringkat: r.peringkat, status: r.keputusan, catatan: '' });
        if (r.keputusan === 'accepted') {
          const tag = await this.createTagihan(pd, 'Daftar Ulang', 750000);
          if (tag) await this.update('tagihan', tag.id, { nominal: 750000, jatuhTempo: '2027-07-05' });
        }
      }
      // perbarui terisi pada kuota
      const quotas = await this.list('kuota');
      for (const q of quotas) {
        const count = results.filter(r => r.program === q.program && r.jalur === q.jalur && r.keputusan === 'accepted').length;
        await this.update('kuota', q.id, { terisi: count });
      }
      if (announce) {
        const settings = (await this.list('pengaturan'))[0] || { id: 'site' };
        const ppdb = Object.assign({}, settings.ppdb || {}, { hasilDiumumkan: true });
        await this.update('pengaturan', settings.id, { ppdb });
        await this.notify('Calon Peserta Didik', 'Hasil Seleksi Diumumkan', 'Hasil seleksi PPDB telah diumumkan. Silakan cek melalui portal PPDB.');
      }
      await this.log('Seleksi Otomatis', 'Menyimpan hasil seleksi: ' + accepted.length + ' diterima');
      return { accepted: accepted.length, total: results.length };
    },

    async checkResult(noPendaftaran, nik) {
      if (isLive()) return (await livePost('publicCheck', { noPendaftaran, nik })).data;
      const pd = tbl('pendaftar').find(p => p.noPendaftaran.toLowerCase() === String(noPendaftaran).toLowerCase().trim());
      if (!pd || String(pd.nik) !== String(nik).trim()) return null;
      const settings = tbl('pengaturan')[0] || {};
      return {
        noPendaftaran: pd.noPendaftaran, nama: pd.nama, program: pd.program, jalur: pd.jalur,
        status: pd.status, skor: pd.skor, peringkat: pd.peringkat,
        diumumkan: !!(settings.ppdb && settings.ppdb.hasilDiumumkan)
      };
    },

    async createTicket(payload) {
      if (isLive()) return (await livePost('publicTicket', payload)).row;
      const seq = tbl('pengaduan').length + 1;
      const tiket = 'TKT-' + new Date().getFullYear() + '-' + String(seq).padStart(4, '0');
      return this.insert('pengaduan', Object.assign({ tiket, status: 'Baru', tanggal: nowISO(), balasan: [] }, payload));
    },

    async trackTicket(tiket, kontak) {
      if (isLive()) return (await livePost('publicTrack', { tiket, kontak })).data;
      return clone(tbl('pengaduan').find(p => p.tiket.toLowerCase() === String(tiket).toLowerCase().trim() && (p.kontak === kontak || !kontak)) || null);
    },

    resetDemo() {
      localStorage.removeItem(LS_DB);
      localStorage.removeItem(LS_SESSION);
      memory = null;
      location.reload();
    }
  };

  /* ---------- helper login attempt ---------- */
  function getAttempts() { try { return JSON.parse(localStorage.getItem(LS_ATTEMPTS) || '{}'); } catch (e) { return {}; } }
  function checkAttempts(key) {
    const all = getAttempts();
    const a = all[key];
    if (!a) return { locked: false };
    if (a.lockedUntil && a.lockedUntil > Date.now()) return { locked: true, minutes: Math.ceil((a.lockedUntil - Date.now()) / 60000) };
    if (a.lockedUntil && a.lockedUntil <= Date.now()) { delete all[key]; localStorage.setItem(LS_ATTEMPTS, JSON.stringify(all)); }
    return { locked: false };
  }
  function addAttempt(key) {
    const all = getAttempts();
    const a = all[key] || { count: 0 };
    a.count++;
    if (a.count >= 5) { a.lockedUntil = Date.now() + 5 * 60000; a.count = 0; }
    all[key] = a;
    localStorage.setItem(LS_ATTEMPTS, JSON.stringify(all));
  }
  function resetAttempts(key) { const all = getAttempts(); delete all[key]; localStorage.setItem(LS_ATTEMPTS, JSON.stringify(all)); }

  /* ---------- util file ---------- */
  const UiFile = {
    toDataUrl(file, maxWidth, quality) {
      return new Promise((resolve, reject) => {
        if (!file) return reject(new Error('File kosong'));
        if (file.type.startsWith('image/')) {
          const reader = new FileReader();
          reader.onload = () => {
            const img = new Image();
            img.onload = () => {
              const max = maxWidth || 1100;
              const scale = Math.min(1, max / Math.max(img.width, img.height));
              const c = document.createElement('canvas');
              c.width = Math.round(img.width * scale); c.height = Math.round(img.height * scale);
              c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
              resolve(c.toDataURL('image/jpeg', quality || 0.82));
            };
            img.onerror = () => resolve(reader.result);
            img.src = reader.result;
          };
          reader.onerror = reject;
          reader.readAsDataURL(file);
        } else {
          if (!isLive() && file.size > 1.6 * 1024 * 1024) return reject(new Error('Maksimal 1,6 MB untuk mode demo. Kompres PDF atau gunakan Google Sheets.'));
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result);
          reader.onerror = reject;
          reader.readAsDataURL(file);
        }
      });
    }
  };

  window.Api = Api;
  window.UiFile = UiFile;
})();
