/** Tulisan di dalam gambar. Tempatnya sempit, jadi usahakan tetap pendek. */
export const illustrations = {
  recommendation: {
    title: "Rekomendasi untuk Anda",
    priorities: ["Mulai dari stok", "Lalu penjualan", "Aplikasi lama dipakai"],
    budget: "Perkiraan anggaran",
    phases: ["Tahap 1", "Tahap 2", "Tahap 3"],
  },
  desktop: { title: "Kasir", total: "Total", pay: "Bayar" },
  mobile: {
    scan: "Pindai barang",
    save: "Simpan",
    route: "Rute hari ini",
    notification: "Tugas baru masuk",
  },
  custom: {
    request: { title: "Permintaan", note: "diisi oleh staf" },
    budget: { title: "Cek anggaran", note: "otomatis oleh sistem" },
    approval: { title: "Persetujuan", note: "oleh manajer" },
    purchase: { title: "Pembelian", note: "diteruskan ke vendor" },
    report: { title: "Laporan", note: "tercatat otomatis" },
  },
  ai: {
    title: "Asisten",
    question: "Apakah stok cukup?",
    answer: "Cukup untuk 6 hari",
    source: "Sumber: Laporan stok",
    report: "Laporan stok",
  },
} as const;
