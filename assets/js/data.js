/* =========================================================
   DATA DEMO — konten awal SMP Katolik Santa Maria Kediri
   Sumber konten: smpksantamariakdr.sch.id (profil, visi, guru)
   ========================================================= */
(function () {
  const IMG = {
    hero: 'assets/img/hero.webp',
    belajar: 'assets/img/belajar.webp',
    perpus: 'assets/img/perpustakaan.webp',
    ekskul: 'assets/img/ekstrakurikuler.webp'
  };

  const PROGRAMS = ['Reguler', 'Bilingual', 'Kelas Prestasi'];
  const JALUR = ['Zonasi', 'Afirmasi', 'Prestasi', 'Perpindahan Orang Tua'];

  const GURU = [
    ['Sr. Paula, PK', 'Suster Pamong Unit', '', 'Pamong unit'],
    ['Yohanes Sucipto, S.Ag', 'Kepala Sekolah', 'Pendidikan Agama', 'A'],
    ['Lucia Sunarsih, S.Pd', 'Guru Pendidikan Agama', 'Sie Rohani · Wali Kelas 7D', 'C'],
    ['Lidia Sri Puji Utami, S.Pd', 'Guru IPS', 'Wali Kelas 9C', 'D'],
    ['Christina Oneviane, S.Pd', 'Guru Matematika', '', 'E'],
    ['Efni Tuani Lubis, S.Pd', 'Guru Informatika', 'Kepala Lab Komputer', 'F'],
    ['Heni Ristijaningsih Sidi, S.Pd', 'Guru Bahasa Indonesia', 'Wali Kelas 7C', 'H'],
    ['Theresia Rusdiwardani, S.Pd', 'Guru Bahasa Inggris', 'Sie Kesiswaan · Wali Kelas 9A', 'I'],
    ['Ch. Lilik Budiarsih, S.Pd', 'Guru IPA', 'Wali Kelas 9B', 'K'],
    ['Lukas Santoso, S.Pd', 'Guru PJOK', 'Wali Kelas 8A', 'L'],
    ['Khosmas Aditya, S.Pd', 'Guru Matematika', 'Sie Kurikulum · Wali Kelas 8C', 'N'],
    ['Gregorius Wahyu Purwoko, S.Pd', 'Guru Bahasa Inggris', 'Sie Sarpras', 'O'],
    ['Elizabeth Marlynda Shierly Sai, S.Si., M.Pd', 'Guru Prakarya & Seni Budaya', 'Kepala Lab IPA', 'R'],
    ['Rosariana Wulandari, S.Pd', 'Guru PPKn', 'Wakil Kepala Sekolah · Wali Kelas 8B', 'S'],
    ['Poerwaningsih, S.Pd', 'Guru Bahasa Indonesia', '', 'T'],
    ['Gregoria Englin Paskayanti, S.Pd', 'Guru IPS & Bahasa Jawa', 'Wali Kelas 7B', 'V'],
    ['Maria Winarsih, S.Pd', 'Guru BK & Vinsensian', 'Sie Humas', 'W'],
    ['Agustinus Oni Harsono Putro, S.Pd', 'Guru PJOK & Prakarya', '', 'X'],
    ['Yohana Hartini, S.Pd', 'Guru BK & Vinsensian', 'Koordinator BK', 'Y'],
    ['Eva Lamria Aritonang, S.Pd., M.Pd', 'Guru IPA', 'Wali Kelas 7A', 'Z'],
    ['C. Suwarno', 'Staff Tata Usaha', 'Tenaga Kependidikan', ''],
    ['Veronica Dian Prima Anggraeni, S.E', 'Staff Tata Usaha', 'Tenaga Kependidikan', ''],
    ['Catharina Mianingrum, A.Md', 'Staff Tata Usaha', 'Tenaga Kependidikan', ''],
    ['Yulis Tri Budiarti, S.E', 'Staff Perpustakaan', 'Pustakawan', ''],
    ['Veronica Melina Yushita', 'Staf Lab IPA', 'Tenaga Kependidikan', ''],
    ['Margaretha Novitasari', 'Pembantu Pelaksana', 'Tenaga Kependidikan', ''],
    ['Sugeng Hariyanto', 'Pembantu Pelaksana', 'Tenaga Kependidikan', ''],
    ['Bambang Sukoco', 'Pembantu Pelaksana', 'Tenaga Kependidikan', ''],
    ['Joni Pranoto', 'Pembantu Pelaksana', 'Tenaga Kependidikan', ''],
    ['Aang Setiawan', 'Pembantu Pelaksana', 'Tenaga Kependidikan', ''],
    ['Mat Rofingi', 'Pembantu Pelaksana', 'Tenaga Kependidikan', ''],
    ['Srikatun', 'Pembantu Pelaksana', 'Tenaga Kependidikan', '']
  ].map((g, i) => ({
    id: 'g' + (i + 1),
    nama: g[0],
    jabatan: g[1],
    bidang: g[2],
    kode: g[3],
    foto: '',
    urutan: i + 1,
    tampil: 'Ya'
  }));

  const settings = {
    id: 'site',
    nama: 'SMP Katolik Santa Maria Kediri',
    slogan: 'Cerdas, Terampil dan Berkarakter',
    motto: 'Bergerak dan Berjalan Bersama Mewujudkan Kurikulum Merdeka',
    alamat: 'Jl. Brawijaya No. 63, Kota Kediri, Jawa Timur',
    telp: '(0354) 771 234',
    wa: '6287805948650',
    email: 'info@smpksantamariakdr.sch.id',
    website: 'https://smpksantamariakdr.sch.id',
    kepala: 'Yohanes Sucipto, S.Ag',
    sambutan: 'Salam damai dan semangat Vinsensian! Selamat datang di SMP Katolik Santa Maria Kediri. Kami percaya setiap anak adalah pribadi yang istimewa, dianugerahi potensi untuk bertumbuh menjadi insan yang cerdas, terampil, dan berkarakter. Berlandaskan semangat Santo Vinsensius dan Santa Louisa, kami menghadirkan pendidikan yang hangat, disiplin, dan berpusat pada murid. Bersama keluarga besar sekolah, para guru, dan orang tua, kami bergerak dan berjalan bersama mewujudkan Kurikulum Merdeka demi masa depan anak-anak kita.',
    visi: 'Terwujudnya Insan Pendidikan yang Cerdas, Berwawasan Global, Kompetitif, Berkarakter Pancasila, yang Berlandaskan Semangat Vinsensian.',
    misi: [
      'Menyelenggarakan pembelajaran aktif, kreatif, dan menyenangkan yang berpusat pada murid.',
      'Menumbuhkan budaya literasi, numerasi, dan berpikir kritis di seluruh warga sekolah.',
      'Membentuk pribadi yang beriman, berkarakter Pancasila, dan menghidupi semangat Vinsensian.',
      'Mengembangkan potensi non-akademik melalui ekstrakurikuler, seni, dan olahraga.',
      'Mewujudkan sekolah Adiwiyata yang bersih, hijau, dan peduli lingkungan.'
    ],
    statistik: { buku: 2873, guru: 19, siswa: 319, tendik: 12 },
    sosmed: { instagram: 'https://www.instagram.com/', facebook: 'https://www.facebook.com/', youtube: 'https://www.youtube.com/' },
    ppdb: {
      buka: true,
      hasilDiumumkan: true,
      tahun: '2027/2028',
      tahunKode: '2728',
      biaya: 150000,
      biayaDaftarUlang: 750000,
      kontak: '0878-0594-8650'
    }
  };

  const kategori = [
    { id: 'k1', nama: 'Berita', slug: 'berita', warna: '#166534' },
    { id: 'k2', nama: 'Pengumuman', slug: 'pengumuman', warna: '#B45309' },
    { id: 'k3', nama: 'Prestasi', slug: 'prestasi', warna: '#9F1239' },
    { id: 'k4', nama: 'Kegiatan', slug: 'kegiatan', warna: '#0E7490' },
    { id: 'k5', nama: 'Artikel', slug: 'artikel', warna: '#6D28D9' }
  ];

  const berita = [
    {
      id: 'b1', judul: 'PPDB Online 2027/2028 Resmi Dibuka', slug: 'ppdb-online-2027-2028-dibuka',
      kategori: 'Pengumuman', tanggal: '2026-12-01', penulis: 'Humas Sekolah', cover: IMG.hero, status: 'Terbit',
      ringkasan: 'Pendaftaran peserta didik baru dibuka dalam dua gelombang. Daftar langsung dari rumah, pantau hasil seleksi, dan ajukan daftar ulang secara online.',
      isi: '<p>Dengan penuh syukur, SMP Katolik Santa Maria Kediri membuka Penerimaan Peserta Didik Baru (PPDB) tahun ajaran 2027/2028. Pendaftaran dilakukan sepenuhnya secara online melalui portal sekolah.</p><h3>Jalur yang tersedia</h3><p>Calon peserta didik dapat memilih jalur Zonasi, Afirmasi, Prestasi, atau Perpindahan Orang Tua, serta memilih program Reguler, Bilingual, atau Kelas Prestasi sesuai minat dan bakat.</p><h3>Alur singkat</h3><ol><li>Buat akun pendaftar.</li><li>Lengkapi formulir bertahap dan unggah dokumen.</li><li>Lakukan pembayaran biaya pendaftaran dan unggah bukti transfer.</li><li>Pantau verifikasi berkas dan pengumuman seleksi di portal.</li><li>Lakukan daftar ulang apabila dinyatakan diterima.</li></ol><p>Informasi lebih lanjut dapat diperoleh melalui WhatsApp panitia PPDB. Kami menantikan langkah pertama ananda bersama keluarga besar Santa Maria.</p>'
    },
    {
      id: 'b2', judul: 'Siswa Santa Maria Juara 1 Olimpiade Sains Kota Kediri', slug: 'juara-1-olimpiade-sains-kota-kediri',
      kategori: 'Prestasi', tanggal: '2026-11-22', penulis: 'Sie Kesiswaan', cover: IMG.belajar, status: 'Terbit',
      ringkasan: 'Membanggakan! Wakil SMPK Santa Maria menyabet juara pertama bidang IPA pada Olimpiade Sains tingkat Kota Kediri.',
      isi: '<p>Kerja keras dan ketekunan membuahkan hasil. Delegasi SMP Katolik Santa Maria Kediri berhasil meraih juara 1 bidang IPA pada Olimpiade Sains tingkat Kota Kediri yang diikuti puluhan sekolah.</p><p>Prestasi ini menjadi bukti pembelajaran berdiferensiasi dan pendampingan guru di laboratorium IPA berjalan dengan baik. Selamat kepada siswa dan para pembimbing!</p><p>Semoga capaian ini memacu semangat seluruh siswa untuk terus belajar dan mengembangkan potensinya.</p>'
    },
    {
      id: 'b3', judul: 'Peringatan Hari Santa Maria dan Semangat Vinsensian', slug: 'hari-santa-maria-semangat-vinsensian',
      kategori: 'Kegiatan', tanggal: '2026-11-10', penulis: 'Sie Rohani', cover: IMG.ekskul, status: 'Terbit',
      ringkasan: 'Misa syukur, pentas seni, dan aksi kasih mewarnai perayaan pelindung sekolah tercinta.',
      isi: '<p>Keluarga besar SMP Katolik Santa Maria merayakan Hari Pelindung Sekolah dengan Misa syukur di Kapel sekolah. Perayaan berlangsung khidmat, penuh sukacita, dan diwarnai aksi kasih kepada sesama.</p><p>Semangat Vinsensian mengajarkan kita untuk saling menguatkan: “Encourage one another, and may your mutual good example speak louder than any words can.”</p><p>Terima kasih kepada seluruh siswa, guru, orang tua, dan panitia yang telah membuat perayaan ini bermakna.</p>'
    },
    {
      id: 'b4', judul: 'Sekolah Hijau: Program Adiwiyata Terus Berjalan', slug: 'sekolah-hijau-program-adiwiyata',
      kategori: 'Berita', tanggal: '2026-10-28', penulis: 'Sie Sarpras', cover: IMG.perpus, status: 'Terbit',
      ringkasan: 'Lingkungan rindang, bank sampah, dan kebun sekolah menjadi laboratorium alam bagi siswa.',
      isi: '<p>SMPK Santa Maria Kediri terus menguatkan budaya peduli lingkungan melalui program Adiwiyata. Selain lingkungan yang sejuk dan rindang, sekolah mengembangkan bank sampah, kebun sekolah, dan pengelolaan air bersih.</p><p>Program ini melibatkan siswa dalam proyek nyata: memilah sampah, menanam, merawat tanaman, dan mengampanyekan gaya hidup berkelanjutan.</p>'
    },
    {
      id: 'b5', judul: 'Lima Kebiasaan Kecil yang Membentuk Pembelajar Hebat', slug: 'lima-kebiasaan-pembelajar-hebat',
      kategori: 'Artikel', tanggal: '2026-10-15', penulis: 'Maria Winarsih, S.Pd', cover: IMG.belajar, status: 'Terbit',
      ringkasan: 'Dari membaca 15 menit setiap hari hingga merefleksikan kesalahan, kebiasaan sederhana ini berdampak besar.',
      isi: '<p>Pembelajar hebat tidak lahir dalam semalam. Mereka tumbuh dari kebiasaan kecil yang diulang dengan konsisten.</p><h3>1. Membaca 15 menit setiap hari</h3><p>Buku apa pun yang disukai anak. Yang penting rutin dan menyenangkan.</p><h3>2. Bertanya “mengapa?”</h3><p>Rasa ingin tahu adalah bahan bakar belajar. Sambut pertanyaan anak dengan apresiasi.</p><h3>3. Mencatat dengan kata sendiri</h3><p>Menulis ulang dengan bahasa sendiri membantu pemahaman mendalam.</p><h3>4. Berlatih tanpa takut salah</h3><p>Kesalahan adalah data untuk memperbaiki diri, bukan alasan berhenti.</p><h3>5. Refleksi singkat setiap malam</h3><p>Tanyakan: apa yang dipelajari hari ini, dan apa yang ingin dicoba besok?</p>'
    },
    {
      id: 'b6', judul: 'Pekan Literasi: Menjelajah 2.873 Koleksi Perpustakaan', slug: 'pekan-literasi-perpustakaan',
      kategori: 'Kegiatan', tanggal: '2026-09-30', penulis: 'Pustakawan', cover: IMG.perpus, status: 'Terbit',
      ringkasan: 'Lomba resensi, mendongeng, dan tantangan membaca 21 hari memeriahkan Pekan Literasi Sekolah.',
      isi: '<p>Perpustakaan sekolah memiliki lebih dari 2.873 koleksi buku fiksi dan nonfiksi. Pada Pekan Literasi, siswa diajak menjelajahi koleksi melalui tantangan membaca 21 hari, lomba resensi, dan mendongeng.</p><p>Literasi bukan sekadar membaca, tetapi juga menulis, berbicara, dan berpikir kritis. Mari jadikan perpustakaan sebagai ruang favorit di sekolah.</p>'
    }
  ];

  const agenda = [
    { id: 'a1', judul: 'PPDB Gelombang 1 Dibuka', tanggal: '2027-01-05', waktu: '08.00 WIB', lokasi: 'Online · portal PPDB', deskripsi: 'Pendaftaran online gelombang pertama untuk tahun ajaran 2027/2028.' },
    { id: 'a2', judul: 'Open House & Campus Tour', tanggal: '2027-01-17', waktu: '08.30 – 12.00 WIB', lokasi: 'Kampus SMPK Santa Maria', deskripsi: 'Mengenal fasilitas, guru, program, dan ekstrakurikuler bersama.' },
    { id: 'a3', judul: 'Tes Diagnostik Calon Siswa', tanggal: '2027-02-14', waktu: '07.30 WIB', lokasi: 'Ruang Kelas', deskripsi: 'Asesmen awal literasi dan numerasi, tanpa perlu belajar khusus.' },
    { id: 'a4', judul: 'Pengumuman Hasil Seleksi Gelombang 1', tanggal: '2027-02-28', waktu: '10.00 WIB', lokasi: 'Portal PPDB', deskripsi: 'Hasil seleksi dapat dicek secara mandiri melalui portal.' },
    { id: 'a5', judul: 'Masa Pengenalan Lingkungan Sekolah', tanggal: '2027-07-12', waktu: '07.00 WIB', lokasi: 'Aula & Lingkungan Sekolah', deskripsi: 'MPLS siswa baru dengan kegiatan orientasi yang menyenangkan.' }
  ];

  const prestasi = [
    { id: 'p1', judul: 'Juara 1 Olimpiade Sains Kota Kediri', tingkat: 'Kota', tahun: '2026', siswa: 'Tim IPA Santa Maria', deskripsi: 'Bidang IPA tingkat SMP se-Kota Kediri.' },
    { id: 'p2', judul: 'Juara 2 Festival Lomba Seni Siswa Nasional', tingkat: 'Kota', tahun: '2026', siswa: 'Vokal Solo', deskripsi: 'FLS2N cabang vokal solo putri.' },
    { id: 'p3', judul: 'Juara 1 Turnamen Bola Basket Pelajar', tingkat: 'Kota', tahun: '2026', siswa: 'Tim Basket Putra', deskripsi: 'Turnamen antarpelajar se-Kota Kediri.' },
    { id: 'p4', judul: 'Medali Perak O2SN Cabang Renang', tingkat: 'Provinsi', tahun: '2025', siswa: 'Kelas VIII', deskripsi: 'Gaya bebas 50 meter putra.' },
    { id: 'p5', judul: 'Juara 1 Lomba Pidato Bahasa Inggris', tingkat: 'Kota', tahun: '2025', siswa: 'Kelas IX', deskripsi: 'Tema lingkungan dan kepemimpinan muda.' },
    { id: 'p6', judul: 'Penghargaan Sekolah Adiwiyata', tingkat: 'Kota', tahun: '2025', siswa: 'Seluruh Warga Sekolah', deskripsi: 'Pengakuan atas budaya peduli lingkungan.' }
  ];

  const galeri = [
    { id: 'gal1', judul: 'Kampus hijau Santa Maria', album: 'Fasilitas', tanggal: '2026-11-02', cover: IMG.hero, fotos: [IMG.hero, IMG.perpus, IMG.ekskul] },
    { id: 'gal2', judul: 'Pembelajaran IPA di laboratorium', album: 'Akademik', tanggal: '2026-10-20', cover: IMG.belajar, fotos: [IMG.belajar, IMG.hero] },
    { id: 'gal3', judul: 'Pekan Literasi perpustakaan', album: 'Kegiatan', tanggal: '2026-09-29', cover: IMG.perpus, fotos: [IMG.perpus, IMG.belajar] },
    { id: 'gal4', judul: 'Turnamen basket antarkelas', album: 'Ekstrakurikuler', tanggal: '2026-09-12', cover: IMG.ekskul, fotos: [IMG.ekskul, IMG.hero] }
  ];

  const fasilitas = [
    { id: 'f1', nama: 'Ruang Kelas Nyaman', ikon: 'classroom', deskripsi: 'Ruang kelas terang, ber-AC, dengan pemeliharaan rutin untuk kenyamanan belajar.' },
    { id: 'f2', nama: 'Laboratorium Komputer', ikon: 'computer', deskripsi: 'Perangkat mutakhir untuk pembelajaran informatika, koding, dan literasi digital.' },
    { id: 'f3', nama: 'Laboratorium IPA', ikon: 'flask', deskripsi: 'Laboratorium sains dengan mikroskop dan alat peraga untuk belajar berbasis penyelidikan.' },
    { id: 'f4', nama: 'Perpustakaan', ikon: 'book', deskripsi: 'Lebih dari 2.873 koleksi buku, ruang baca nyaman, dan layanan peminjaman digital.' },
    { id: 'f5', nama: 'Aula Serbaguna', ikon: 'hall', deskripsi: 'Aula untuk kegiatan ibadah, pentas seni, seminar, dan pertemuan orang tua.' },
    { id: 'f6', nama: 'Kapel Sekolah', ikon: 'chapel', deskripsi: 'Ruang doa yang tenang sebagai jantung kehidupan iman warga sekolah.' },
    { id: 'f7', nama: 'Lapangan Olahraga', ikon: 'sport', deskripsi: 'Lapangan basket, futsal, dan area upacara yang rindang.' },
    { id: 'f8', nama: 'UKS & Konseling', ikon: 'health', deskripsi: 'Layanan kesehatan dan pendampingan bimbingan konseling yang ramah.' }
  ];

  const ekskul = [
    { id: 'e1', nama: 'Pramuka', pembina: 'Lukas Santoso, S.Pd', jadwal: 'Jumat · 14.00', ikon: 'compass', deskripsi: 'Kemandirian, kepemimpinan, dan cinta alam.' },
    { id: 'e2', nama: 'Basket', pembina: 'Agustinus Oni H. P., S.Pd', jadwal: 'Selasa · 15.00', ikon: 'basket', deskripsi: 'Kerja sama tim, sportivitas, dan kebugaran.' },
    { id: 'e3', nama: 'Futsal', pembina: 'Lukas Santoso, S.Pd', jadwal: 'Kamis · 15.00', ikon: 'ball', deskripsi: 'Teknik, taktik, dan mental bertanding.' },
    { id: 'e4', nama: 'Paduan Suara', pembina: 'Maria Winarsih, S.Pd', jadwal: 'Rabu · 14.30', ikon: 'music', deskripsi: 'Mengolah suara dan menghidupkan liturgi sekolah.' },
    { id: 'e5', nama: 'Robotik & Koding', pembina: 'Efni Tuani Lubis, S.Pd', jadwal: 'Sabtu · 09.00', ikon: 'robot', deskripsi: 'Berpikir komputasional dan proyek teknologi.' },
    { id: 'e6', nama: 'Jurnalistik', pembina: 'Heni Ristijaningsih S., S.Pd', jadwal: 'Kamis · 14.00', ikon: 'news', deskripsi: 'Menulis, wawancara, dan fotografi jurnalistik.' },
    { id: 'e7', nama: 'Tari Tradisional', pembina: 'Gregoria Englin P., S.Pd', jadwal: 'Rabu · 15.00', ikon: 'dance', deskripsi: 'Melestarikan seni dan budaya Nusantara.' },
    { id: 'e8', nama: 'Band & Musik', pembina: 'Khosmas Aditya, S.Pd', jadwal: 'Jumat · 15.00', ikon: 'mic', deskripsi: 'Bermusik bersama, tampil di pentas sekolah.' }
  ];

  const alumni = [
    { id: 'al1', nama: 'Agnes Kartika Sari', tahunLulus: '2019', pekerjaan: 'Mahasiswa Kedokteran', instansi: 'Universitas Katolik Indonesia Atma Jaya', pesan: 'Santa Maria mengajarkan saya untuk tekun dan peduli.' },
    { id: 'al2', nama: 'Benediktus Arya Pratama', tahunLulus: '2018', pekerjaan: 'Software Engineer', instansi: 'Startup Teknologi Jakarta', pesan: 'Rasa ingin tahu saya tumbuh dari laboratorium dan perpustakaan sekolah.' },
    { id: 'al3', nama: 'Cecilia Maharani', tahunLulus: '2020', pekerjaan: 'Mahasiswa Hukum', instansi: 'Universitas Airlangga', pesan: 'Semangat vinsensian membuat saya percaya pada kekuatan kebaikan.' },
    { id: 'al4', nama: 'Dominikus Yoga', tahunLulus: '2017', pekerjaan: 'Guru Olahraga', instansi: 'Sekolah Katolik Surabaya', pesan: 'Kembali mengabdi di dunia pendidikan adalah panggilan hati.' },
    { id: 'al5', nama: 'Elisabeth Nadia', tahunLulus: '2021', pekerjaan: 'Mahasiswa Desain', instansi: 'Institut Seni Indonesia', pesan: 'Ekskul tari membuka jalan saya berkarya.' },
    { id: 'al6', nama: 'Fransiskus Kevin', tahunLulus: '2016', pekerjaan: 'Wirausaha', instansi: 'Kediri', pesan: 'Disiplin dan keberanian mencoba bekal terbesar dari SMPK.' }
  ];

  const unduhan = [
    { id: 'u1', judul: 'Brosur PPDB 2027/2028', kategori: 'PPDB', file: '#', jenis: 'PDF', ukuran: '2,4 MB', tanggal: '2026-12-01' },
    { id: 'u2', judul: 'Panduan Pendaftaran Online', kategori: 'PPDB', file: '#', jenis: 'PDF', ukuran: '1,1 MB', tanggal: '2026-12-01' },
    { id: 'u3', judul: 'Kalender Akademik 2026/2027', kategori: 'Akademik', file: '#', jenis: 'PDF', ukuran: '860 KB', tanggal: '2026-07-10' },
    { id: 'u4', judul: 'Tata Tertib Siswa', kategori: 'Akademik', file: '#', jenis: 'PDF', ukuran: '640 KB', tanggal: '2026-07-10' },
    { id: 'u5', judul: 'Panduan Orang Tua Pendamping Belajar', kategori: 'Umum', file: '#', jenis: 'PDF', ukuran: '1,8 MB', tanggal: '2026-08-02' },
    { id: 'u6', judul: 'Formulir Pengajuan Surat', kategori: 'Umum', file: '#', jenis: 'DOCX', ukuran: '120 KB', tanggal: '2026-08-02' }
  ];

  const buku = [
    { id: 'bk1', judul: 'Laskar Pelangi', penulis: 'Andrea Hirata', penerbit: 'Bentang Pustaka', tahun: '2005', isbn: '978-979-3062-79-2', kategori: 'Fiksi', stok: 6, tersedia: 4, rak: 'A-01', cover: '#166534' },
    { id: 'bk2', judul: 'Bumi Manusia', penulis: 'Pramoedya Ananta Toer', penerbit: 'Hasta Mitra', tahun: '1980', isbn: '978-979-97312-3-6', kategori: 'Fiksi', stok: 4, tersedia: 2, rak: 'A-02', cover: '#7C2D12' },
    { id: 'bk3', judul: 'Sains untuk SMP Kelas VII', penulis: 'Tim Kemdikbud', penerbit: 'Pusat Kurikulum', tahun: '2022', isbn: '978-602-244-000-1', kategori: 'Sains', stok: 12, tersedia: 10, rak: 'B-03', cover: '#0E7490' },
    { id: 'bk4', judul: 'Matematika dan Logika Sehari-hari', penulis: 'R. Soemantri', penerbit: 'Erlangga', tahun: '2021', isbn: '978-602-298-111-5', kategori: 'Matematika', stok: 8, tersedia: 5, rak: 'B-01', cover: '#1D4ED8' },
    { id: 'bk5', judul: 'Sejarah Gereja Katolik Indonesia', penulis: 'K. Steenbrink', penerbit: 'Kanisius', tahun: '2018', isbn: '978-979-21-4444-1', kategori: 'Religi', stok: 3, tersedia: 3, rak: 'C-02', cover: '#9F1239' },
    { id: 'bk6', judul: 'Hidup dalam Semangat Vinsensian', penulis: 'Tim Spiritualitas', penerbit: 'Sekolah Santa Maria', tahun: '2020', isbn: '978-602-1234-56-7', kategori: 'Religi', stok: 5, tersedia: 4, rak: 'C-01', cover: '#4C1D95' },
    { id: 'bk7', judul: 'Cerita Rakyat Nusantara', penulis: 'Tim Literasi', penerbit: 'Balai Pustaka', tahun: '2019', isbn: '978-979-407-123-4', kategori: 'Fiksi', stok: 10, tersedia: 7, rak: 'A-04', cover: '#B45309' },
    { id: 'bk8', judul: 'Teknologi Informatika untuk Pelajar', penulis: 'E. T. Lubis', penerbit: 'Informatika Media', tahun: '2023', isbn: '978-623-1234-08-9', kategori: 'Teknologi', stok: 6, tersedia: 6, rak: 'D-01', cover: '#0F766E' },
    { id: 'bk9', judul: 'Antologi Puisi Remaja', penulis: 'Siswa SMPK Santa Maria', penerbit: 'Karya Sekolah', tahun: '2024', isbn: '978-623-9876-54-3', kategori: 'Fiksi', stok: 7, tersedia: 7, rak: 'A-05', cover: '#BE185D' },
    { id: 'bk10', judul: 'Ensiklopedia Lingkungan', penulis: 'Tim Adiwiyata', penerbit: 'Green Publisher', tahun: '2022', isbn: '978-602-7777-11-0', kategori: 'Sains', stok: 4, tersedia: 3, rak: 'B-05', cover: '#15803D' }
  ];

  const kelas = [
    ['k7a', '7A', 'VII', 'Eva Lamria Aritonang, S.Pd., M.Pd', 28],
    ['k7b', '7B', 'VII', 'Gregoria Englin Paskayanti, S.Pd', 27],
    ['k7c', '7C', 'VII', 'Heni Ristijaningsih Sidi, S.Pd', 28],
    ['k7d', '7D', 'VII', 'Lucia Sunarsih, S.Pd', 26],
    ['k8a', '8A', 'VIII', 'Lukas Santoso, S.Pd', 27],
    ['k8b', '8B', 'VIII', 'Rosariana Wulandari, S.Pd', 26],
    ['k8c', '8C', 'VIII', 'Khosmas Aditya, S.Pd', 27],
    ['k9a', '9A', 'IX', 'Theresia Rusdiwardani, S.Pd', 25],
    ['k9b', '9B', 'IX', 'Ch. Lilik Budiarsih, S.Pd', 26],
    ['k9c', '9C', 'IX', 'Lidia Sri Puji Utami, S.Pd', 25]
  ].map((k, i) => ({ id: k[0], nama: k[1], tingkat: k[2], wali: k[3], kapasitas: 32, jumlah: k[4], tahunAjaran: '2026/2027' }));

  const namaSiswa = ['Aurelia P. Widodo','Bintang A. Nugroho','Cecilia M. Putri','Damar W. Saputra','Ekaristi N. Sari','Fabian R. Hartono','Gabriela A. Lestari','Hendrik S. Wijaya','Ignatia K. Dewi','Jovan A. Pratama','Klaudia M. Sari','Lorenzo B. Santoso','Maria G. Putri','Nikolas A. Wibowo','Olivia R. Anggraini','Petrus D. Setiawan','Regina C. Maharani','Stefanus Y. Putra','Theresia A. Kurnia','Valentino R. Dwi','Winda M. Sari','Yohanes A. Bagus','Zefanya P. Lestari','Agata M. Puspita','Benediktus T. Wijaya','Clara R. Dewi','Dionisius A. Putra','Elfrida M. Sari','Fransiska A. Lestari','Gregorius B. Santoso','Helena P. Kurnia','Ivan A. Pratama','Jessica M. Wijaya','Kristoforus A. Dwi','Lucia R. Sari','Matius A. Putra'];
  const siswa = [];
  let nisSeq = 1;
  kelas.forEach((k, ki) => {
    for (let i = 0; i < 6; i++) {
      const nm = namaSiswa[(ki * 6 + i) % namaSiswa.length];
      siswa.push({
        id: 'sw' + (siswa.length + 1),
        nis: '2728' + String(nisSeq++).padStart(4, '0'),
        nisn: '00' + String(10000000 + siswa.length * 137),
        nama: nm,
        jk: i % 2 ? 'Perempuan' : 'Laki-laki',
        kelas: k.nama,
        tingkat: k.tingkat,
        tahunMasuk: k.tingkat === 'VII' ? '2026/2027' : k.tingkat === 'VIII' ? '2025/2026' : '2024/2025',
        status: 'Aktif',
        wali: 'Bapak/Ibu ' + nm.split(' ')[0],
        kontak: '0812' + String(30000000 + siswa.length * 777),
        alamat: 'Kota Kediri',
        asalPendaftar: '',
        foto: ''
      });
    }
  });

  const users = [
    { id: 'usr1', nama: 'Administrator Sistem', email: 'admin@smpksantamariakdr.sch.id', password: 'Admin#123', role: 'Administrator', aktif: 'Ya' },
    { id: 'usr2', nama: 'Yohanes Sucipto, S.Ag', email: 'kepsek@smpksantamariakdr.sch.id', password: 'Sanmaria#2026', role: 'Kepala Sekolah', aktif: 'Ya' },
    { id: 'usr3', nama: 'Rosariana Wulandari, S.Pd', email: 'ketuappdb@smpksantamariakdr.sch.id', password: 'Sanmaria#2026', role: 'Ketua PPDB', aktif: 'Ya' },
    { id: 'usr4', nama: 'Lucia Sunarsih, S.Pd', email: 'panitia@smpksantamariakdr.sch.id', password: 'Sanmaria#2026', role: 'Panitia/Verifikator', aktif: 'Ya' },
    { id: 'usr5', nama: 'Veronica Dian Prima A., S.E', email: 'bendahara@smpksantamariakdr.sch.id', password: 'Sanmaria#2026', role: 'Bendahara', aktif: 'Ya' },
    { id: 'usr6', nama: 'C. Suwarno', email: 'operator@smpksantamariakdr.sch.id', password: 'Sanmaria#2026', role: 'Operator Sekolah (TU)', aktif: 'Ya' },
    { id: 'usr7', nama: 'Maria Winarsih, S.Pd', email: 'humas@smpksantamariakdr.sch.id', password: 'Sanmaria#2026', role: 'Humas & Konten', aktif: 'Ya' },
    { id: 'usr8', nama: 'Yulis Tri Budiarti, S.E', email: 'pustakawan@smpksantamariakdr.sch.id', password: 'Sanmaria#2026', role: 'Pustakawan', aktif: 'Ya' },
    { id: 'usr9', nama: 'Panitia Cadangan', email: 'nonaktif@smpksantamariakdr.sch.id', password: 'Sanmaria#2026', role: 'Panitia/Verifikator', aktif: 'Tidak' }
  ];

  const jalurRows = JALUR.map((j, i) => ({
    id: 'jl' + (i + 1), nama: j, aktif: 'Ya',
    deskripsi: [
      'Prioritas bagi calon peserta didik yang berdomisili di lingkungan terdekat sekolah.',
      'Bagi peserta didik dari keluarga ekonomi tidak mampu dan penyandang disabilitas.',
      'Berdasarkan prestasi akademik maupun non-akademik yang dibuktikan dengan sertifikat.',
      'Bagi anak dari orang tua yang pindah tugas atau domisili.'
    ][i]
  }));

  const gelombang = [
    { id: 'gl1', nama: 'Gelombang 1', mulai: '2026-12-01', selesai: '2027-02-28', biaya: 150000, aktif: 'Ya' },
    { id: 'gl2', nama: 'Gelombang 2', mulai: '2027-03-01', selesai: '2027-06-30', biaya: 200000, aktif: 'Ya' }
  ];

  const syarat = [
    { id: 'sy1', nama: 'Kartu Keluarga (KK)', wajib: 'Ya', keterangan: 'Scan/foto KK asli, maksimal 2 MB', aktif: 'Ya' },
    { id: 'sy2', nama: 'Akta Kelahiran', wajib: 'Ya', keterangan: 'Scan/foto akta kelahiran', aktif: 'Ya' },
    { id: 'sy3', nama: 'Ijazah / Surat Keterangan Lulus SD', wajib: 'Ya', keterangan: 'Bagi lulusan tahun berjalan dapat menyusul', aktif: 'Ya' },
    { id: 'sy4', nama: 'Rapor Kelas IV–VI', wajib: 'Ya', keterangan: 'Semua halaman nilai, digabung dalam satu PDF', aktif: 'Ya' },
    { id: 'sy5', nama: 'Pas Foto 3×4', wajib: 'Ya', keterangan: 'Latar merah/biru, terbaru', aktif: 'Ya' },
    { id: 'sy6', nama: 'Sertifikat Prestasi', wajib: 'Tidak', keterangan: 'Untuk jalur Prestasi, wajib dilampirkan', aktif: 'Ya' }
  ];

  const kuota = [];
  const kuotaMap = {
    Reguler: { Zonasi: 60, Afirmasi: 24, Prestasi: 30, 'Perpindahan Orang Tua': 10 },
    Bilingual: { Zonasi: 16, Afirmasi: 6, Prestasi: 10, 'Perpindahan Orang Tua': 4 },
    'Kelas Prestasi': { Zonasi: 10, Afirmasi: 4, Prestasi: 20, 'Perpindahan Orang Tua': 2 }
  };
  PROGRAMS.forEach((p, pi) => {
    JALUR.forEach((j, ji) => {
      kuota.push({ id: 'kt' + (pi * 4 + ji + 1), program: p, jalur: j, kuota: kuotaMap[p][j], terisi: 0 });
    });
  });

  const panitia = [
    { id: 'pn1', nama: 'Rosariana Wulandari, S.Pd', peran: 'Ketua PPDB', email: 'ketuappdb@smpksantamariakdr.sch.id', hp: '0812-3456-7801', aktif: 'Ya' },
    { id: 'pn2', nama: 'Lucia Sunarsih, S.Pd', peran: 'Verifikator Berkas', email: 'panitia@smpksantamariakdr.sch.id', hp: '0812-3456-7802', aktif: 'Ya' },
    { id: 'pn3', nama: 'Veronica Dian Prima A., S.E', peran: 'Bendahara PPDB', email: 'bendahara@smpksantamariakdr.sch.id', hp: '0812-3456-7803', aktif: 'Ya' },
    { id: 'pn4', nama: 'C. Suwarno', peran: 'Operator Data', email: 'operator@smpksantamariakdr.sch.id', hp: '0812-3456-7804', aktif: 'Ya' }
  ];

  const tahunAjaran = [
    { id: 'ta1', nama: '2026/2027', kodeNis: '2627', aktif: 'Tidak' },
    { id: 'ta2', nama: '2027/2028', kodeNis: '2728', aktif: 'Ya' }
  ];

  const pendaftarSeed = [
    ['Aurelia Putri Widodo','aurelia.widodo@email.com','3571015201140001','Perempuan','Reguler','Prestasi', 93.5, 'Juara 1 OSN IPA Kota', 2, 'accepted', 'Gelombang 1', 'paid'],
    ['Bintang Arya Nugroho','bintang.nugroho@email.com','3571011201140002','Laki-laki','Reguler','Zonasi', 84.2, 'Juara 2 Futsal Kota', 1.2, 'accepted', 'Gelombang 1', 'paid'],
    ['Cecilia Maharani Putri','cecilia.putri@email.com','3571016301140003','Perempuan','Bilingual','Prestasi', 90.1, 'Juara 1 Pidato Inggris', 3.4, 'accepted', 'Gelombang 1', 'paid'],
    ['Damar Wahyu Saputra','damar.saputra@email.com','3571012501140004','Laki-laki','Reguler','Afirmasi', 78.4, '', 4.5, 'verified', 'Gelombang 1', 'unpaid'],
    ['Ekaristi Nusa Sari','ekaristi.sari@email.com','3571017101140005','Perempuan','Reguler','Zonasi', 82.7, '', 0.8, 'verified', 'Gelombang 2', 'waiting_verify'],
    ['Fabian Rafael Hartono','fabian.hartono@email.com','3571011801140006','Laki-laki','Kelas Prestasi','Prestasi', 88.9, 'Juara 1 Basket Provinsi', 5.2, 'submitted', 'Gelombang 1', 'unpaid'],
    ['Gabriela Ayu Lestari','gabriela.lestari@email.com','3571015201140007','Perempuan','Bilingual','Zonasi', 86.3, '', 2.1, 'accepted', 'Gelombang 1', 'paid'],
    ['Hendrik Surya Wijaya','hendrik.wijaya@email.com','3571010401140008','Laki-laki','Reguler','Prestasi', 79.5, 'Juara 3 Robotik', 6.4, 'waiting', 'Gelombang 1', 'paid'],
    ['Ignatia Kristi Dewi','ignatia.dewi@email.com','3571016601140009','Perempuan','Reguler','Zonasi', 81.2, '', 0.5, 'submitted', 'Gelombang 2', 'unpaid'],
    ['Jovan Adi Pratama','jovan.pratama@email.com','3571013001140010','Laki-laki','Kelas Prestasi','Prestasi', 91.8, 'Juara 1 Renang Kota', 7.8, 'verified', 'Gelombang 1', 'waiting_verify'],
    ['Klaudia Maria Sari','klaudia.sari@email.com','3571016201140011','Perempuan','Reguler','Perpindahan Orang Tua', 76.8, '', 9.1, 'rejected', 'Gelombang 1', 'unpaid'],
    ['Lorenzo Bima Santoso','lorenzo.santoso@email.com','3571011501140012','Laki-laki','Bilingual','Afirmasi', 83.6, '', 3.2, 'verified', 'Gelombang 2', 'unpaid'],
    ['Maria Goreti Putri','maria.putri@email.com','3571016801140013','Perempuan','Reguler','Zonasi', 80.3, '', 1.6, 'not_accepted', 'Gelombang 1', 'refund'],
    ['Nikolas Adi Wibowo','nikolas.wibowo@email.com','3571012201140014','Laki-laki','Reguler','Prestasi', 85.7, 'Juara 2 Catur Kota', 4.0, 'reregistered', 'Gelombang 1', 'paid'],
    ['Olivia Rani Anggraini','olivia.anggraini@email.com','3571015501140015','Perempuan','Bilingual','Prestasi', 87.4, 'Juara 1 Vokal Solo', 5.5, 'accepted', 'Gelombang 2', 'paid'],
    ['Petrus Dwi Setiawan','petrus.setiawan@email.com','3571010901140016','Laki-laki','Reguler','Zonasi', 79.9, '', 0.9, 'submitted', 'Gelombang 1', 'unpaid']
  ];

  const pendaftar = [];
  const tagihan = [];
  const pembayaran = [];
  const notifikasi = [];
  let noSeq = 1, kwSeq = 1;

  pendaftarSeed.forEach((p, i) => {
    const id = 'pd' + (i + 1);
    const noPendaftaran = 'PPDB-2027-' + String(noSeq++).padStart(4, '0');
    const tgl = new Date(2026, 11, 2 + i).toISOString();
    pendaftar.push({
      id, noPendaftaran,
      nama: p[0], email: p[1], password: 'calon123', hp: '0812' + String(34560000 + i * 111),
      nik: p[2], jk: p[3], tempatLahir: 'Kediri', tanggalLahir: '2013-0' + ((i % 9) + 1) + '-1' + (i % 9),
      alamat: 'Jl. Contoh No. ' + (10 + i) + ', Kota Kediri', agama: i % 3 === 0 ? 'Katolik' : 'Kristen',
      asalSekolah: 'SD Negeri Kediri ' + (i + 1), npsn: '2056' + String(1000 + i),
      namaAyah: 'Bapak ' + p[0].split(' ')[0], namaIbu: 'Ibu ' + p[0].split(' ')[0],
      pekerjaanOrtu: i % 2 ? 'Karyawan Swasta' : 'Wirausaha', hpOrtu: '0813' + String(45670000 + i * 137),
      program: p[4], jalur: p[5], gelombang: p[10],
      nilaiRapor: p[6], prestasi: p[7], jarak: p[8],
      dokumen: {
        kk: { nama: 'kartu-keluarga.pdf', url: 'demo://kk-' + id },
        akta: { nama: 'akta-kelahiran.pdf', url: 'demo://akta-' + id },
        ijazah: p[9] === 'submitted' ? null : { nama: 'ijazah.pdf', url: 'demo://ijazah-' + id },
        rapor: { nama: 'rapor.pdf', url: 'demo://rapor-' + id },
        foto: { nama: 'foto.jpg', url: IMG.belajar },
        prestasi: p[7] ? { nama: 'sertifikat-prestasi.pdf', url: 'demo://sertifikat-' + id } : null
      },
      catatan: p[9] === 'rejected' ? 'Ijazah belum diunggah dan alamat di luar wilayah zonasi.' : '',
      status: p[9], tanggalDaftar: tgl, submittedAt: p[9] === 'draft' ? '' : tgl,
      verifikator: ['verified','accepted','waiting','not_accepted','reregistered','rejected'].includes(p[9]) ? 'Lucia Sunarsih, S.Pd' : '',
      skor: 0, peringkat: 0, createdAt: tgl, updatedAt: tgl
    });

    if (p[9] !== 'draft' && p[9] !== 'submitted') {
      const nominal = p[10] === 'Gelombang 2' ? 200000 : 150000;
      const th = {
        id: 'tg' + (tagihan.length + 1), pendaftarId: id, noPendaftaran,
        jenis: 'Biaya Pendaftaran PPDB', nominal, jatuhTempo: '2027-01-31',
        status: p[11] === 'paid' ? 'Lunas' : p[11] === 'waiting_verify' ? 'Menunggu Verifikasi' : 'Belum Dibayar',
        noKuitansi: p[11] === 'paid' ? 'KWT/2027/' + String(kwSeq++).padStart(4, '0') : '',
        tanggal: tgl, metode: p[11] === 'paid' ? 'Transfer Bank' : ''
      };
      tagihan.push(th);
      if (p[11] === 'paid' || p[11] === 'waiting_verify') {
        pembayaran.push({
          id: 'pay' + (pembayaran.length + 1), tagihanId: th.id, pendaftarId: id, noPendaftaran,
          metode: 'Transfer Bank', nominal, bukti: IMG.belajar, tanggal: tgl,
          status: p[11] === 'paid' ? 'Terverifikasi' : 'Menunggu Verifikasi',
          catatan: '', noKuitansi: th.noKuitansi, diterimaOleh: p[11] === 'paid' ? 'Veronica Dian Prima A., S.E' : ''
        });
      }
    } else if (p[9] === 'submitted') {
      tagihan.push({
        id: 'tg' + (tagihan.length + 1), pendaftarId: id, noPendaftaran,
        jenis: 'Biaya Pendaftaran PPDB', nominal: p[10] === 'Gelombang 2' ? 200000 : 150000,
        jatuhTempo: '2027-01-31', status: 'Belum Dibayar', noKuitansi: '', tanggal: tgl, metode: ''
      });
    }

    if (p[9] === 'accepted' || p[9] === 'reregistered') {
      tagihan.push({
        id: 'tg' + (tagihan.length + 1), pendaftarId: id, noPendaftaran,
        jenis: 'Daftar Ulang', nominal: 750000, jatuhTempo: '2027-07-05',
        status: p[9] === 'reregistered' ? 'Lunas' : (i % 2 ? 'Menunggu Verifikasi' : 'Belum Dibayar'),
        noKuitansi: p[9] === 'reregistered' ? 'KWT/2027/' + String(kwSeq++).padStart(4, '0') : '',
        tanggal: '2027-03-01', metode: p[9] === 'reregistered' ? 'Tunai' : ''
      });
      if (p[9] === 'reregistered') {
        pembayaran.push({
          id: 'pay' + pembayaran.length + 1, tagihanId: tagihan[tagihan.length - 1].id, pendaftarId: id,
          noPendaftaran, metode: 'Tunai', nominal: 750000, bukti: '', tanggal: '2027-03-05',
          status: 'Terverifikasi', catatan: 'Dibayar tunai di sekolah', noKuitansi: tagihan[tagihan.length - 1].noKuitansi,
          diterimaOleh: 'Veronica Dian Prima A., S.E'
        });
      }
    }
  });

  // urutkan peringkat contoh
  pendaftar.filter(p => p.status !== 'rejected').sort((a, b) => b.nilaiRapor - a.nilaiRapor).forEach((p, i) => { p.skor = Math.round((p.nilaiRapor * 0.7 + (p.prestasi ? 20 : 5) + (10 - Math.min(p.jarak, 10)) * 0.3) * 100) / 100; p.peringkat = i + 1; });

  const peminjaman = [
    { id: 'pm1', bukuId: 'bk1', judul: 'Laskar Pelangi', anggota: 'Aurelia P. Widodo', kelas: '7A', tanggalPinjam: '2026-11-20', jatuhTempo: '2026-12-04', tanggalKembali: '', status: 'Dipinjam', denda: 0, perpanjangan: 1 },
    { id: 'pm2', bukuId: 'bk3', judul: 'Sains untuk SMP Kelas VII', anggota: 'Bintang A. Nugroho', kelas: '7B', tanggalPinjam: '2026-11-18', jatuhTempo: '2026-12-02', tanggalKembali: '', status: 'Terlambat', denda: 6000, perpanjangan: 0 },
    { id: 'pm3', bukuId: 'bk5', judul: 'Sejarah Gereja Katolik Indonesia', anggota: 'Cecilia M. Putri', kelas: '8A', tanggalPinjam: '2026-11-10', jatuhTempo: '2026-11-24', tanggalKembali: '2026-11-22', status: 'Dikembalikan', denda: 0, perpanjangan: 0 },
    { id: 'pm4', bukuId: 'bk2', judul: 'Bumi Manusia', anggota: 'Damar W. Saputra', kelas: '9A', tanggalPinjam: '2026-11-25', jatuhTempo: '2026-12-09', tanggalKembali: '', status: 'Dipinjam', denda: 0, perpanjangan: 0 },
    { id: 'pm5', bukuId: 'bk7', judul: 'Cerita Rakyat Nusantara', anggota: 'Ekaristi N. Sari', kelas: '7C', tanggalPinjam: '2026-11-05', jatuhTempo: '2026-11-19', tanggalKembali: '2026-11-25', status: 'Dikembalikan', denda: 6000, perpanjangan: 0 },
    { id: 'pm6', bukuId: 'bk8', judul: 'Teknologi Informatika untuk Pelajar', anggota: 'Fabian R. Hartono', kelas: '8C', tanggalPinjam: '2026-12-01', jatuhTempo: '2026-12-15', tanggalKembali: '', status: 'Dipinjam', denda: 0, perpanjangan: 0 }
  ];

  const pengaduan = [
    { id: 'ad1', tiket: 'TKT-2026-0001', nama: 'Bapak Andreas', kontak: '081234567890', kategori: 'PPDB', isi: 'Apakah biaya pendaftaran dapat dikembalikan jika anak saya tidak diterima?', status: 'Selesai', tanggal: '2026-11-25T09:20:00.000Z', balasan: [{ oleh: 'Humas & Konten', waktu: '2026-11-26T08:00:00.000Z', isi: 'Biaya pendaftaran bersifat non-refundable, kecuali untuk kegagalan sistem. Terima kasih.' }] },
    { id: 'ad2', tiket: 'TKT-2026-0002', nama: 'Ibu Veronica', kontak: '081298765432', kategori: 'Akademik', isi: 'Mohon informasi jadwal konsultasi wali kelas 8B.', status: 'Diproses', tanggal: '2026-12-02T10:15:00.000Z', balasan: [] },
    { id: 'ad3', tiket: 'TKT-2026-0003', nama: 'Anonim', kontak: 'anonim@email.com', kategori: 'Sarana', isi: 'Lampu di koridor lantai 2 ada yang mati.', status: 'Baru', tanggal: '2026-12-06T07:40:00.000Z', balasan: [] }
  ];

  const arsip = [
    { id: 'ar1', judul: 'SK Penetapan Panitia PPDB 2027/2028', kategori: 'SK', pemilik: 'Ketua PPDB', akses: 'Panitia PPDB', tanggal: '2026-11-28', file: '#', ukuran: '240 KB' },
    { id: 'ar2', judul: 'Berita Acara Verifikasi Berkas Gelombang 1', kategori: 'Berita Acara', pemilik: 'Verifikator', akses: 'Panitia PPDB', tanggal: '2027-02-01', file: '#', ukuran: '180 KB' },
    { id: 'ar3', judul: 'Rekap Keuangan PPDB Desember 2026', kategori: 'Keuangan', pemilik: 'Bendahara', akses: 'Bendahara · Kepala Sekolah', tanggal: '2026-12-31', file: '#', ukuran: '90 KB' },
    { id: 'ar4', judul: 'Notulen Rapat Evaluasi Semester', kategori: 'Notulen', pemilik: 'Operator TU', akses: 'Internal', tanggal: '2026-12-05', file: '#', ukuran: '120 KB' }
  ];

  const notifSeed = [
    ['Panitia/Verifikator', 'Berkas baru menunggu verifikasi', 'Terdapat 4 berkas pendaftar yang perlu diverifikasi.', '2026-12-06T08:00:00.000Z'],
    ['Bendahara', 'Bukti transfer menunggu verifikasi', 'Ada 2 pembayaran yang menunggu verifikasi bendahara.', '2026-12-06T07:30:00.000Z'],
    ['Calon Peserta Didik', 'Selamat datang di Portal PPDB', 'Lengkapi formulir dan dokumen untuk menyelesaikan pendaftaran.', '2026-12-02T09:00:00.000Z'],
    ['all', 'Pengumuman Hasil Seleksi Gelombang 1', 'Hasil seleksi Gelombang 1 dapat dilihat pada 28 Februari 2027 pukul 10.00 WIB.', '2026-12-01T08:00:00.000Z'],
    ['Humas & Konten', 'Jadwal publikasi konten', 'Publikasikan berita Open House sebelum 15 Januari 2027.', '2026-12-04T08:00:00.000Z'],
    ['Kepala Sekolah', 'Ringkasan harian', 'Ringkasan aktivitas dan keuangan sekolah tersedia di dasbor.', '2026-12-07T07:00:00.000Z']
  ].map((n, i) => ({
    id: 'nt' + (i + 1), targetRole: n[0], judul: n[1], isi: n[2], tanggal: n[3], readBy: [], oleh: 'Sistem'
  }));

  const logs = [
    ['Administrator', 'Membuka dasbor administrator'],
    ['Panitia/Verifikator', 'Memverifikasi berkas PPDB-2027-0001'],
    ['Bendahara', 'Memverifikasi pembayaran KWT/2027/0001'],
    ['Humas & Konten', 'Menerbitkan berita "PPDB Online 2027/2028 Resmi Dibuka"'],
    ['Operator Sekolah (TU)', 'Menambahkan data siswa baru'],
    ['Pustakawan', 'Mencatat peminjaman buku Laskar Pelangi'],
    ['Ketua PPDB', 'Menjalankan pratinjau seleksi otomatis'],
    ['Kepala Sekolah', 'Melihat laporan penerimaan peserta didik'],
    ['Administrator', 'Memperbarui pengaturan situs'],
    ['Humas & Konten', 'Membalas tiket TKT-2026-0001']
  ].map((l, i) => ({
    id: 'lg' + (i + 1),
    waktu: new Date(2026, 11, 1 + (i % 7), 8 + (i % 9), 10 + i).toISOString(),
    user: l[0], role: l[0], aksi: 'Aktivitas', detail: l[1]
  }));

  const STATIC = {
    kategori, berita, agenda, prestasi, galeri, fasilitas, ekskul, alumni, unduhan, buku,
    kelas, siswa, users, pendaftar, tagihan, pembayaran, peminjaman, pengaduan, arsip,
    notifikasi: notifSeed, logAktivitas: logs, guru: GURU, jalur: jalurRows, gelombang,
    syarat, kuota, panitia, tahunAjaran,
    halaman: [
      { id: 'hp1', judul: 'Visi & Misi', slug: 'visi-misi', status: 'Terbit', isi: '<p>Visi dan misi sekolah tersedia pada halaman Profil.</p>' },
      { id: 'hp2', judul: 'Sejarah Sekolah', slug: 'sejarah', status: 'Terbit', isi: '<p>Berdirinya SMP Katolik Santa Maria Kediri tidak lepas dari panggilan Suster Puteri Kasih dalam menanggapi undangan Rm. Van Megen CM untuk menangani karya pendidikan. Karya pendidikan ini diinspirasi dengan semangat mencerdaskan kaum miskin. Oleh karena itu, Sr. Genoveva PK dengan semangat dan kesiapsediaannya mengawali karya misi ini. SMP Katolik Santa Maria Kediri yang beralamatkan di Jalan Brawijaya no. 63 Kediri didirikan untuk menjadi rumah bagi anak-anak yang ingin bertumbuh cerdas, terampil, dan berkarakter.</p>' },
      { id: 'hp3', judul: 'Makna Logo', slug: 'makna-logo', status: 'Terbit', isi: '<p>Perisai melambangkan ketangguhan iman; salib dan tunas melambangkan pertumbuhan dalam kasih; burung merpati melambangkan Roh Kudus; pita KEDIRI menegaskan identitas sekolah di Kota Kediri.</p>' }
    ],
    slider: [
      { id: 'sl1', judul: 'Rumah bagi Generasi Cerdas, Terampil, Berkarakter', subjudul: 'SMP Katolik Santa Maria Kediri · Sekolah Penggerak di Kota Kediri', gambar: IMG.hero, cta: 'Daftar PPDB 2027/2028', link: 'daftar.html', aktif: 'Ya', urutan: 1 },
      { id: 'sl2', judul: 'Belajar dengan Hati, Bertumbuh Bersama', subjudul: 'Pembelajaran berpusat pada murid dengan semangat Vinsensian', gambar: IMG.belajar, cta: 'Kenali Program Kami', link: 'profil.html', aktif: 'Ya', urutan: 2 },
      { id: 'sl3', judul: 'Literasi & Teknologi untuk Masa Depan', subjudul: '2.873 koleksi buku, laboratorium IPA, dan lab komputer', gambar: IMG.perpus, cta: 'Jelajahi Fasilitas', link: 'fasilitas.html', aktif: 'Ya', urutan: 3 }
    ],
    pengaturan: [settings]
  };

  window.MASTER = {
    PROGRAMS, JALUR, IMG,
    STATUS_LABEL: {
      draft: 'Draft', submitted: 'Menunggu Verifikasi', verified: 'Berkas Terverifikasi',
      rejected: 'Berkas Ditolak', accepted: 'Diterima', waiting: 'Cadangan',
      not_accepted: 'Tidak Diterima', reregistered: 'Daftar Ulang Selesai'
    }
  };

  window.seedDatabase = function () {
    const tables = {};
    Object.keys(STATIC).forEach(k => { tables[k] = JSON.parse(JSON.stringify(STATIC[k])); });
    return { version: window.CONFIG.DEMO_SEED_VERSION, tables, createdAt: new Date().toISOString() };
  };
})();
