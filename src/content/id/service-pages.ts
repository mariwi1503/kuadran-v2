import { websitePackages } from "./packages";
import type { ProjectSlug } from "./projects";
import type { appServices } from "./services";
import type { ServicePage } from "../types";

type AppServiceId = (typeof appServices)[number]["id"];

/** Teks yang sama di semua halaman layanan. Nama layanan disisipkan di dalamnya. */
export const servicePageTexts = {
  objectLabel: (name: string) => `Gambaran 3D ${name}`,
  signsTitle: (name: string) => `Kapan ${name} cocok untuk Anda`,
  productsTitle: "Yang bisa kami buatkan",
  /** Daftar kemampuan dan jawaban layanan belum dipastikan. Hapus isSample setelah disetujui. */
  isSample: true,
  sampleNote: "Daftar ini dan jawaban tanya jawab di bawah masih contoh.",
  faqTitle: (name: string) => `Pertanyaan tentang ${name}`,
  contactTitle: (name: string) => `Bahas ${name} Anda bersama kami`,
} as const;

export const servicePages = {
  desktop: {
    title: "Aplikasi desktop untuk pekerjaan yang tidak boleh berhenti",
    description:
      "Dipasang di komputer kantor, cepat dipakai seharian, dan tetap bisa bekerja saat internet terputus.",
    signs: [
      "Tim Anda bekerja di depan komputer yang sama setiap hari",
      "Internet di lokasi kerja tidak selalu stabil",
      "Anda memakai printer struk, pemindai barcode, atau alat lain",
      "Data perlu disimpan di server kantor sendiri",
    ],
    strengths: {
      title: "Terhubung langsung dengan alat di kantor Anda",
      illustrationLabel:
        "Aplikasi kasir di monitor dengan papan ketik, printer struk, dan pemindai barcode",
      items: [
        {
          title: "Tetap jalan tanpa internet",
          description:
            "Data tersimpan di komputer atau server lokal, lalu disamakan saat terhubung.",
        },
        {
          title: "Mengenali perangkat Anda",
          description: "Printer struk, pemindai barcode, timbangan, dan laci kasir.",
        },
        {
          title: "Cepat untuk input banyak",
          description: "Tombol pintas mempercepat pekerjaan yang berulang.",
        },
        {
          title: "Hak akses per pengguna",
          description: "Setiap orang hanya melihat menu yang menjadi tugasnya.",
        },
      ],
    },
    products: [
      { title: "Kasir dan penjualan", description: "Transaksi cepat dengan cetak struk" },
      { title: "Akuntansi", description: "Jurnal, tagihan, dan laporan keuangan" },
      { title: "Gudang dan stok", description: "Barang masuk, keluar, dan stok opname" },
      { title: "Penggajian", description: "Absensi, lembur, dan slip gaji" },
      { title: "Showroom kendaraan", description: "Stok unit, penjualan, dan data pembeli" },
      { title: "Cetak dokumen dan label", description: "Format surat, faktur, dan barcode" },
      { title: "Delivery Management System", description: "Pengaturan armada dan pengiriman" },
      { title: "Ekspor dan impor", description: "Dokumen dan status barang" },
      {
        title: "Proses khusus Anda",
        description: "Ceritakan alurnya, kami petakan",
        isHighlighted: true,
      },
    ],
    caseStudy: {
      slug: "delivery-management-system",
      need: "Pesanan pengiriman perlu terjadwal, dan semua transaksinya bisa dipantau.",
      solution:
        "Sistem pemesanan pengiriman di komputer kantor yang terhubung dengan aplikasi mobile.",
    },
    faq: [
      {
        question: "Bisakah dipakai di beberapa komputer sekaligus?",
        answer: "Bisa. Semua komputer terhubung ke satu server kantor, jadi datanya selalu sama.",
      },
      {
        question: "Apakah hanya untuk Windows?",
        answer:
          "Umumnya kami membuatnya untuk Windows, karena paling banyak dipakai di kantor. Kebutuhan sistem operasi lain kami bahas saat konsultasi.",
      },
      {
        question: "Bisakah nanti ditambah aplikasi web atau mobile?",
        answer:
          "Bisa. Sampaikan rencana itu sejak awal supaya datanya kami siapkan untuk dipakai bersama.",
      },
    ],
  },
  web: {
    title: "Aplikasi web yang bisa dibuka dari mana saja",
    description:
      "Tanpa instalasi. Tim, cabang, dan pelanggan Anda memakai sistem yang sama lewat browser.",
    signs: [
      "Anda punya lebih dari satu cabang atau lokasi kerja",
      "Pelanggan atau warga perlu mengakses layanan sendiri",
      "Tim memakai perangkat yang berbeda-beda",
      "Anda ingin memperbarui sistem tanpa memasang ulang di setiap komputer",
    ],
    strengths: {
      title: "Satu sistem yang pas di semua layar",
      illustrationLabel: "Tampilan yang sama di komputer, tablet, dan ponsel",
      items: [
        {
          title: "Menyesuaikan ukuran layar",
          description: "Nyaman dipakai di komputer, tablet, maupun ponsel.",
        },
        {
          title: "Diperbarui serentak",
          description: "Perubahan langsung berlaku untuk semua pengguna.",
        },
        {
          title: "Akses sesuai peran",
          description: "Pimpinan, staf, dan pelanggan melihat halaman yang berbeda.",
        },
        {
          title: "Terhubung dengan layanan lain",
          description: "Pembayaran, email, WhatsApp, atau sistem yang sudah Anda pakai.",
        },
      ],
    },
    products: [
      { title: "Dasbor laporan", description: "Angka penting terlihat dalam satu halaman" },
      { title: "Portal pelanggan", description: "Pesanan, tagihan, dan riwayat" },
      { title: "Layanan publik online", description: "Pendaftaran, unggah berkas, dan antrean" },
      { title: "Toko online", description: "Katalog, keranjang, dan pembayaran" },
      { title: "Sistem informasi perusahaan", description: "Data karyawan, aset, dan dokumen" },
      { title: "Pemesanan dan jadwal", description: "Reservasi ruang, layanan, atau tenaga" },
    ],
    caseStudy: {
      slug: "e-pendapatan",
      need: "Keputusan perlu diambil dengan cepat berdasarkan transaksi yang sedang berjalan.",
      solution:
        "Aplikasi web untuk data pendapatan, retribusi daerah, dan pemantauannya, langsung dari transaksi.",
    },
    faq: [
      {
        question: "Apa bedanya dengan website biasa?",
        answer: [
          "Website biasa berisi informasi untuk dibaca. Aplikasi web dipakai untuk bekerja: mengisi data, memproses pesanan, atau melihat laporan. Kalau yang Anda butuhkan website untuk memperkenalkan usaha, lihat ",
          { label: websitePackages.name, href: websitePackages.href },
          ".",
        ],
      },
      {
        question: "Apakah bisa dibuka di ponsel?",
        answer:
          "Bisa. Tampilannya menyesuaikan layar ponsel. Kalau butuh notifikasi atau kerja tanpa sinyal, aplikasi mobile lebih cocok.",
      },
      {
        question: "Di mana datanya disimpan?",
        answer:
          "Di server cloud atau server milik Anda. Kami bantu memilih sesuai kebutuhan keamanan dan anggaran.",
      },
    ],
  },
  mobile: {
    title: "Aplikasi mobile yang selalu ada di saku pelanggan",
    description: "Untuk Android dan iOS, dari pemesanan pelanggan sampai tugas tim di lapangan.",
    signs: [
      "Pelanggan Anda lebih sering memakai ponsel daripada komputer",
      "Tim bekerja di lapangan, bukan di kantor",
      "Anda membutuhkan lokasi, kamera, atau notifikasi",
      "Pesanan sering datang dari pelanggan yang sama",
    ],
    strengths: {
      title: "Memakai kemampuan ponsel sepenuhnya",
      illustrationLabel:
        "Dua layar ponsel: pemindaian barang dan rute, dengan notifikasi tugas baru",
      items: [
        {
          title: "Notifikasi langsung",
          description: "Pesanan, tugas, dan pengingat sampai saat itu juga.",
        },
        { title: "Lokasi dan peta", description: "Rute kurir dan posisi tim terlihat di peta." },
        { title: "Kamera dan pemindaian", description: "Foto bukti, barcode, dan kode QR." },
        {
          title: "Tetap mencatat tanpa sinyal",
          description: "Data dikirim otomatis saat ponsel terhubung lagi.",
        },
      ],
    },
    products: [
      { title: "Pemesanan", description: "Pelanggan memesan dan membayar sendiri" },
      { title: "Pelacakan kurir", description: "Posisi dan status kiriman" },
      { title: "Absensi", description: "Kehadiran dengan lokasi dan foto" },
      { title: "Keanggotaan", description: "Poin, promo, dan riwayat belanja" },
      { title: "Inspeksi lapangan", description: "Daftar periksa, foto, dan laporan" },
      { title: "Tagihan dan pembayaran", description: "Pengingat dan bukti bayar" },
      { title: "Pencatatan meter listrik", description: "Data meter dari lapangan ke kantor" },
      { title: "Pembayaran PPOB", description: "Pulsa, listrik, dan tagihan" },
      { title: "Massage dan spa", description: "Reservasi, terapis, dan kasir" },
    ],
    caseStudy: {
      slug: "e-samsat-kepri",
      need: "Pajak kendaraan perlu bisa dibayar lewat berbagai pilihan pembayaran.",
      solution:
        "Aplikasi mobile dengan pembayaran lewat virtual account, Bukalapak, Tokopedia, Alfamart, dan Indomaret.",
    },
    faq: [
      {
        question: "Android dulu, atau langsung bersama iOS?",
        answer:
          "Tergantung pengguna Anda. Kalau mayoritas memakai Android, memulai dari sana bisa menghemat biaya di awal.",
      },
      {
        question: "Siapa yang mengurus Play Store dan App Store?",
        answer:
          "Kami bantu prosesnya sampai aplikasi terbit. Akun tokonya sebaiknya atas nama perusahaan Anda.",
      },
      {
        question: "Apakah perlu halaman admin juga?",
        answer:
          "Biasanya ya. Admin mengatur pesanan, pengguna, dan laporan lewat aplikasi web yang terhubung.",
      },
    ],
  },
  ai: {
    title: "Aplikasi yang ikut membantu pekerjaan Anda",
    description:
      "Kami membangun aplikasi berbasis AI, atau menambahkan AI ke sistem yang sudah Anda pakai.",
    signs: [
      "Tim menjawab pertanyaan yang sama berulang kali setiap hari",
      "Isi faktur atau formulir masih disalin satu per satu ke sistem",
      "Informasi penting tersebar di banyak dokumen dan sulit dicari",
      "Anda sudah punya aplikasi dan ingin menambahkan AI ke dalamnya",
    ],
    strengths: {
      title: "AI membantu, keputusan tetap di tangan Anda",
      illustrationLabel:
        "Contoh percakapan: staf bertanya apakah stok cukup, lalu asisten menjawab dari laporan stok",
      items: [
        {
          title: "Memakai informasi usaha Anda",
          description: "Jawaban disusun dari dokumen dan data yang Anda pilih.",
        },
        {
          title: "Hasilnya bisa diperiksa",
          description: "Bagian yang penting ditinjau orang dulu sebelum dipakai.",
        },
        {
          title: "Masuk ke sistem yang ada",
          description: "Kalau sistemnya memungkinkan, tim tidak perlu berpindah aplikasi.",
        },
        {
          title: "Akses data dibatasi",
          description: "Anda menentukan data mana yang boleh dibaca AI.",
        },
      ],
    },
    products: [
      { title: "Asisten chat pelanggan", description: "Menjawab dari informasi usaha Anda" },
      { title: "Baca dokumen", description: "Faktur, formulir, dan surat menjadi data" },
      { title: "Pencarian dokumen internal", description: "Bertanya dengan bahasa sehari-hari" },
      { title: "Ringkasan laporan", description: "Data panjang menjadi mudah dibaca" },
      { title: "Pemilahan pesan", description: "Pesan masuk dikelompokkan menurut jenisnya" },
      {
        title: "AI di aplikasi Anda",
        description: "Ceritakan pekerjaannya, kami petakan",
        isHighlighted: true,
      },
    ],
    faq: [
      {
        question: "Apakah jawaban AI selalu benar?",
        answer:
          "Tidak selalu. Karena itu kami menentukan bersama Anda bagian mana yang boleh dikerjakan AI dan bagian mana yang tetap diperiksa orang.",
      },
      {
        question: "Bagaimana dengan kerahasiaan data kami?",
        answer:
          "Kami bahas sejak awal data apa yang boleh dipakai. Kalau memakai layanan AI dari pihak lain, kami jelaskan data apa yang dikirim ke sana sebelum Anda menyetujuinya.",
      },
      {
        question: "Bisakah AI ditambahkan ke aplikasi yang sudah ada?",
        answer:
          "Sering kali bisa. Kami periksa dulu aplikasinya, lalu menyampaikan pilihan yang paling masuk akal.",
      },
      {
        question: "Apakah ada biaya rutin?",
        answer:
          "Biasanya ada, karena layanan AI umumnya dihitung menurut pemakaian. Perkiraannya kami sampaikan sebelum pengerjaan dimulai.",
      },
    ],
  },
} as const satisfies Record<AppServiceId, ServicePage & { caseStudy?: { slug: ProjectSlug } }>;
