import { notFound } from "next/navigation";

// Judul tab diperlukan di sini juga, karena browser memakai judul halaman ini setelah dimuat.
export { generateMetadata } from "../not-found";

/** Menangkap alamat yang tidak dikenal, supaya 404-nya tampil dalam bahasa alamat itu. */
export default function UnknownPage() {
  notFound();
}
