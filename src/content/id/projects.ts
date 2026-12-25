import { createProjectFinder } from "../create-project-finder";
import type { Project } from "../types";

const mockup = { width: 1400, height: 780 } as const;

/** Urutannya sama dengan urutan di halaman Portofolio. Proyek pertama tampil paling besar. */
export const projects = [
  {
    slug: "oniq-property",
    categories: ["desktop", "web", "mobile"],
    client: "Produk Kuadran",
    title: "Oniq Property",
    description:
      "Layanan terintegrasi untuk pengembang properti. Pengelolaan properti, pemasaran, dan analisis bisnis ada dalam satu sistem berbasis cloud.",
    image: {
      src: "/images/projects/oniq-property.jpg",
      alt: "Oniq Property di beberapa laptop, beserta kemasan produknya",
      ...mockup,
    },
  },
  {
    slug: "e-samsat-kepri",
    categories: ["mobile"],
    client: "BP2RD Kepulauan Riau",
    title: "E-Samsat Kepri",
    description:
      "Pembayaran pajak kendaraan lewat virtual account, Bukalapak, Tokopedia, Alfamart, dan Indomaret.",
    image: {
      src: "/images/projects/e-samsat-kepri.jpg",
      alt: "Layar menu dan rincian pajak kendaraan di aplikasi E-Samsat Kepri",
      ...mockup,
    },
  },
  {
    slug: "e-pendapatan",
    categories: ["web"],
    client: "BP2RD Kepulauan Riau",
    title: "E-Pendapatan, E-Monev, dan E-Retribusi",
    description:
      "Data pendapatan, retribusi daerah, dan pemantauannya tampil langsung dari transaksi, supaya keputusan bisa diambil dengan cepat.",
    image: {
      src: "/images/projects/e-pendapatan.jpg",
      alt: "Aplikasi pendapatan daerah di laptop dan monitor",
      ...mockup,
    },
  },
  {
    slug: "delivery-management-system",
    categories: ["desktop", "mobile"],
    client: "PT Perkasa Beton Batam",
    title: "Delivery Management System",
    description:
      "Pemesanan pengiriman yang terhubung dengan aplikasi mobile, sehingga semua transaksi terjadwal dan terpantau.",
    image: {
      src: "/images/projects/delivery-management-system.jpg",
      alt: "Aplikasi pengiriman di laptop dan dua ponsel",
      ...mockup,
    },
  },
  {
    slug: "kiepay",
    categories: ["mobile"],
    client: "PT Kienz Kapupon Internasional",
    title: "Kiepay",
    description:
      "Aplikasi pembayaran untuk anggota Kienz: pulsa, listrik, air, tiket pesawat, dan tiket kereta.",
    image: {
      src: "/images/projects/kiepay.jpg",
      alt: "Layar pembuka, menu utama, dan pembayaran di aplikasi Kiepay",
      ...mockup,
    },
  },
  {
    slug: "multistudi",
    categories: ["web"],
    client: "SMK Multistudi High School",
    title: "Sistem Akademik Multistudi",
    description: "Pengelolaan siswa baru, pembayaran, dan kegiatan akademik sekolah.",
    image: {
      src: "/images/projects/multistudi.jpg",
      alt: "Halaman sekolah dan formulir siswa baru di tiga monitor",
      ...mockup,
    },
  },
  {
    slug: "siplaplus",
    categories: ["mobile"],
    client: "Panbil Group",
    title: "Siplaplus",
    description:
      "Pencatatan meter listrik dan air dengan pindai barcode. Tagihannya langsung sampai ke penyewa.",
    image: {
      src: "/images/projects/siplaplus.jpg",
      alt: "Layar pemakaian listrik, tagihan, dan pembayaran di aplikasi Siplaplus",
      ...mockup,
    },
  },
  {
    slug: "gorent",
    categories: ["mobile"],
    client: "PT Global Rental",
    title: "Gorent",
    description: "Marketplace untuk menyewa mobil.",
    image: {
      src: "/images/projects/gorent.jpg",
      alt: "Layar pencarian mobil, percakapan, dan pemesanan di aplikasi Gorent",
      ...mockup,
    },
  },
  {
    slug: "get-move",
    categories: ["mobile"],
    client: "Produk Kuadran",
    title: "Get Move",
    description:
      "Layanan kurir dalam kota untuk pengirim dan pelaku usaha, dengan pengantaran langsung ke tujuan.",
    image: {
      src: "/images/projects/get-move.jpg",
      alt: "Layar pemesanan kurir dan pelacakan rute di aplikasi Get Move",
      ...mockup,
    },
  },
  {
    slug: "megold",
    categories: ["mobile"],
    client: "Mega Gold Bengkalis",
    title: "Megold",
    description:
      "Jual beli emas secara online untuk masyarakat Bengkalis, termasuk cicilan dan tabungan emas.",
    image: {
      src: "/images/projects/megold.jpg",
      alt: "Layar saldo, grafik harga, dan pembelian emas di aplikasi Megold",
      ...mockup,
    },
  },
  {
    slug: "oniq-accounting",
    categories: ["desktop"],
    client: "PT Perkasa Beton Batam",
    title: "Oniq Accounting",
    description:
      "Aplikasi akuntansi yang terhubung dengan sistem yang sudah dipakai perusahaan, dan bisa dikembangkan di luar keuangan.",
    image: {
      src: "/images/projects/oniq-accounting.jpg",
      alt: "Daftar data akuntansi di layar laptop",
      ...mockup,
    },
  },
  {
    slug: "inventory-software",
    categories: ["desktop"],
    client: "PT Kienz Kapupon Internasional",
    title: "Inventory Software",
    description:
      "Pengelolaan stok sampai penjualan langsung untuk manufaktur dan ritel. Datanya juga bisa dibuka secara online.",
    image: {
      src: "/images/projects/inventory-software.jpg",
      alt: "Daftar data di aplikasi desktop pada laptop",
      ...mockup,
    },
  },
  {
    slug: "dunia-kucing",
    categories: ["website"],
    client: "PT Dunia Hewan",
    title: "Dunia Kucing",
    description: "Website dengan tampilan kreatif, ringan, dan elegan.",
    image: {
      src: "/images/projects/dunia-kucing.jpg",
      alt: "Beberapa halaman website Dunia Kucing",
      ...mockup,
    },
  },
] as const satisfies readonly Project[];

export type ProjectSlug = (typeof projects)[number]["slug"];

export const getProject = createProjectFinder(projects);

/** Teks bagian "Contoh kasus" di Konsultasi IT dan halaman layanan. */
export const caseSection = {
  title: "Contoh kasus",
  actionLabel: "Lihat semua portofolio",
  needLabel: "Kebutuhan",
  solutionLabel: "Solusi",
} as const;
