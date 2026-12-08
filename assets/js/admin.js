/* =========================================================
   PANEL ADMIN — kerangka, login, dasbor, CMS, layanan, sistem
   ========================================================= */
(function () {
  const { $, $$, esc, rupiah, num, dateID, dateShort, dateTime, icon, logo, avatar, toast, modal,
    confirmDialog, statusBadge, emptyState, printDoc, downloadCSV, pageSize } = window.UI;

  const STATE = { me: null, settings: {}, page: 'dashboard', counts: {}, seq: 0 };
  const PAGES = {};
  const RESOURCES = {};

  const ROLE_STAFF = ['Administrator', 'Kepala Sekolah', 'Ketua PPDB', 'Panitia/Verifikator', 'Bendahara',
    'Operator Sekolah (TU)', 'Humas & Konten', 'Pustakawan'];

  const MENU = [
    ['Utama', [['dashboard', 'Dasbor', 'grid']]],
    ['PPDB', [
      ['pendaftar', 'Data Pendaftar', 'users'], ['verifikasi', 'Verifikasi Berkas', 'shield'],
      ['seleksi', 'Seleksi Otomatis', 'award'], ['kuota', 'Kuota Program & Jalur', 'chart'],
      ['gelombang', 'Gelombang', 'calendar'], ['jalur', 'Jalur Pendaftaran', 'compass'],
      ['syarat', 'Syarat Dokumen', 'file'], ['panitia', 'Panitia PPDB', 'idcard'],
      ['tahun', 'Tahun Ajaran', 'calendar']
    ]],
    ['Keuangan', [['tagihan', 'Tagihan', 'file'], ['pembayaran', 'Pembayaran', 'wallet']]],
    ['Akademik', [['siswa', 'Siswa', 'users'], ['guru', 'Guru & Staf', 'graduation'],
      ['kelas', 'Kelas & Kenaikan', 'building'], ['alumni', 'Alumni', 'award']]],
    ['Konten', [
      ['berita', 'Berita & Artikel', 'news'], ['kategori', 'Kategori', 'filter'],
      ['slider', 'Slider Beranda', 'grid'], ['galeri', 'Galeri Foto', 'grid'],
      ['halaman', 'Halaman', 'file'], ['agenda', 'Agenda', 'calendar'],
      ['prestasi', 'Prestasi', 'trophy'], ['ekskul', 'Ekstrakurikuler', 'ball'],
      ['fasilitas', 'Fasilitas', 'building'], ['unduhan', 'Pusat Unduhan', 'download']
    ]],
    ['Perpustakaan', [['buku', 'Buku', 'book'], ['peminjaman', 'Peminjaman', 'basket']]],
    ['Layanan', [['pengaduan', 'Pengaduan', 'info'], ['arsip', 'E-Arsip Privat', 'lock'],
      ['dokumen', 'Cetak Dokumen', 'print'], ['pengumuman', 'Pengumuman & Notifikasi', 'bell']]],
    ['Analitik', [['laporan', '14 Laporan', 'chart']]],
    ['Sistem', [['pengguna', 'Pengguna', 'lock'], ['log', 'Log Aktivitas', 'clock'], ['pengaturan', 'Pengaturan', 'compass']]]
  ];

  const PAGE_ROLES = {
    dashboard: ROLE_STAFF,
    pendaftar: ['Administrator', 'Kepala Sekolah', 'Ketua PPDB', 'Panitia/Verifikator', 'Bendahara', 'Operator Sekolah (TU)'],
    verifikasi: ['Administrator', 'Kepala Sekolah', 'Ketua PPDB', 'Panitia/Verifikator'],
    seleksi: ['Administrator', 'Kepala Sekolah', 'Ketua PPDB', 'Panitia/Verifikator'],
    kuota: ['Administrator', 'Kepala Sekolah', 'Ketua PPDB', 'Panitia/Verifikator', 'Operator Sekolah (TU)'],
    gelombang: ['Administrator', 'Kepala Sekolah', 'Ketua PPDB', 'Panitia/Verifikator'],
    jalur: ['Administrator', 'Kepala Sekolah', 'Ketua PPDB', 'Panitia/Verifikator'],
    syarat: ['Administrator', 'Kepala Sekolah', 'Ketua PPDB', 'Panitia/Verifikator'],
    panitia: ['Administrator', 'Kepala Sekolah', 'Ketua PPDB'],
    tahun: ['Administrator', 'Kepala Sekolah', 'Ketua PPDB', 'Operator Sekolah (TU)'],
    tagihan: ['Administrator', 'Kepala Sekolah', 'Ketua PPDB', 'Bendahara'],
    pembayaran: ['Administrator', 'Kepala Sekolah', 'Ketua PPDB', 'Bendahara'],
    siswa: ['Administrator', 'Kepala Sekolah', 'Ketua PPDB', 'Bendahara', 'Operator Sekolah (TU)'],
    guru: ['Administrator', 'Kepala Sekolah', 'Operator Sekolah (TU)'],
    kelas: ['Administrator', 'Kepala Sekolah', 'Operator Sekolah (TU)'],
    alumni: ['Administrator', 'Kepala Sekolah', 'Operator Sekolah (TU)'],
    berita: ['Administrator', 'Kepala Sekolah', 'Humas & Konten'],
    kategori: ['Administrator', 'Kepala Sekolah', 'Humas & Konten'],
    slider: ['Administrator', 'Kepala Sekolah', 'Humas & Konten'],
    galeri: ['Administrator', 'Kepala Sekolah', 'Humas & Konten'],
    halaman: ['Administrator', 'Kepala Sekolah', 'Humas & Konten'],
    agenda: ['Administrator', 'Kepala Sekolah', 'Humas & Konten', 'Operator Sekolah (TU)'],
    prestasi: ['Administrator', 'Kepala Sekolah', 'Humas & Konten'],
    ekskul: ['Administrator', 'Kepala Sekolah', 'Humas & Konten'],
    fasilitas: ['Administrator', 'Kepala Sekolah', 'Humas & Konten'],
    unduhan: ['Administrator', 'Kepala Sekolah', 'Humas & Konten', 'Operator Sekolah (TU)'],
    buku: ['Administrator', 'Kepala Sekolah', 'Pustakawan'],
    peminjaman: ['Administrator', 'Kepala Sekolah', 'Pustakawan'],
    pengaduan: ['Administrator', 'Kepala Sekolah', 'Humas & Konten', 'Ketua PPDB'],
    arsip: ['Administrator', 'Kepala Sekolah', 'Ketua PPDB', 'Panitia/Verifikator', 'Bendahara', 'Operator Sekolah (TU)'],
    dokumen: ['Administrator', 'Kepala Sekolah', 'Ketua PPDB', 'Panitia/Verifikator', 'Bendahara', 'Operator Sekolah (TU)'],
    pengumuman: ROLE_STAFF.filter(r => r !== 'Pustakawan'),
    laporan: ['Administrator', 'Kepala Sekolah', 'Ketua PPDB', 'Panitia/Verifikator', 'Bendahara', 'Operator Sekolah (TU)', 'Humas & Konten', 'Pustakawan'],
    pengguna: ['Administrator'],
    log: ['Administrator', 'Kepala Sekolah'],
    pengaturan: ['Administrator', 'Kepala Sekolah']
  };

  const ACTIONS = {
    verify: ['Administrator', 'Ketua PPDB', 'Panitia/Verifikator'],
    commit: ['Administrator', 'Ketua PPDB'],
    payVerify: ['Administrator', 'Bendahara'],
    payCash: ['Administrator', 'Bendahara'],
    classManage: ['Administrator', 'Operator Sekolah (TU)'],
    users: ['Administrator'],
    settings: ['Administrator', 'Kepala Sekolah'],
    archiveDelete: ['Administrator', 'Operator Sekolah (TU)'],
    publish: ['Administrator', 'Kepala Sekolah', 'Humas & Konten']
  };

  const can = (page) => !!STATE.me && (PAGE_ROLES[page] || ROLE_STAFF).includes(STATE.me.role);
  const allow = (action) => !!STATE.me && (ACTIONS[action] || []).includes(STATE.me.role);
  const settings = () => STATE.settings || {};
  const PP = () => settings().ppdb || {};

  /* =========================================================
     REGISTRI SUMBER DAYA (CMS & MASTER)
     ========================================================= */
  const optAktif = ['Ya', 'Tidak'];
  const optStatus = ['Terbit', 'Draft'];
  const optJK = ['Laki-laki', 'Perempuan'];

  RESOURCES.kategori = {
    table: 'kategori', title: 'Kategori Konten', desc: 'Kelompokkan berita, pengumuman, artikel, dan kegiatan.',
    columns: [{ key: 'nama', label: 'Nama', primary: true }, { key: 'slug' }, { key: 'warna', label: 'Warna', render: r => '<span class="chip" style="background:' + esc(r.warna) + '22;color:' + esc(r.warna) + '">' + esc(r.warna) + '</span>' }],
    fields: [{ key: 'nama', label: 'Nama kategori', required: true }, { key: 'slug', label: 'Slug' }, { key: 'warna', label: 'Warna', type: 'color' }]
  };

  RESOURCES.berita = {
    table: 'berita', title: 'Berita, Pengumuman & Artikel', desc: 'Tulis konten dengan editor teks kaya, atur kategori, sampul, dan status terbit.',
    columns: [
      { key: 'judul', label: 'Judul', primary: true, render: r => esc(r.judul) + '<span class="sub">' + esc(r.kategori) + ' · ' + dateShort(r.tanggal) + '</span>' },
      { key: 'penulis', label: 'Penulis' }, { key: 'status', label: 'Status' }
    ],
    fields: [
      { key: 'judul', label: 'Judul', required: true, wide: true },
      { key: 'slug', label: 'Slug URL' },
      { key: 'kategori', label: 'Kategori', type: 'select', options: () => ['Berita', 'Pengumuman', 'Artikel', 'Kegiatan', 'Prestasi'] },
      { key: 'tanggal', label: 'Tanggal', type: 'date', required: true },
      { key: 'penulis', label: 'Penulis' },
      { key: 'status', label: 'Status', type: 'select', options: optStatus },
      { key: 'cover', label: 'Gambar sampul', type: 'image', wide: true },
      { key: 'ringkasan', label: 'Ringkasan', type: 'textarea', wide: true },
      { key: 'isi', label: 'Isi berita', type: 'rich', wide: true }
    ],
    defaults: { kategori: 'Berita', tanggal: new Date().toISOString().slice(0, 10), penulis: 'Humas Sekolah', status: 'Terbit' }
  };

  RESOURCES.slider = {
    table: 'slider', title: 'Slider Beranda', desc: 'Kelola slide utama halaman depan sekolah.',
    columns: [{ key: 'judul', label: 'Judul', primary: true }, { key: 'urutan', label: 'Urutan' }, { key: 'aktif', label: 'Aktif' }],
    fields: [
      { key: 'judul', label: 'Judul slide', required: true, wide: true },
      { key: 'subjudul', label: 'Subjudul', wide: true },
      { key: 'gambar', label: 'Gambar latar', type: 'image', wide: true },
      { key: 'cta', label: 'Teks tombol' }, { key: 'link', label: 'Tautan tombol' },
      { key: 'urutan', label: 'Urutan', type: 'number' }, { key: 'aktif', label: 'Aktif', type: 'select', options: optAktif }
    ],
    defaults: { aktif: 'Ya', urutan: 1 }
  };

  RESOURCES.galeri = {
    table: 'galeri', title: 'Galeri Foto', desc: 'Album multi-foto untuk dokumentasi kegiatan sekolah.',
    columns: [{ key: 'judul', label: 'Judul', primary: true }, { key: 'album' }, { key: 'tanggal', label: 'Tanggal' }, { key: 'fotos', label: 'Foto', render: r => (r.fotos || []).length + ' foto' }],
    fields: [
      { key: 'judul', label: 'Judul album', required: true, wide: true },
      { key: 'album', label: 'Album' }, { key: 'tanggal', label: 'Tanggal', type: 'date' },
      { key: 'cover', label: 'Foto sampul', type: 'image', wide: true },
      { key: 'fotos', label: 'Foto-foto album', type: 'photos', wide: true }
    ],
    defaults: { tanggal: new Date().toISOString().slice(0, 10), fotos: [] }
  };

  RESOURCES.halaman = {
    table: 'halaman', title: 'Halaman Statis', desc: 'Halaman profil, sejarah, dan informasi statis lainnya.',
    columns: [{ key: 'judul', primary: true }, { key: 'slug' }, { key: 'status' }],
    fields: [{ key: 'judul', label: 'Judul halaman', required: true, wide: true }, { key: 'slug', label: 'Slug' }, { key: 'status', label: 'Status', type: 'select', options: optStatus }, { key: 'isi', label: 'Isi halaman', type: 'rich', wide: true }],
    defaults: { status: 'Terbit' }
  };

  RESOURCES.agenda = {
    table: 'agenda', title: 'Agenda Sekolah', desc: 'Kalender kegiatan sekolah yang tampil di beranda.',
    columns: [{ key: 'judul', primary: true }, { key: 'tanggal', label: 'Tanggal' }, { key: 'lokasi', label: 'Lokasi' }],
    fields: [{ key: 'judul', label: 'Nama kegiatan', required: true, wide: true }, { key: 'tanggal', label: 'Tanggal', type: 'date' }, { key: 'waktu', label: 'Waktu' }, { key: 'lokasi', label: 'Lokasi' }, { key: 'deskripsi', label: 'Deskripsi', type: 'textarea', wide: true }]
  };

  RESOURCES.prestasi = {
    table: 'prestasi', title: 'Prestasi', desc: 'Capaian siswa dan sekolah di berbagai bidang.',
    columns: [{ key: 'judul', primary: true }, { key: 'tingkat' }, { key: 'tahun' }, { key: 'siswa', label: 'Siswa/Tim' }],
    fields: [{ key: 'judul', label: 'Prestasi', required: true, wide: true }, { key: 'tingkat', label: 'Tingkat', type: 'select', options: ['Sekolah', 'Kota', 'Provinsi', 'Nasional', 'Internasional'] }, { key: 'tahun', label: 'Tahun' }, { key: 'siswa', label: 'Siswa / Tim' }, { key: 'deskripsi', label: 'Keterangan', type: 'textarea', wide: true }]
  };

  RESOURCES.ekskul = {
    table: 'ekskul', title: 'Ekstrakurikuler', desc: 'Kegiatan pengembangan minat dan bakat siswa.',
    columns: [{ key: 'nama', primary: true }, { key: 'pembina' }, { key: 'jadwal' }],
    fields: [{ key: 'nama', label: 'Nama ekskul', required: true }, { key: 'pembina', label: 'Pembina' }, { key: 'jadwal', label: 'Jadwal' }, { key: 'ikon', label: 'Ikon', type: 'select', options: ['compass', 'basket', 'ball', 'music', 'robot', 'news', 'dance', 'mic', 'book', 'award'] }, { key: 'deskripsi', label: 'Deskripsi', type: 'textarea', wide: true }]
  };

  RESOURCES.fasilitas = {
    table: 'fasilitas', title: 'Fasilitas', desc: 'Sarana dan prasarana pendukung pembelajaran.',
    columns: [{ key: 'nama', primary: true }, { key: 'deskripsi', label: 'Deskripsi' }],
    fields: [{ key: 'nama', label: 'Nama fasilitas', required: true }, { key: 'ikon', label: 'Ikon', type: 'select', options: ['classroom', 'computer', 'flask', 'book', 'hall', 'chapel', 'sport', 'health', 'building'] }, { key: 'deskripsi', label: 'Deskripsi', type: 'textarea', wide: true }]
  };

  RESOURCES.unduhan = {
    table: 'unduhan', title: 'Pusat Unduhan', desc: 'Dokumen yang dapat diunduh publik.',
    columns: [{ key: 'judul', primary: true }, { key: 'kategori' }, { key: 'jenis' }, { key: 'ukuran' }],
    fields: [{ key: 'judul', label: 'Judul dokumen', required: true, wide: true }, { key: 'kategori', label: 'Kategori', type: 'select', options: ['PPDB', 'Akademik', 'Umum'] }, { key: 'jenis', label: 'Jenis file', type: 'select', options: ['PDF', 'DOCX', 'XLSX', 'JPG'] }, { key: 'ukuran', label: 'Ukuran' }, { key: 'file', label: 'Tautan file / unggah', type: 'file' }, { key: 'tanggal', label: 'Tanggal', type: 'date' }]
  };

  RESOURCES.guru = {
    table: 'guru', title: 'Guru & Tenaga Kependidikan', desc: 'Data pendidik dan tenaga kependidikan sekolah.',
    columns: [{ key: 'nama', primary: true, render: r => '<div style="display:flex;gap:8px;align-items:center">' + avatar(r.nama, 28) + '<div><b>' + esc(r.nama) + '</b><span class="sub">' + esc(r.jabatan) + '</span></div></div>' }, { key: 'bidang', label: 'Bidang/Tugas' }, { key: 'tampil', label: 'Tampil' }],
    fields: [{ key: 'nama', label: 'Nama lengkap & gelar', required: true, wide: true }, { key: 'jabatan', label: 'Jabatan', required: true }, { key: 'bidang', label: 'Bidang / tugas tambahan' }, { key: 'kode', label: 'Kode' }, { key: 'foto', label: 'Foto', type: 'image' }, { key: 'urutan', label: 'Urutan', type: 'number' }, { key: 'tampil', label: 'Tampilkan di situs', type: 'select', options: optAktif }],
    defaults: { tampil: 'Ya', urutan: 99 }
  };

  RESOURCES.siswa = {
    table: 'siswa', title: 'Data Siswa', desc: 'Data induk siswa aktif, lulus, dan alumni.',
    columns: [{ key: 'nis', label: 'NIS', primary: true, render: r => '<b>' + esc(r.nis) + '</b><span class="sub">' + esc(r.nama) + '</span>' }, { key: 'kelas', label: 'Kelas' }, { key: 'tingkat' }, { key: 'status' }, { key: 'kontak', label: 'Kontak' }],
    fields: [{ key: 'nis', label: 'NIS', required: true }, { key: 'nisn', label: 'NISN' }, { key: 'nama', label: 'Nama siswa', required: true, wide: true }, { key: 'jk', label: 'Jenis kelamin', type: 'select', options: optJK }, { key: 'kelas', label: 'Kelas' }, { key: 'tingkat', label: 'Tingkat', type: 'select', options: ['VII', 'VIII', 'IX', 'Alumni'] }, { key: 'tahunMasuk', label: 'Tahun masuk' }, { key: 'status', label: 'Status', type: 'select', options: ['Aktif', 'Lulus', 'Pindah', 'Keluar'] }, { key: 'wali', label: 'Wali / orang tua' }, { key: 'kontak', label: 'Kontak' }, { key: 'alamat', label: 'Alamat', type: 'textarea', wide: true }],
    rowActions: (r) => '<button class="btn btn-xs btn-ghost" data-card="' + r.id + '" title="Kartu pelajar">' + icon('idcard', 14) + '</button>'
  };

  RESOURCES.alumni = {
    table: 'alumni', title: 'Alumni', desc: 'Data alumni, otomatis bertambah dari kelulusan massal.',
    columns: [{ key: 'nama', primary: true }, { key: 'tahunLulus', label: 'Tahun lulus' }, { key: 'pekerjaan' }, { key: 'instansi' }],
    fields: [{ key: 'nama', label: 'Nama alumni', required: true, wide: true }, { key: 'tahunLulus', label: 'Tahun lulus' }, { key: 'pekerjaan', label: 'Pekerjaan / pendidikan' }, { key: 'instansi', label: 'Instansi' }, { key: 'pesan', label: 'Pesan / testimoni', type: 'textarea', wide: true }]
  };

  RESOURCES.buku = {
    table: 'buku', title: 'Koleksi Perpustakaan', desc: 'Katalog buku dan ketersediaan stok.',
    columns: [{ key: 'judul', primary: true, render: r => '<b>' + esc(r.judul) + '</b><span class="sub">' + esc(r.penulis) + '</span>' }, { key: 'kategori' }, { key: 'stok', label: 'Stok' }, { key: 'tersedia', label: 'Tersedia' }, { key: 'rak', label: 'Rak' }],
    fields: [{ key: 'judul', label: 'Judul buku', required: true, wide: true }, { key: 'penulis', label: 'Penulis' }, { key: 'penerbit', label: 'Penerbit' }, { key: 'tahun', label: 'Tahun' }, { key: 'isbn', label: 'ISBN' }, { key: 'kategori', label: 'Kategori' }, { key: 'stok', label: 'Stok', type: 'number' }, { key: 'tersedia', label: 'Tersedia', type: 'number' }, { key: 'rak', label: 'Rak' }, { key: 'cover', label: 'Warna sampul', type: 'color' }],
    defaults: { stok: 1, tersedia: 1, cover: '#166534' }
  };

  RESOURCES.peminjaman = {
    table: 'peminjaman', title: 'Peminjaman & Denda', desc: 'Catat pinjam, perpanjang, pengembalian, dan denda keterlambatan.',
    columns: [{ key: 'judul', label: 'Buku', primary: true, render: r => '<b>' + esc(r.judul) + '</b><span class="sub">' + esc(r.anggota) + ' · ' + esc(r.kelas) + '</span>' }, { key: 'tanggalPinjam', label: 'Pinjam' }, { key: 'jatuhTempo', label: 'Jatuh tempo' }, { key: 'status' }, { key: 'denda', label: 'Denda', render: r => rupiah(r.denda) }],
    fields: [{ key: 'judul', label: 'Judul buku', required: true }, { key: 'anggota', label: 'Nama peminjam', required: true }, { key: 'kelas', label: 'Kelas' }, { key: 'tanggalPinjam', label: 'Tanggal pinjam', type: 'date' }, { key: 'jatuhTempo', label: 'Jatuh tempo', type: 'date' }, { key: 'tanggalKembali', label: 'Tanggal kembali', type: 'date' }, { key: 'status', label: 'Status', type: 'select', options: ['Dipinjam', 'Terlambat', 'Dikembalikan'] }, { key: 'denda', label: 'Denda', type: 'number' }, { key: 'perpanjangan', label: 'Perpanjangan', type: 'number' }],
    defaults: { status: 'Dipinjam', denda: 0, perpanjangan: 0, tanggalPinjam: new Date().toISOString().slice(0, 10) },
    rowActions: (r) => r.status !== 'Dikembalikan' ? '<button class="btn btn-xs btn-ghost" data-extend="' + r.id + '">Perpanjang</button><button class="btn btn-xs btn-soft" data-return="' + r.id + '">Kembalikan</button>' : ''
  };

  RESOURCES.panitia = {
    table: 'panitia', title: 'Panitia PPDB', desc: 'Susunan panitia dan verifikator PPDB.',
    columns: [{ key: 'nama', primary: true }, { key: 'peran' }, { key: 'email' }, { key: 'hp', label: 'WhatsApp' }, { key: 'aktif' }],
    fields: [{ key: 'nama', label: 'Nama', required: true, wide: true }, { key: 'peran', label: 'Peran', type: 'select', options: ['Ketua PPDB', 'Verifikator Berkas', 'Bendahara PPDB', 'Operator Data', 'Anggota'] }, { key: 'email', label: 'Email' }, { key: 'hp', label: 'WhatsApp' }, { key: 'aktif', label: 'Aktif', type: 'select', options: optAktif }],
    defaults: { aktif: 'Ya' }
  };

  RESOURCES.gelombang = {
    table: 'gelombang', title: 'Gelombang Pendaftaran', desc: 'Jadwal dan biaya pendaftaran per gelombang.',
    columns: [{ key: 'nama', primary: true }, { key: 'mulai', label: 'Mulai' }, { key: 'selesai', label: 'Selesai' }, { key: 'biaya', label: 'Biaya', render: r => rupiah(r.biaya) }, { key: 'aktif' }],
    fields: [{ key: 'nama', label: 'Nama gelombang', required: true }, { key: 'mulai', label: 'Tanggal mulai', type: 'date' }, { key: 'selesai', label: 'Tanggal selesai', type: 'date' }, { key: 'biaya', label: 'Biaya pendaftaran', type: 'number' }, { key: 'aktif', label: 'Aktif', type: 'select', options: optAktif }],
    defaults: { aktif: 'Ya', biaya: 150000 }
  };

  RESOURCES.jalur = {
    table: 'jalur', title: 'Jalur Pendaftaran', desc: 'Jalur zonasi, afirmasi, prestasi, dan perpindahan.',
    columns: [{ key: 'nama', primary: true }, { key: 'deskripsi' }, { key: 'aktif' }],
    fields: [{ key: 'nama', label: 'Nama jalur', required: true }, { key: 'deskripsi', label: 'Deskripsi', type: 'textarea', wide: true }, { key: 'aktif', label: 'Aktif', type: 'select', options: optAktif }],
    defaults: { aktif: 'Ya' }
  };

  RESOURCES.syarat = {
    table: 'syarat', title: 'Syarat Dokumen', desc: 'Dokumen yang harus diunggah calon peserta didik.',
    columns: [{ key: 'nama', primary: true }, { key: 'wajib' }, { key: 'keterangan' }, { key: 'aktif' }],
    fields: [{ key: 'nama', label: 'Nama dokumen', required: true, wide: true }, { key: 'wajib', label: 'Wajib', type: 'select', options: optAktif }, { key: 'keterangan', label: 'Keterangan', type: 'textarea', wide: true }, { key: 'aktif', label: 'Aktif', type: 'select', options: optAktif }],
    defaults: { wajib: 'Ya', aktif: 'Ya' }
  };

  RESOURCES.kuota = {
    table: 'kuota', title: 'Kuota Program & Jalur', desc: 'Batas jumlah peserta didik yang diterima per program dan jalur.',
    columns: [{ key: 'program', primary: true }, { key: 'jalur' }, { key: 'kuota' }, { key: 'terisi' }],
    fields: [{ key: 'program', label: 'Program', type: 'select', options: window.MASTER.PROGRAMS }, { key: 'jalur', label: 'Jalur', type: 'select', options: window.MASTER.JALUR }, { key: 'kuota', label: 'Kuota', type: 'number' }, { key: 'terisi', label: 'Terisi', type: 'number' }],
    defaults: { kuota: 20, terisi: 0 }
  };

  RESOURCES.tahun = {
    table: 'tahunAjaran', title: 'Tahun Ajaran', desc: 'Tahun ajaran dan kode NIS siswa.',
    columns: [{ key: 'nama', primary: true }, { key: 'kodeNis', label: 'Kode NIS' }, { key: 'aktif' }],
    fields: [{ key: 'nama', label: 'Tahun ajaran', required: true }, { key: 'kodeNis', label: 'Kode NIS (4 digit)' }, { key: 'aktif', label: 'Aktif', type: 'select', options: optAktif }],
    defaults: { aktif: 'Tidak' }
  };

  RESOURCES.arsip = {
    table: 'arsip', title: 'E-Arsip Privat', desc: 'Arsip dokumen internal sekolah. Akses terbatas sesuai peran.',
    private: true,
    columns: [{ key: 'judul', primary: true }, { key: 'kategori' }, { key: 'pemilik' }, { key: 'akses' }, { key: 'tanggal', label: 'Tanggal' }],
    fields: [{ key: 'judul', label: 'Judul arsip', required: true, wide: true }, { key: 'kategori', label: 'Kategori', type: 'select', options: ['SK', 'Berita Acara', 'Keuangan', 'Notulen', 'Surat', 'Lainnya'] }, { key: 'pemilik', label: 'Pemilik / unit' }, { key: 'akses', label: 'Hak akses' }, { key: 'tanggal', label: 'Tanggal', type: 'date' }, { key: 'file', label: 'File arsip', type: 'file' }, { key: 'ukuran', label: 'Ukuran' }],
    defaults: { tanggal: new Date().toISOString().slice(0, 10), akses: 'Internal' }
  };

  /* =========================================================
     HELPERS
     ========================================================= */
  function fieldHtml(f, val) {
    const v = val == null ? '' : val;
    const wide = f.wide ? ' style="grid-column:1/-1"' : '';
    let inner = '';
    const req = f.required ? ' required' : '';
    switch (f.type) {
      case 'textarea':
        inner = '<textarea class="textarea" name="' + f.key + '"' + req + '>' + esc(v) + '</textarea>'; break;
      case 'select': {
        const opts = typeof f.options === 'function' ? f.options() : (f.options || []);
        inner = '<select class="select" name="' + f.key + '"' + req + '>' + (f.required ? '<option value="">Pilih</option>' : '') +
          opts.map(o => { const value = Array.isArray(o) ? o[0] : o; const label = Array.isArray(o) ? o[1] : o; return '<option value="' + esc(value) + '" ' + (String(v) === String(value) ? 'selected' : '') + '>' + esc(label) + '</option>'; }).join('') + '</select>';
        break;
      }
      case 'number':
        inner = '<input class="input" type="number" step="any" name="' + f.key + '" value="' + esc(v) + '"' + req + '>'; break;
      case 'date':
        inner = '<input class="input" type="date" name="' + f.key + '" value="' + esc(v) + '"' + req + '>'; break;
      case 'color':
        inner = '<input class="input" type="color" name="' + f.key + '" value="' + esc(v || '#166534') + '" style="height:40px;padding:4px">'; break;
      case 'password':
        inner = '<input class="input" type="text" name="' + f.key + '" value="' + esc(v) + '" placeholder="' + esc(f.hint || '') + '">'; break;
      case 'image':
        inner = '<div class="img-field"><div class="img-prev" data-prev="' + f.key + '">' + (v ? '<img src="' + esc(v) + '" alt="">' : icon('image', 22)) + '</div>' +
          '<div><input type="file" data-img="' + f.key + '" accept="image/*"><input type="hidden" name="' + f.key + '" value="' + esc(v) + '"><div class="small muted">JPG/PNG, otomatis dikompres.</div></div></div>';
        break;
      case 'file':
        inner = '<div class="img-field"><div class="img-prev">' + icon('file', 22) + '</div><div><input type="file" data-file="' + f.key + '"><input class="input" style="margin-top:6px" name="' + f.key + '" value="' + esc(v) + '" placeholder="URL file"></div></div>';
        break;
      case 'photos': {
        let arr = v;
        if (typeof arr === 'string') { try { arr = JSON.parse(arr); } catch (e) { arr = []; } }
        if (!Array.isArray(arr)) arr = [];
        inner = '<input type="hidden" name="' + f.key + '" value="' + esc(JSON.stringify(arr)) + '"><div class="thumbs" data-thumbs="' + f.key + '">' + arr.map(u => '<img src="' + esc(u) + '" alt="">').join('') + '</div><input type="file" data-photos="' + f.key + '" accept="image/*" multiple>';
        break;
      }
      case 'rich':
        inner = '<div class="rich"><div class="rich-tools">' +
          [['bold', '<b>B</b>'], ['italic', '<i>I</i>'], ['underline', '<u>U</u>'], ['formatBlock:h3', 'H3'], ['insertUnorderedList', '• List'], ['insertOrderedList', '1. List'], ['createLink', 'Link'], ['removeFormat', 'Bersih']]
            .map(b => '<button type="button" class="rich-btn" data-cmd="' + b[0] + '">' + b[1] + '</button>').join('') +
          '</div><div class="rich-area" contenteditable="true" data-rich="' + f.key + '">' + (v || '') + '</div><textarea name="' + f.key + '" hidden>' + esc(v) + '</textarea></div>';
        break;
      default:
        inner = '<input class="input" name="' + f.key + '" value="' + esc(v) + '"' + req + '>';
    }
    return '<div class="field"' + wide + '><label>' + esc(f.label) + (f.required ? ' <span class="req">*</span>' : '') + '</label>' + inner + '</div>';
  }

  function bindMedia(root) {
    $$('[data-img]', root).forEach(inp => inp.onchange = async () => {
      const file = inp.files[0]; if (!file) return;
      try {
        const up = await Api.upload(file, 'cms');
        const hidden = inp.parentElement.querySelector('input[type=hidden]');
        hidden.value = up.url;
        const prev = $('[data-prev="' + inp.dataset.img + '"]', root);
        if (prev) prev.innerHTML = '<img src="' + esc(up.url) + '" alt="">';
        toast('Gambar diunggah.');
      } catch (e) { toast(e.message, 'err'); }
    });
    $$('[data-file]', root).forEach(inp => inp.onchange = async () => {
      const file = inp.files[0]; if (!file) return;
      try {
        const up = await Api.upload(file, 'dokumen-publik');
        const txt = inp.parentElement.querySelector('input[name="' + inp.dataset.file + '"]');
        if (txt) txt.value = up.url;
        toast('File diunggah.');
      } catch (e) { toast(e.message, 'err'); }
    });
    $$('[data-photos]', root).forEach(inp => inp.onchange = async () => {
      const key = inp.dataset.photos;
      const hidden = inp.parentElement.querySelector('input[type=hidden][name="' + key + '"]');
      let arr = [];
      try { arr = JSON.parse(hidden.value || '[]'); } catch (e) {}
      for (const file of Array.from(inp.files || [])) {
        try {
          const up = await Api.upload(file, 'galeri');
          arr.push(up.url);
          const thumbs = $('[data-thumbs="' + key + '"]', root);
          if (thumbs) thumbs.innerHTML += '<img src="' + esc(up.url) + '" alt="">';
        } catch (e) { toast(e.message, 'err'); }
      }
      hidden.value = JSON.stringify(arr);
      inp.value = '';
    });
    $$('.rich-btn', root).forEach(btn => btn.onclick = () => {
      const cmd = btn.dataset.cmd;
      const area = btn.closest('.rich').querySelector('.rich-area');
      area.focus();
      if (cmd.startsWith('formatBlock')) document.execCommand(cmd.split(':')[0], false, cmd.split(':')[1]);
      else if (cmd === 'createLink') { const url = prompt('Alamat tautan (https://...)'); if (url) document.execCommand('createLink', false, url); }
      else document.execCommand(cmd, false, null);
    });
  }

  function syncRich(root) {
    $$('.rich-area', root).forEach(area => {
      const ta = area.parentElement.querySelector('textarea');
      if (ta) ta.value = area.innerHTML;
    });
  }

  function pageHead(title, desc, actions) {
    return '<div class="page-head"><div><h2>' + esc(title) + '</h2><p>' + esc(desc || '') + '</p></div><div class="page-head-actions">' + (actions || '') + '</div></div>';
  }

  /* =========================================================
     LOGIN & SHELL
     ========================================================= */
  const DEMO = [
    ['Administrator Sistem', 'admin@smpksantamariakdr.sch.id', 'Admin#123', 'Administrator'],
    ['Yohanes Sucipto, S.Ag', 'kepsek@smpksantamariakdr.sch.id', 'Sanmaria#2026', 'Kepala Sekolah'],
    ['Rosariana Wulandari, S.Pd', 'ketuappdb@smpksantamariakdr.sch.id', 'Sanmaria#2026', 'Ketua PPDB'],
    ['Lucia Sunarsih, S.Pd', 'panitia@smpksantamariakdr.sch.id', 'Sanmaria#2026', 'Panitia/Verifikator'],
    ['Veronica Dian Prima A., S.E', 'bendahara@smpksantamariakdr.sch.id', 'Sanmaria#2026', 'Bendahara'],
    ['C. Suwarno', 'operator@smpksantamariakdr.sch.id', 'Sanmaria#2026', 'Operator Sekolah (TU)'],
    ['Maria Winarsih, S.Pd', 'humas@smpksantamariakdr.sch.id', 'Sanmaria#2026', 'Humas & Konten'],
    ['Yulis Tri Budiarti, S.E', 'pustakawan@smpksantamariakdr.sch.id', 'Sanmaria#2026', 'Pustakawan']
  ];

  async function boot() {
    await Api.init();
    try { STATE.settings = (await Api.list('pengaturan'))[0] || {}; } catch (e) { STATE.settings = {}; }
    window.__siteSettings = STATE.settings;
    STATE.me = Api.me();
    if (STATE.me && (STATE.me.role === 'Calon Peserta Didik' || !ROLE_STAFF.includes(STATE.me.role))) STATE.me = null;
    if (!STATE.me) renderLogin();
    else { await loadCounts(); mountShell(); }
  }

  function renderLogin() {
    document.body.innerHTML = '<div class="auth-wrap"><div class="auth-brand"><div>' + logo('auth-logo') +
      '<h1>Panel Administrasi Sekolah</h1><p>Satu panel untuk PPDB, keuangan, akademik, konten, perpustakaan, dan layanan sekolah ' + esc(STATE.settings.nama || 'SMP Katolik Santa Maria Kediri') + '.</p>' +
      '<div class="auth-features"><div>' + icon('check', 18) + ' Dasbor dan 14 laporan siap cetak</div><div>' + icon('check', 18) + ' Seleksi PPDB otomatis dengan pratinjau</div><div>' + icon('check', 18) + ' Pembayaran tanpa payment gateway</div><div>' + icon('check', 18) + ' Kontrol akses 8 peran staf</div></div></div>' +
      '<p class="small" style="position:relative;z-index:1">© ' + new Date().getFullYear() + ' ' + esc(STATE.settings.nama || 'SMPK Santa Maria Kediri') + ' · <a href="index.html" style="color:var(--gold)">Kembali ke situs</a></p></div>' +
      '<div class="auth-panel"><div class="auth-box"><button class="icon-btn theme-toggle" style="float:right" aria-label="Ganti tema">' + icon('sun') + '</button>' +
      '<span class="eyebrow">Akses Staf</span><h2>Masuk panel admin.</h2><p class="lead">Gunakan akun sekolah yang diberikan administrator.</p>' +
      '<form id="staff-login"><div class="field"><label>Email</label><input class="input" type="email" name="email" required placeholder="nama@smpksantamariakdr.sch.id" autocomplete="username"></div>' +
      '<div class="field"><label>Kata sandi</label><input class="input" type="password" name="password" required placeholder="Kata sandi" autocomplete="current-password"></div>' +
      '<button class="btn btn-primary btn-block btn-lg" type="submit">Masuk ' + icon('arrow', 18) + '</button></form><div id="login-msg" style="margin-top:14px"></div>' +
      '<p class="small muted" style="margin-top:14px">Portal pendaftar? <a href="portal.html" style="color:var(--green);font-weight:700">Masuk di sini</a></p>' +
      '<details class="demo-accounts"><summary>Akun demo per peran</summary><div class="demo-list">' +
      DEMO.map(d => '<button class="chip-btn" data-email="' + d[1] + '" data-pw="' + d[2] + '" title="' + d[1] + '">' + d[3] + '</button>').join('') +
      '</div><p class="small muted" style="margin:10px 0 0">Klik peran untuk mengisi email & kata sandi demo.</p></details></div></div></div>';
    window.UI.bindTheme();
    const tb = $('.theme-toggle');
    if (tb) tb.innerHTML = document.documentElement.dataset.theme === 'dark' ? icon('moon') : icon('sun');
    $$('[data-email]').forEach(b => b.onclick = () => {
      $('input[name=email]').value = b.dataset.email;
      $('input[name=password]').value = b.dataset.pw;
    });
    $('#staff-login').onsubmit = async (e) => {
      e.preventDefault();
      const btn = $('button[type=submit]', e.target);
      const fd = new FormData(e.target);
      btn.disabled = true; btn.textContent = 'Memproses...';
      try {
        STATE.me = await Api.loginStaff(String(fd.get('email')).trim(), fd.get('password'));
        await loadCounts();
        mountShell();
      } catch (err) {
        $('#login-msg').innerHTML = '<div class="alert alert-danger">' + icon('info', 18) + '<div>' + esc(err.message) + '</div></div>';
        btn.disabled = false; btn.innerHTML = 'Masuk ' + icon('arrow', 18);
      }
    };
  }

  function menuItem(key, label, ic) {
    const active = STATE.page === key ? ' active' : '';
    const badge = STATE.counts[key] ? '<span class="count" data-badge="' + key + '">' + STATE.counts[key] + '</span>' : '<span class="count hide" data-badge="' + key + '">0</span>';
    return '<a class="sb-link' + active + '" href="#' + key + '" data-nav="' + key + '">' + icon(ic, 17) + ' ' + label + badge + '</a>';
  }

  function mountShell() {
    const nav = MENU.map(g => {
      const items = g[1].filter(i => can(i[0]));
      if (!items.length) return '';
      return '<div class="sb-group">' + g[0] + '</div>' + items.map(i => menuItem(i[0], i[1], i[2])).join('');
    }).join('');
    const unread = 0;
    document.body.innerHTML =
      '<aside class="sidebar" id="sidebar"><div class="sb-brand">' + logo() + '<div><b>SMPK Santa Maria</b><span>Panel Admin</span></div></div>' +
        '<div class="sb-user">' + avatar(STATE.me.nama, 34) + '<div><b>' + esc(STATE.me.nama) + '</b><span>' + esc(STATE.me.role) + '</span></div></div>' +
        '<nav class="sb-nav">' + nav + '</nav>' +
        '<div class="sb-foot"><a href="index.html">' + icon('eye', 14) + ' Situs</a><button data-logout>' + icon('logout', 14) + ' Keluar</button></div></aside><div class="sidebar-veil" id="veil"></div>' +
      '<div class="admin-main"><header class="admin-top"><div class="admin-top-left"><button class="icon-btn mobile-bar" id="menu-toggle">' + icon('menu') + '</button><div><div class="crumb" id="admin-crumb">Panel</div><h1 id="admin-title">Dasbor</h1></div></div>' +
        '<div class="admin-top-right"><div class="admin-search">' + icon('search', 16) + '<input class="input" id="global-search" placeholder="Cari pendaftar, siswa, berita..."></div>' +
        '<a class="icon-btn" href="index.html" title="Lihat situs">' + icon('eye') + '</a><button class="icon-btn theme-toggle" aria-label="Ganti tema">' + (document.documentElement.dataset.theme === 'dark' ? icon('moon') : icon('sun')) + '</button>' +
        '<button class="icon-btn notif-btn" data-go="pengumuman">' + icon('bell') + (unread ? '<span class="badge-dot">' + unread + '</span>' : '') + '</button></div></header>' +
        '<main class="admin-content" id="admin-content"><div id="page-body"></div></main></div>';

    $('[data-logout]').onclick = () => { Api.logout(); STATE.me = null; location.href = 'admin.html'; };
    $('#menu-toggle').onclick = () => { $('#sidebar').classList.add('open'); $('#veil').classList.add('show'); };
    $('#veil').onclick = closeSidebar;
    $$('[data-go]').forEach(b => b.onclick = () => ADMIN.go(b.dataset.go));
    $('#global-search').onkeydown = (e) => { if (e.key === 'Enter') globalSearch(e.target.value); };
    window.UI.bindTheme();
    const tb = $('.theme-toggle');
    if (tb) tb.innerHTML = document.documentElement.dataset.theme === 'dark' ? icon('moon') : icon('sun');

    let page = (location.hash || '').replace('#', '');
    if (!page || !can(page)) page = 'dashboard';
    STATE.page = page;
    location.hash = page;
    renderPage();
    closeSidebar();
    window.addEventListener('hashchange', () => {
      const p = (location.hash || '').replace('#', '');
      if (!p || p === STATE.page) return;
      if (!can(p)) { ADMIN.go('dashboard'); return; }
      STATE.page = p;
      updateShellTitle();
      renderPage();
      closeSidebar();
    });
  }

  function closeSidebar() {
    const sb = $('#sidebar'); if (sb) sb.classList.remove('open');
    const v = $('#veil'); if (v) v.classList.remove('show');
  }

  function updateShellTitle() {
    let title = 'Dasbor';
    MENU.forEach(g => g[1].forEach(i => { if (i[0] === STATE.page) title = i[1]; }));
    const t = $('#admin-title'); if (t) t.textContent = title;
    const crumb = $('#admin-crumb');
    if (crumb) {
      let group = 'Panel';
      MENU.forEach(g => { if (g[1].some(i => i[0] === STATE.page)) group = g[0]; });
      crumb.textContent = group;
    }
    $$('[data-nav]').forEach(a => a.classList.toggle('active', a.dataset.nav === STATE.page));
    document.title = title + ' — Panel Admin SMPK Santa Maria';
  }

  async function loadCounts() {
    try {
      const [pd, pay, comp] = await Promise.all([Api.list('pendaftar'), Api.list('pembayaran'), Api.list('pengaduan')]);
      STATE.counts = {
        verifikasi: pd.filter(p => p.status === 'submitted').length,
        pembayaran: pay.filter(p => p.status === 'Menunggu Verifikasi').length,
        pengaduan: comp.filter(c => c.status === 'Baru').length,
        pendaftar: pd.length
      };
    } catch (e) { STATE.counts = {}; }
    updateBadges();
  }

  function updateBadges() {
    $$('[data-badge]').forEach(el => {
      const n = STATE.counts[el.dataset.badge] || 0;
      el.textContent = n;
      el.classList.toggle('hide', !n);
    });
  }

  function setCount(key, value) {
    STATE.counts[key] = value;
    updateBadges();
  }

  async function globalSearch(q) {
    q = String(q || '').trim(); if (!q) return;
    const [pd, sw, br] = await Promise.all([Api.list('pendaftar'), Api.list('siswa'), Api.list('berita')]);
    const hitP = pd.filter(x => (x.nama + x.noPendaftaran + x.email).toLowerCase().includes(q.toLowerCase())).slice(0, 5);
    const hitS = sw.filter(x => (x.nama + x.nis).toLowerCase().includes(q.toLowerCase())).slice(0, 5);
    const hitB = br.filter(x => (x.judul + x.kategori).toLowerCase().includes(q.toLowerCase())).slice(0, 5);
    const m = modal({
      title: 'Hasil pencarian “' + esc(q) + '”',
      body: '<h4 style="font-size:12px;margin:0 0 8px">Pendaftar</h4>' + (hitP.length ? hitP.map(x => '<div class="search-hit"><b>' + esc(x.nama) + '</b><span>' + esc(x.noPendaftaran) + '</span></div>').join('') : '<p class="small muted">Tidak ada.</p>') +
        '<h4 style="font-size:12px;margin:16px 0 8px">Siswa</h4>' + (hitS.length ? hitS.map(x => '<div class="search-hit"><b>' + esc(x.nama) + '</b><span>' + esc(x.nis) + ' · ' + esc(x.kelas) + '</span></div>').join('') : '<p class="small muted">Tidak ada.</p>') +
        '<h4 style="font-size:12px;margin:16px 0 8px">Berita</h4>' + (hitB.length ? hitB.map(x => '<div class="search-hit"><b>' + esc(x.judul) + '</b><span>' + esc(x.kategori) + '</span></div>').join('') : '<p class="small muted">Tidak ada.</p>'),
      footer: '<button class="btn btn-ghost" onclick="this.closest(\'.modal-back\').remove()">Tutup</button>'
    });
    if (hitP.length) { STATE.page = 'pendaftar'; m.close(); ADMIN.go('pendaftar'); }
  }

  async function renderPage() {
    updateShellTitle();
    const host = $('#page-body');
    if (!host) return;
    const seq = ++STATE.seq;
    host.innerHTML = '<div class="empty">' + icon('clock', 28) + '<p>Memuat data...</p></div>';
    const fn = PAGES[STATE.page] || (RESOURCES[STATE.page] ? resourcePage(RESOURCES[STATE.page]) : null);
    if (!fn) { host.innerHTML = emptyState('Halaman tidak ditemukan.', 'info'); return; }
    try { await fn(host); } catch (e) { console.error(e); if (seq === STATE.seq) host.innerHTML = '<div class="alert alert-danger">' + icon('info', 18) + '<div>Gagal memuat: ' + esc(e.message) + '</div></div>'; }
  }

  /* =========================================================
     GENERIC RESOURCE PAGE
     ========================================================= */
  function resourcePage(def) {
    return async function (host) {
      const rows = await Api.list(def.table);
      const st = STATE['pg_' + def.table] || { q: '', page: 1, per: 10 };
      STATE['pg_' + def.table] = st;
      const cols = def.columns;
      const searchKeys = cols.map(c => c.key).concat(def.fields ? def.fields.map(f => f.key) : []);
      const filtered = rows.filter(r => !st.q || searchKeys.some(k => String(r[k] == null ? '' : r[k]).toLowerCase().includes(st.q)));
      const total = filtered.length;
      const pages = Math.ceil(total / st.per) || 1;
      if (st.page > pages) st.page = pages;
      const view = filtered.slice((st.page - 1) * st.per, st.page * st.per);
      const privateBanner = def.private ? '<div class="alert alert-warn" style="margin-bottom:14px">' + icon('lock', 18) + '<div><b>Arsip privat.</b> Hanya staf berwenang yang dapat melihat dan mengunduh arsip ini. Setiap akses tercatat pada log aktivitas.</div></div>' : '';
      host.innerHTML = pageHead(def.title, def.desc, '<button class="btn btn-primary btn-sm" id="add-row">' + icon('plus', 16) + ' Tambah</button>') + privateBanner +
        '<div class="toolbar"><div class="search-box">' + icon('search', 16) + '<input class="input" id="res-q" placeholder="Cari data..." value="' + esc(st.q) + '"></div>' +
        '<span class="small muted">' + num(total) + ' data</span></div>' +
        '<div class="table-wrap"><table class="data"><thead><tr>' + cols.map(c => '<th>' + esc(c.label || c.key) + '</th>').join('') + '<th style="text-align:right">Aksi</th></tr></thead><tbody>' +
        (view.length ? view.map(r => '<tr>' + cols.map(c => '<td' + (c.primary ? ' class="primary-cell"' : '') + '>' + (c.render ? c.render(r) : renderCell(r, c)) + '</td>').join('') +
          '<td><div class="actions">' + (def.rowActions ? def.rowActions(r) : '') + '<button class="btn btn-xs btn-ghost" data-edit="' + r.id + '" title="Ubah">' + icon('edit', 14) + '</button>' +
          ((!def.private || allow('archiveDelete')) ? '<button class="btn btn-xs btn-ghost" data-del="' + r.id + '" title="Hapus">' + icon('trash', 14) + '</button>' : '') + '</div></td></tr>').join('') :
          '<tr><td colspan="' + (cols.length + 1) + '">' + emptyState('Belum ada data.', 'info') + '</td></tr>') +
        '</tbody></table></div><div id="res-pager"></div>';

      if (total > st.per) pageSize($('#res-pager'), st.page, total, (p) => { st.page = p; resourcePage(def)(host); });
      else $('#res-pager').innerHTML = '';

      let timer;
      $('#res-q').oninput = (e) => {
        clearTimeout(timer);
        timer = setTimeout(() => { st.q = e.target.value.toLowerCase(); st.page = 1; resourcePage(def)(host); const inp = $('#res-q'); if (inp) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); } }, 260);
      };
      $('#add-row').onclick = () => openForm(def, null, host);

      $$('[data-edit]', host).forEach(b => b.onclick = () => openForm(def, rows.find(r => r.id === b.dataset.edit), host));
      $$('[data-del]', host).forEach(b => b.onclick = async () => {
        const row = rows.find(r => r.id === b.dataset.del);
        const ok = await confirmDialog('Hapus data?', 'Data “' + esc(row[cols[0].key] || '') + '” akan dihapus permanen. Tindakan ini tidak dapat dibatalkan.', 'Ya, hapus', true);
        if (!ok) return;
        await Api.remove(def.table, row.id);
        await Api.log('Hapus Data', def.title + ': ' + (row[cols[0].key] || row.id));
        toast('Data dihapus.');
        loadCounts(); resourcePage(def)(host);
      });
      bindRowExtras(def, host, rows);
    };
  }

  function renderCell(r, c) {
    const v = r[c.key];
    if (['status', 'aktif', 'tampil'].includes(c.key) && (window.UI.STATUS_COLORS[v] || window.MASTER.STATUS_LABEL[v])) return statusBadge(v);
    if (c.key === 'tanggal' || c.key === 'mulai' || c.key === 'selesai') return dateShort(v);
    return esc(v == null || v === '' ? '-' : v);
  }

  function bindRowExtras(def, host, rows) {
    $$('[data-card]', host).forEach(b => b.onclick = () => {
      const s = rows.find(r => r.id === b.dataset.card); if (s) printStudentCard(s);
    });
    $$('[data-extend]', host).forEach(b => b.onclick = async () => {
      const r = rows.find(x => x.id === b.dataset.extend);
      const next = new Date(r.jatuhTempo || Date.now()); next.setDate(next.getDate() + 7);
      await Api.update('peminjaman', r.id, { jatuhTempo: next.toISOString().slice(0, 10), status: 'Dipinjam', perpanjangan: Number(r.perpanjangan || 0) + 1 });
      await Api.log('Perpanjang Pinjam', r.judul + ' · ' + r.anggota);
      toast('Peminjaman diperpanjang 7 hari.');
      def && resourcePage(def)(host);
    });
    $$('[data-return]', host).forEach(b => b.onclick = async () => {
      const r = rows.find(x => x.id === b.dataset.return);
      const today = new Date(); const due = new Date(r.jatuhTempo || today);
      const days = Math.max(0, Math.ceil((today - due) / 864e5));
      const denda = days * 1000;
      await Api.update('peminjaman', r.id, { status: 'Dikembalikan', tanggalKembali: today.toISOString().slice(0, 10), denda });
      const book = (await Api.list('buku')).find(x => x.judul === r.judul || x.id === r.bukuId);
      if (book) await Api.update('buku', book.id, { tersedia: Math.min(Number(book.stok || 0), Number(book.tersedia || 0) + 1) });
      await Api.log('Pengembalian Buku', r.judul + ' · denda ' + denda);
      toast(denda ? 'Buku dikembalikan. Denda ' + rupiah(denda) + '.' : 'Buku dikembalikan tepat waktu.');
      def && resourcePage(def)(host);
    });
  }

  function openForm(def, row, host) {
    const data = row || Object.assign({}, def.defaults || {});
    const m = modal({
      title: (row ? 'Ubah ' : 'Tambah ') + def.title,
      size: 'wide',
      body: '<form id="res-form"><div class="form-grid-2">' + def.fields.map(f => fieldHtml(f, data[f.key])).join('') + '</div></form>',
      footer: '<button class="btn btn-ghost" data-x>Batal</button><button class="btn btn-primary" data-save>Simpan</button>'
    });
    bindMedia(m.el);
    $('[data-x]', m.el).onclick = m.close;
    $('[data-save]', m.el).onclick = async () => {
      const form = $('#res-form', m.el);
      if (!form.reportValidity()) return;
      syncRich(m.el);
      const fd = new FormData(form);
      const payload = {};
      def.fields.forEach(f => {
        let v = fd.get(f.key);
        if (f.type === 'number') v = Number(v || 0);
        if (f.type === 'photos') { try { v = JSON.parse(v || '[]'); } catch (e) { v = []; } }
        payload[f.key] = v == null ? '' : v;
      });
      if (def.fields.some(f => f.key === 'slug') && !payload.slug) payload.slug = (payload.judul || payload.nama || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
      try {
        let saved;
        if (row) saved = await Api.update(def.table, row.id, payload);
        else saved = await Api.insert(def.table, payload);
        if (def.onAfterSave) await def.onAfterSave(saved, !row);
        await Api.log(row ? 'Ubah Data' : 'Tambah Data', def.title + ': ' + (payload.judul || payload.nama || saved.id));
        m.close(); toast('Data tersimpan.');
        resourcePage(def)(host);
      } catch (e) { toast(e.message, 'err'); }
    };
  }

  function printStudentCard(s) {
    const html = '<div style="display:flex;justify-content:center;padding-top:10px"><div class="kartu"><div class="foto">' + (s.foto ? '<img src="' + esc(s.foto) + '" style="width:100%;height:100%;object-fit:cover">' : 'Foto<br>3×4') + '</div>' +
      '<div style="flex:1"><h4>SMP KATOLIK SANTA MARIA</h4><div class="mini">KARTU PELAJAR</div>' +
      '<div class="row"><b>' + esc(s.nama) + '</b></div><div class="row">NIS ' + esc(s.nis) + ' · ' + esc(s.kelas || '-') + '</div>' +
      '<div class="row">' + esc(s.tahunMasuk || '-') + ' · ' + esc(s.status || 'Aktif') + '</div>' +
      window.UI.barcode(s.nis) + '<div class="mini">Kartu ini milik siswa SMPK Santa Maria Kediri</div></div></div></div>';
    printDoc({ title: 'Kartu Pelajar ' + s.nama, html, settings: settings(), kop: false, ttd: false, footer: false });
    Api.insert('arsip', { judul: 'Kartu Pelajar ' + s.nama + ' (' + s.nis + ')', kategori: 'Surat', pemilik: s.nama, akses: 'Internal', tanggal: new Date().toISOString().slice(0, 10), file: '', ukuran: '-' });
  }

  /* =========================================================
     DASBOR
     ========================================================= */
  PAGES.dashboard = async function (host) {
    const [pd, pay, sw, buku, pinjam, berita, comp, logs] = await Promise.all([
      Api.list('pendaftar'), Api.list('pembayaran'), Api.list('siswa'), Api.list('buku'),
      Api.list('peminjaman'), Api.list('berita'), Api.list('pengaduan'), Api.list('logAktivitas')
    ]);
    const role = STATE.me.role;
    const accepted = pd.filter(p => ['accepted', 'reregistered'].includes(p.status)).length;
    const waitingVerify = pd.filter(p => p.status === 'submitted').length;
    const income = pay.filter(p => p.status === 'Terverifikasi').reduce((a, p) => a + Number(p.nominal || 0), 0);
    const activeStudents = sw.filter(s => s.status === 'Aktif').length;
    const overdue = pinjam.filter(p => p.status === 'Terlambat').length;
    const fines = pinjam.reduce((a, p) => a + Number(p.denda || 0), 0);
    const newComplaints = comp.filter(c => c.status === 'Baru').length;

    let kpis = [
      ['Pendaftar PPDB', num(pd.length), 'Total akun pendaftar', 'users', ''],
      ['Diterima', num(accepted), 'Termasuk daftar ulang', 'award', 'gold'],
      ['Menunggu Verifikasi', num(waitingVerify), 'Berkas perlu diperiksa', 'shield', ''],
      ['Pemasukan Terverifikasi', rupiah(income), 'Pembayaran PPDB', 'wallet', 'blue']
    ];
    if (role === 'Pustakawan') kpis = [
      ['Koleksi Buku', num(buku.reduce((a, b) => a + Number(b.stok || 0), 0)), buku.length + ' judul', 'book', ''],
      ['Sedang Dipinjam', num(pinjam.filter(p => p.status === 'Dipinjam').length), 'Peminjaman aktif', 'basket', 'blue'],
      ['Terlambat', num(overdue), 'Perlu ditagih', 'clock', 'red'],
      ['Denda', rupiah(fines), 'Akumulasi denda', 'wallet', 'gold']
    ];
    if (role === 'Humas & Konten') kpis = [
      ['Berita Terbit', num(berita.filter(b => b.status === 'Terbit').length), berita.length + ' total konten', 'news', ''],
      ['Pengaduan Baru', num(newComplaints), 'Perlu ditindaklanjuti', 'info', 'red'],
      ['Pendaftar PPDB', num(pd.length), 'PPDB ' + (PP().tahun || ''), 'users', 'blue'],
      ['Penerimaan', rupiah(income), 'Pembayaran terverifikasi', 'wallet', 'gold']
    ];
    if (role === 'Bendahara') kpis = [
      ['Tagihan Belum Lunas', num((await Api.list('tagihan')).filter(t => t.status !== 'Lunas').length), 'Pendaftaran & daftar ulang', 'file', 'red'],
      ['Menunggu Verifikasi', num(pay.filter(p => p.status === 'Menunggu Verifikasi').length), 'Bukti transfer', 'clock', 'gold'],
      ['Pemasukan', rupiah(income), 'Terverifikasi', 'wallet', ''],
      ['Siswa Daftar Ulang', num(sw.filter(s => s.asalPendaftar).length), 'Siswa baru tercatat', 'graduation', 'blue']
    ];

    const byProgram = window.MASTER.PROGRAMS.map(p => ({ label: p, n: pd.filter(x => x.program === p).length }));
    const maxP = Math.max(1, ...byProgram.map(x => x.n));
    const stCounts = ['submitted', 'verified', 'accepted', 'waiting', 'not_accepted', 'reregistered', 'rejected'].map(s => ({ s, n: pd.filter(p => p.status === s).length }));
    const totalSt = pd.length || 1;
    const colors = { submitted: '#B45309', verified: '#1D4ED8', accepted: '#166534', waiting: '#6D28D9', not_accepted: '#9F1239', reregistered: '#0F766E', rejected: '#B91C1C' };
    let acc = 0;
    const conic = stCounts.map(x => { const from = acc / totalSt * 360; acc += x.n; const to = acc / totalSt * 360; return colors[x.s] + ' ' + from + 'deg ' + to + 'deg'; }).join(', ');
    const recent = pd.slice().sort((a, b) => new Date(b.tanggalDaftar || 0) - new Date(a.tanggalDaftar || 0)).slice(0, 5);

    host.innerHTML = pageHead('Dasbor ' + (settings().nama || 'Sekolah'), 'Ringkasan operasional PPDB, akademik, keuangan, dan layanan — ' + dateID(new Date()), '<a class="btn btn-soft btn-sm" href="index.html">' + icon('eye', 15) + ' Lihat Situs</a>') +
      '<div class="kpis">' + kpis.map(k => '<div class="kpi ' + k[4] + '"><div class="kpi-label">' + k[0] + '<span class="kpi-ic">' + icon(k[3], 17) + '</span></div><div class="kpi-value">' + k[1] + '</div><div class="kpi-sub">' + k[2] + '</div></div>').join('') + '</div>' +
      '<div class="dash-grid"><div style="display:flex;flex-direction:column;gap:18px">' +
        '<div class="panel"><div class="panel-head"><div><h3>Pendaftar per Program</h3><p>Sebaran pilihan program PPDB</p></div><span class="badge badge-green">' + num(pd.length) + ' pendaftar</span></div><div class="panel-body"><div class="bars">' +
          byProgram.map((x, i) => '<div class="bar-row"><span>' + esc(x.label) + '</span><div class="bar-track"><div class="bar-fill ' + (i === 1 ? 'blue' : i === 2 ? 'gold' : '') + '" style="width:' + Math.round(x.n / maxP * 100) + '%"></div></div><b>' + x.n + '</b></div>').join('') +
        '</div></div></div>' +
        '<div class="panel"><div class="panel-head"><div><h3>Pendaftar Terbaru</h3><p>5 pendaftaran terakhir</p></div><a href="#pendaftar" class="btn btn-xs btn-ghost">Semua</a></div><div class="table-wrap" style="border:0"><table class="data"><thead><tr><th>Pendaftar</th><th>Program</th><th>Status</th><th>Tanggal</th></tr></thead><tbody>' +
          recent.map(p => '<tr><td class="primary-cell">' + esc(p.nama) + '<span class="sub">' + esc(p.noPendaftaran) + '</span></td><td>' + esc(p.program || '-') + '</td><td>' + statusBadge(p.status) + '</td><td class="nowrap">' + dateShort(p.tanggalDaftar) + '</td></tr>').join('') +
        '</tbody></table></div></div>' +
      '</div><div class="dash-side">' +
        '<div class="panel"><div class="panel-head"><div><h3>Status Pendaftaran</h3><p>Distribusi seluruh pendaftar</p></div></div><div class="panel-body"><div class="donut-wrap"><div class="donut" style="background:conic-gradient(' + conic + ')"><div class="donut-center"><b>' + pd.length + '</b><span>PENDAFTAR</span></div></div><div class="legend">' +
          stCounts.map(x => '<div><i style="background:' + colors[x.s] + '"></i><span>' + (window.MASTER.STATUS_LABEL[x.s] || x.s) + '</span><b>' + x.n + '</b></div>').join('') +
        '</div></div></div></div>' +
        '<div class="panel"><div class="panel-head"><div><h3>Aktivitas Terbaru</h3><p>Log sistem</p></div><a href="#log" class="btn btn-xs btn-ghost">Log</a></div><div class="panel-body feed">' +
          logs.slice(0, 5).map(l => '<div class="feed-item">' + avatar(l.user, 30) + '<div><b>' + esc(l.aksi) + '</b><span>' + esc(l.detail).slice(0, 90) + ' · ' + dateTime(l.waktu) + '</span></div></div>').join('') +
        '</div></div></div>' +
        '<div class="panel" style="grid-column:1/-1"><div class="panel-head"><div><h3>Akses Cepat</h3><p>Sesuai peran ' + esc(role) + '</p></div></div><div class="panel-body"><div class="quick-actions">' +
          [['pendaftar', 'users', 'Data pendaftar'], ['verifikasi', 'shield', 'Verifikasi berkas'], ['pembayaran', 'wallet', 'Pembayaran'], ['laporan', 'chart', '14 laporan'], ['pengumuman', 'bell', 'Pengumuman'], ['pengaturan', 'compass', 'Pengaturan']]
            .filter(x => can(x[0])).map(x => '<a class="quick-action" href="#' + x[0] + '">' + icon(x[1], 18) + ' ' + x[2] + '</a>').join('') +
        '</div></div></div></div>';
    initRevealSafe(host);
  };

  function initRevealSafe() {}

  /* =========================================================
     PENGADUAN
     ========================================================= */
  PAGES.pengaduan = async function (host) {
    const rows = (await Api.list('pengaduan')).sort((a, b) => new Date(b.tanggal) - new Date(a.tanggal));
    host.innerHTML = pageHead('Pengaduan & Tiket', 'Tindak lanjuti laporan masyarakat dan pantau status penanganan.') +
      '<div class="tabs" id="comp-tabs">' + ['Semua', 'Baru', 'Diproses', 'Selesai'].map((s, i) => '<button class="tab ' + (i === 0 ? 'active' : '') + '" data-st="' + s + '">' + s + '</button>').join('') + '</div>' +
      '<div class="table-wrap"><table class="data"><thead><tr><th>Tiket</th><th>Pengadu</th><th>Kategori</th><th>Isi</th><th>Tanggal</th><th>Status</th><th style="text-align:right">Aksi</th></tr></thead><tbody id="comp-body"></tbody></table></div>';
    let filter = 'Semua';
    function paint() {
      const list = rows.filter(r => filter === 'Semua' || r.status === filter);
      $('#comp-body').innerHTML = list.length ? list.map(r => '<tr><td class="primary-cell">' + esc(r.tiket) + '</td><td>' + esc(r.nama) + '<span class="sub">' + esc(r.kontak) + '</span></td><td>' + esc(r.kategori) + '</td><td style="max-width:280px">' + esc(r.isi).slice(0, 90) + (r.isi.length > 90 ? '…' : '') + '</td><td class="nowrap">' + dateShort(r.tanggal) + '</td><td>' + statusBadge(r.status) + '</td><td><div class="actions"><button class="btn btn-xs btn-ghost" data-open="' + r.id + '">' + icon('eye', 14) + ' Buka</button></div></td></tr>').join('') : '<tr><td colspan="7">' + emptyState('Tidak ada pengaduan.', 'info') + '</td></tr>';
      $$('[data-open]').forEach(b => b.onclick = () => openComplaint(rows.find(r => r.id === b.dataset.open), host));
    }
    $$('#comp-tabs .tab').forEach(t => t.onclick = () => { $$('#comp-tabs .tab').forEach(x => x.classList.remove('active')); t.classList.add('active'); filter = t.dataset.st; paint(); });
    paint();
  };

  function openComplaint(row, host) {
    if (!row) return;
    const m = modal({
      title: 'Tiket ' + esc(row.tiket), size: 'wide',
      body: '<div class="split-2"><div><span class="eyebrow">Pengaduan</span><h3 style="font-family:var(--font-display);font-size:22px;margin:6px 0">' + esc(row.nama) + '</h3><p class="small muted">' + esc(row.kontak) + ' · ' + esc(row.kategori) + ' · ' + dateTime(row.tanggal) + '</p>' +
        '<div class="card" style="margin-top:12px;background:var(--surface-2)"><p style="margin:0;font-size:13px">' + esc(row.isi) + '</p></div>' +
        '<div style="margin-top:16px"><h4 style="font-size:12px;margin-bottom:8px">Riwayat</h4>' + (row.balasan || []).map(b => '<div class="riwayat-item"><b>' + esc(b.oleh) + '</b><span>' + dateTime(b.waktu) + '</span><p class="small muted" style="margin:6px 0 0">' + esc(b.isi) + '</p></div>').join('') + (!(row.balasan || []).length ? '<p class="small muted">Belum ada balasan.</p>' : '') + '</div></div>' +
        '<div class="form-card"><h3>Balas & perbarui status</h3><div class="field"><label>Balasan</label><textarea class="textarea" id="reply-text" placeholder="Tulis balasan untuk pengadu..."></textarea></div>' +
        '<div class="field"><label>Status</label><select class="select" id="reply-status"><option ' + (row.status === 'Baru' ? 'selected' : '') + '>Baru</option><option ' + (row.status === 'Diproses' ? 'selected' : '') + '>Diproses</option><option ' + (row.status === 'Selesai' ? 'selected' : '') + '>Selesai</option></select></div>' +
        '<button class="btn btn-primary btn-block" id="reply-send">Kirim Balasan</button></div></div>',
      footer: '<button class="btn btn-ghost" data-x>Tutup</button>'
    });
    $('[data-x]', m.el).onclick = m.close;
    $('#reply-send', m.el).onclick = async () => {
      const txt = $('#reply-text', m.el).value.trim();
      const status = $('#reply-status', m.el).value;
      if (!txt && status === row.status) return toast('Tulis balasan atau ubah status.', 'err');
      const balasan = (row.balasan || []).slice();
      if (txt) balasan.push({ oleh: STATE.me.nama + ' (' + STATE.me.role + ')', waktu: new Date().toISOString(), isi: txt });
      try {
        await Api.update('pengaduan', row.id, { status, balasan });
        await Api.log('Balas Pengaduan', row.tiket + ' · ' + status);
        m.close(); toast('Pengaduan diperbarui.');
        loadCounts();
        PAGES.pengaduan(host);
      } catch (e) { toast(e.message, 'err'); }
    };
    Api.log('Buka Pengaduan', row.tiket);
  }

  /* =========================================================
     PENGGUNA
     ========================================================= */
  PAGES.pengguna = async function (host) {
    const rows = await Api.list('users');
    host.innerHTML = pageHead('Pengguna & Hak Akses', 'Kelola akun staf, peran, status aktif, dan kata sandi.', '<button class="btn btn-primary btn-sm" id="add-user">' + icon('plus', 16) + ' Tambah Pengguna</button>') +
      '<div class="alert alert-info" style="margin-bottom:14px">' + icon('shield', 18) + '<div>Akun yang dinonaktifkan tidak dapat masuk. Percobaan login dibatasi 5 kali sebelum terkunci 5 menit.</div></div>' +
      '<div class="table-wrap"><table class="data"><thead><tr><th>Nama</th><th>Email</th><th>Peran</th><th>Status</th><th style="text-align:right">Aksi</th></tr></thead><tbody>' +
      rows.map(u => '<tr><td class="primary-cell"><div style="display:flex;gap:8px;align-items:center">' + avatar(u.nama, 28) + '<b>' + esc(u.nama) + '</b></div></td><td>' + esc(u.email) + '</td><td><span class="badge badge-blue">' + esc(u.role) + '</span></td><td>' + (u.aktif === 'Ya' ? '<span class="badge badge-green">Aktif</span>' : '<span class="badge badge-red">Nonaktif</span>') + '</td><td><div class="actions"><button class="btn btn-xs btn-ghost" data-edit-user="' + u.id + '">' + icon('edit', 14) + ' Ubah</button><button class="btn btn-xs btn-ghost" data-toggle-user="' + u.id + '">' + (u.aktif === 'Ya' ? 'Nonaktifkan' : 'Aktifkan') + '</button></div></td></tr>').join('') +
      '</tbody></table></div>';
    $('#add-user').onclick = () => userForm(null, rows, host);
    $$('[data-edit-user]').forEach(b => b.onclick = () => userForm(rows.find(r => r.id === b.dataset.editUser), rows, host));
    $$('[data-toggle-user]').forEach(b => b.onclick = async () => {
      const u = rows.find(r => r.id === b.dataset.toggleUser);
      if (u.id === STATE.me.id && u.aktif === 'Ya') return toast('Anda tidak dapat menonaktifkan akun sendiri.', 'err');
      const ok = await confirmDialog(u.aktif === 'Ya' ? 'Nonaktifkan akun?' : 'Aktifkan akun?', esc(u.nama) + ' akan ' + (u.aktif === 'Ya' ? 'kehilangan akses ke panel.' : 'kembali dapat masuk.'), 'Ya, lanjutkan', u.aktif === 'Ya');
      if (!ok) return;
      await Api.update('users', u.id, { aktif: u.aktif === 'Ya' ? 'Tidak' : 'Ya' });
      await Api.log('Ubah Status Akun', u.email + ' → ' + (u.aktif === 'Ya' ? 'Nonaktif' : 'Aktif'));
      toast('Status akun diperbarui.');
      PAGES.pengguna(host);
    });
  };

  function userForm(row, rows, host) {
    const m = modal({
      title: row ? 'Ubah Pengguna' : 'Tambah Pengguna',
      body: '<form id="user-form"><div class="field"><label>Nama lengkap</label><input class="input" name="nama" required value="' + esc(row ? row.nama : '') + '"></div>' +
        '<div class="field"><label>Email</label><input class="input" type="email" name="email" required value="' + esc(row ? row.email : '') + '"></div>' +
        '<div class="form-grid-2"><div class="field"><label>Peran</label><select class="select" name="role">' + ROLE_STAFF.map(r => '<option ' + (row && row.role === r ? 'selected' : '') + '>' + r + '</option>').join('') + '</select></div>' +
        '<div class="field"><label>Status</label><select class="select" name="aktif"><option ' + (!row || row.aktif === 'Ya' ? 'selected' : '') + '>Ya</option><option ' + (row && row.aktif === 'Tidak' ? 'selected' : '') + '>Tidak</option></select></div></div>' +
        '<div class="field"><label>Kata sandi</label><input class="input" name="password" placeholder="' + (row ? 'Kosongkan bila tidak diubah' : 'Minimal 6 karakter') + '" ' + (row ? '' : 'required') + '></div></form>',
      footer: '<button class="btn btn-ghost" data-x>Batal</button><button class="btn btn-primary" data-save>Simpan</button>'
    });
    $('[data-x]', m.el).onclick = m.close;
    $('[data-save]', m.el).onclick = async () => {
      const form = $('#user-form', m.el);
      if (!form.reportValidity()) return;
      const fd = new FormData(form);
      const payload = { nama: fd.get('nama'), email: String(fd.get('email')).toLowerCase(), role: fd.get('role'), aktif: fd.get('aktif') };
      if (fd.get('password')) payload.password = fd.get('password');
      try {
        if (rows.some(u => u.email.toLowerCase() === payload.email && (!row || u.id !== row.id))) return toast('Email sudah digunakan.', 'err');
        if (row) await Api.update('users', row.id, payload); else await Api.insert('users', payload);
        await Api.log(row ? 'Ubah Pengguna' : 'Tambah Pengguna', payload.email + ' · ' + payload.role);
        m.close(); toast('Pengguna tersimpan.'); PAGES.pengguna(host);
      } catch (e) { toast(e.message, 'err'); }
    };
  }

  /* =========================================================
     LOG
     ========================================================= */
  PAGES.log = async function (host) {
    const rows = (await Api.list('logAktivitas')).slice(0, 300);
    host.innerHTML = pageHead('Log Aktivitas', 'Jejak audit aktivitas pengguna sistem.', '<button class="btn btn-soft btn-sm" id="log-csv">' + icon('download', 15) + ' Ekspor CSV</button>') +
      '<div class="toolbar"><div class="search-box">' + icon('search', 16) + '<input class="input" id="log-q" placeholder="Cari aktivitas..."></div></div>' +
      '<div class="table-wrap"><table class="data"><thead><tr><th>Waktu</th><th>Pengguna</th><th>Peran</th><th>Aksi</th><th>Detail</th></tr></thead><tbody id="log-body"></tbody></table></div>';
    const paint = (q) => {
      const list = rows.filter(r => !q || (r.user + r.aksi + r.detail + r.role).toLowerCase().includes(q));
      $('#log-body').innerHTML = list.length ? list.map(r => '<tr><td class="nowrap">' + dateTime(r.waktu) + '</td><td>' + esc(r.user) + '</td><td><span class="badge badge-gray">' + esc(r.role) + '</span></td><td><b>' + esc(r.aksi) + '</b></td><td style="max-width:360px">' + esc(r.detail) + '</td></tr>').join('') : '<tr><td colspan="5">' + emptyState('Tidak ada aktivitas.', 'info') + '</td></tr>';
    };
    paint('');
    $('#log-q').oninput = (e) => paint(e.target.value.toLowerCase());
    $('#log-csv').onclick = () => downloadCSV('log-aktivitas', ['Waktu', 'Pengguna', 'Peran', 'Aksi', 'Detail'], rows.map(r => [dateTime(r.waktu), r.user, r.role, r.aksi, r.detail]));
  };

  /* =========================================================
     PENGUMUMAN / NOTIFIKASI
     ========================================================= */
  PAGES.pengumuman = async function (host) {
    const [rows, users] = await Promise.all([Api.list('notifikasi'), Api.list('users')]);
    const targets = ['Semua (all)', 'Calon Peserta Didik', 'Administrator', 'Kepala Sekolah', 'Ketua PPDB', 'Panitia/Verifikator', 'Bendahara', 'Operator Sekolah (TU)', 'Humas & Konten', 'Pustakawan'];
    host.innerHTML = pageHead('Pengumuman & Notifikasi', 'Kirim pengumuman massal ke peran tertentu dan pantau notifikasi dalam aplikasi.') +
      '<div class="split-2"><div class="form-card"><h3>Buat pengumuman</h3><p class="small muted">Notifikasi tampil pada lonceng pengguna sesuai peran.</p>' +
        '<div class="field"><label>Kirim ke peran</label><select class="select" id="notif-role">' + targets.map(t => '<option>' + t + '</option>').join('') + '</select></div>' +
        '<div class="field"><label>Judul</label><input class="input" id="notif-title" placeholder="Judul pengumuman"></div>' +
        '<div class="field"><label>Isi</label><textarea class="textarea" id="notif-body" placeholder="Tulis isi pengumuman..."></textarea></div>' +
        '<button class="btn btn-primary btn-block" id="notif-send">' + icon('bell', 16) + ' Kirim Pengumuman</button></div>' +
        '<div class="panel"><div class="panel-head"><div><h3>Riwayat notifikasi</h3><p>' + rows.length + ' pesan</p></div></div><div class="panel-body" style="max-height:520px;overflow:auto">' +
        (rows.length ? rows.slice().sort((a, b) => new Date(b.tanggal) - new Date(a.tanggal)).map(n => '<div class="notif-item"><div style="flex:1"><h4>' + esc(n.judul) + '</h4><p>' + esc(n.isi) + '</p><time>' + dateTime(n.tanggal) + ' · ke <b>' + esc(n.targetRole) + '</b> · oleh ' + esc(n.oleh) + ' · dibaca ' + ((n.readBy || []).length) + '</time></div></div>').join('') : emptyState('Belum ada notifikasi.', 'bell')) +
        '</div></div></div>';
    $('#notif-send').onclick = async () => {
      const role = $('#notif-role').value;
      const judul = $('#notif-title').value.trim();
      const isi = $('#notif-body').value.trim();
      if (!judul || !isi) return toast('Lengkapi judul dan isi pengumuman.', 'err');
      await Api.notify(role === 'Semua (all)' ? 'all' : role, judul, isi);
      await Api.log('Kirim Pengumuman', role + ' · ' + judul);
      toast('Pengumuman terkirim.');
      PAGES.pengumuman(host);
    };
    setCount('pengumuman', 0);
  };

  /* =========================================================
     PENGATURAN
     ========================================================= */
  PAGES.pengaturan = async function (host) {
    const s = settings();
    const pp = s.ppdb || {};
    const visi = s.visi || '';
    const misi = (s.misi || []).join('\n');
    host.innerHTML = pageHead('Pengaturan Sekolah', 'Identitas, sambutan, visi-misi, statistik, dan konfigurasi PPDB.', '<button class="btn btn-soft btn-sm" id="backup">' + icon('download', 15) + ' Unduh Cadangan JSON</button>') +
      '<form id="set-form"><div class="split-2"><div class="form-card"><h3>Identitas sekolah</h3>' +
        '<div class="field"><label>Nama sekolah</label><input class="input" name="nama" value="' + esc(s.nama) + '"></div>' +
        '<div class="field"><label>Slogan</label><input class="input" name="slogan" value="' + esc(s.slogan) + '"></div>' +
        '<div class="field"><label>Motto</label><input class="input" name="motto" value="' + esc(s.motto) + '"></div>' +
        '<div class="field"><label>Alamat</label><input class="input" name="alamat" value="' + esc(s.alamat) + '"></div>' +
        '<div class="form-grid-2"><div class="field"><label>Telepon</label><input class="input" name="telp" value="' + esc(s.telp) + '"></div><div class="field"><label>WhatsApp</label><input class="input" name="wa" value="' + esc(s.wa) + '"></div></div>' +
        '<div class="form-grid-2"><div class="field"><label>Email</label><input class="input" name="email" value="' + esc(s.email) + '"></div><div class="field"><label>Kepala sekolah</label><input class="input" name="kepala" value="' + esc(s.kepala) + '"></div></div>' +
        '<div class="field"><label>Sambutan kepala sekolah</label><textarea class="textarea" name="sambutan" style="min-height:110px">' + esc(s.sambutan) + '</textarea></div>' +
        '<h3 style="margin-top:18px">Visi & Misi</h3><div class="field"><label>Visi</label><textarea class="textarea" name="visi">' + esc(visi) + '</textarea></div>' +
        '<div class="field"><label>Misi (satu per baris)</label><textarea class="textarea" name="misi" style="min-height:120px">' + esc(misi) + '</textarea></div></div>' +
      '<div style="display:flex;flex-direction:column;gap:18px"><div class="form-card"><h3>Statistik beranda</h3><div class="form-grid-2">' +
        '<div class="field"><label>Jumlah buku</label><input class="input" type="number" name="stat_buku" value="' + Number((s.statistik || {}).buku || 0) + '"></div>' +
        '<div class="field"><label>Guru</label><input class="input" type="number" name="stat_guru" value="' + Number((s.statistik || {}).guru || 0) + '"></div>' +
        '<div class="field"><label>Siswa</label><input class="input" type="number" name="stat_siswa" value="' + Number((s.statistik || {}).siswa || 0) + '"></div>' +
        '<div class="field"><label>Tenaga kependidikan</label><input class="input" type="number" name="stat_tendik" value="' + Number((s.statistik || {}).tendik || 0) + '"></div></div></div>' +
        '<div class="form-card"><h3>PPDB</h3>' +
        '<div class="field"><label>Tahun ajaran</label><input class="input" name="ppdb_tahun" value="' + esc(pp.tahun) + '"></div>' +
        '<div class="field"><label>Kode NIS</label><input class="input" name="ppdb_kode" value="' + esc(pp.tahunKode) + '"></div>' +
        '<div class="form-grid-2"><div class="field"><label>Biaya daftar</label><input class="input" type="number" name="ppdb_biaya" value="' + Number(pp.biaya || 0) + '"></div><div class="field"><label>Daftar ulang</label><input class="input" type="number" name="ppdb_ulang" value="' + Number(pp.biayaDaftarUlang || 0) + '"></div></div>' +
        '<div class="field"><label>Kontak PPDB</label><input class="input" name="ppdb_kontak" value="' + esc(pp.kontak) + '"></div>' +
        '<label class="radio-card"><input type="checkbox" name="ppdb_buka" ' + (pp.buka !== false ? 'checked' : '') + '><span><b>Pendaftaran dibuka</b><span>Tampilkan status buka di halaman PPDB.</span></span></label>' +
        '<label class="radio-card" style="margin-top:8px"><input type="checkbox" name="ppdb_hasil" ' + (pp.hasilDiumumkan ? 'checked' : '') + '><span><b>Hasil seleksi diumumkan</b><span>Izinkan pendaftar melihat hasil seleksi.</span></span></label></div>' +
        '<div class="form-card"><h3>Sosial media</h3><div class="field"><label>Instagram</label><input class="input" name="sos_ig" value="' + esc((s.sosmed || {}).instagram) + '"></div>' +
        '<div class="field"><label>Facebook</label><input class="input" name="sos_fb" value="' + esc((s.sosmed || {}).facebook) + '"></div>' +
        '<div class="field"><label>YouTube</label><input class="input" name="sos_yt" value="' + esc((s.sosmed || {}).youtube) + '"></div></div>' +
        '<button class="btn btn-primary btn-block btn-lg" type="submit">' + icon('check', 18) + ' Simpan Pengaturan</button></div></div></form>';
    $('#backup').onclick = async () => {
      const tables = {};
      for (const t of ['pengaturan', 'berita', 'halaman', 'kategori', 'siswa', 'guru', 'kelas', 'pendaftar', 'tagihan', 'pembayaran', 'buku', 'peminjaman', 'notifikasi', 'arsip']) {
        try { tables[t] = await Api.list(t); } catch (e) {}
      }
      const blob = new Blob([JSON.stringify({ exportedAt: new Date().toISOString(), tables }, null, 2)], { type: 'application/json' });
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'backup-smpk-santa-maria.json'; a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 500);
    };
    $('#set-form').onsubmit = async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const patch = {
        nama: fd.get('nama'), slogan: fd.get('slogan'), motto: fd.get('motto'), alamat: fd.get('alamat'),
        telp: fd.get('telp'), wa: fd.get('wa'), email: fd.get('email'), kepala: fd.get('kepala'),
        sambutan: fd.get('sambutan'), visi: fd.get('visi'),
        misi: String(fd.get('misi') || '').split('\n').map(x => x.trim()).filter(Boolean),
        statistik: { buku: Number(fd.get('stat_buku')) || 0, guru: Number(fd.get('stat_guru')) || 0, siswa: Number(fd.get('stat_siswa')) || 0, tendik: Number(fd.get('stat_tendik')) || 0 },
        sosmed: { instagram: fd.get('sos_ig'), facebook: fd.get('sos_fb'), youtube: fd.get('sos_yt') },
        ppdb: {
          tahun: fd.get('ppdb_tahun'), tahunKode: fd.get('ppdb_kode'), biaya: Number(fd.get('ppdb_biaya')) || 0,
          biayaDaftarUlang: Number(fd.get('ppdb_ulang')) || 0, kontak: fd.get('ppdb_kontak'),
          buka: !!fd.get('ppdb_buka'), hasilDiumumkan: !!fd.get('ppdb_hasil')
        }
      };
      try {
        STATE.settings = await Api.update('pengaturan', s.id || 'site', patch);
        await Api.log('Ubah Pengaturan', 'Identitas sekolah dan konfigurasi PPDB diperbarui');
        toast('Pengaturan tersimpan.'); PAGES.pengaturan(host);
      } catch (err) { toast(err.message, 'err'); }
    };
  };

  /* =========================================================
     API UNTUK MODUL LANJUTAN
     ========================================================= */
  const ADMIN = {
    state: STATE, pages: PAGES, resources: RESOURCES, menu: MENU,
    register(name, fn) { PAGES[name] = fn; },
    can, allow, settings, pp: PP,
    go(page) {
      if (!can(page)) return;
      if (location.hash === '#' + page) { STATE.page = page; renderPage(); return; }
      location.hash = page;
    },
    renderPage, pageHead, fieldHtml, bindMedia, syncRich, resourcePage, showToast: toast,
    printStudentCard, openForm, loadCounts, setCount,
    h: { $, $$, esc, rupiah, num, dateID, dateShort, dateTime, icon, logo, avatar, toast, modal, confirmDialog, statusBadge, emptyState, printDoc, downloadCSV, pageSize }
  };
  window.ADMIN = ADMIN;

  document.addEventListener('DOMContentLoaded', boot);
})();
