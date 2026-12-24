import type { Client } from "./types";

/**
 * Urutan daftar dipakai di desktop. `primaryRank` menentukan logo yang tampil lebih dulu
 * di layar kecil: 12 di tablet, 9 di smartphone.
 */
export const clients = [
  {
    name: "Oxley Convention City",
    logo: { src: "/images/clients/oxley-convention-city.png", width: 241, height: 220 },
    primaryRank: 6,
  },
  {
    name: "Panbil Group",
    logo: { src: "/images/clients/panbil-group.png", width: 356, height: 220 },
    primaryRank: 3,
  },
  {
    name: "Provinsi Kepulauan Riau",
    logo: { src: "/images/clients/provinsi-kepulauan-riau.png", width: 174, height: 220 },
    primaryRank: 10,
  },
  {
    name: "BP2RD Kepulauan Riau",
    logo: { src: "/images/clients/bp2rd-kepulauan-riau.png", width: 347, height: 127 },
    primaryRank: 1,
  },
  {
    name: "Alto",
    logo: { src: "/images/clients/alto.png", width: 332, height: 220 },
    primaryRank: 4,
  },
  {
    name: "Politeknik Negeri Batam",
    logo: { src: "/images/clients/politeknik-negeri-batam.png", width: 380, height: 155 },
    primaryRank: 2,
  },
  {
    name: "MHS",
    logo: { src: "/images/clients/mhs.png", width: 142, height: 220 },
    primaryRank: 11,
  },
  {
    name: "Planet Holiday Hotel & Residence",
    logo: { src: "/images/clients/planet-holiday-hotel-residence.png", width: 301, height: 220 },
    primaryRank: 5,
  },
  {
    name: "PT Nusantara Indo Logistik Batam",
    logo: { src: "/images/clients/pt-nusantara-indo-logistik-batam.png", width: 220, height: 220 },
    primaryRank: 12,
  },
  {
    name: "PT Perkasa Beton Batam",
    logo: { src: "/images/clients/pt-perkasa-beton-batam.png", width: 318, height: 220 },
  },
  {
    name: "Dunia Kucing",
    logo: { src: "/images/clients/dunia-kucing.png", width: 234, height: 220 },
  },
  {
    name: "BMK Group",
    logo: { src: "/images/clients/bmk-group.png", width: 242, height: 220 },
    primaryRank: 8,
  },
  {
    name: "Food Trav'ling",
    logo: { src: "/images/clients/food-trav-ling.png", width: 221, height: 220 },
  },
  {
    name: "Winner Group",
    logo: { src: "/images/clients/winner-group.png", width: 318, height: 220 },
    primaryRank: 7,
  },
  {
    name: "Winner Mangrove Millennium",
    logo: { src: "/images/clients/winner-mangrove-millennium.png", width: 380, height: 122 },
  },
  {
    name: "Winner Gosyen Park",
    logo: { src: "/images/clients/winner-gosyen-park.png", width: 380, height: 204 },
  },
  {
    name: "Djavino Group",
    logo: { src: "/images/clients/djavino-group.png", width: 304, height: 220 },
  },
  {
    name: "Djavino Residence II",
    logo: { src: "/images/clients/djavino-residence-ii.png", width: 380, height: 123 },
  },
  {
    name: "Batam Publisher",
    logo: { src: "/images/clients/batam-publisher.png", width: 208, height: 220 },
  },
  {
    name: "Alvara Resort",
    logo: { src: "/images/clients/alvara-resort.png", width: 380, height: 212 },
    primaryRank: 9,
  },
  { name: "WF", logo: { src: "/images/clients/wf.png", width: 220, height: 220 } },
  {
    name: "Woodland Harmoni Residence",
    logo: { src: "/images/clients/woodland-harmoni-residence.png", width: 218, height: 220 },
  },
  {
    name: "PT Grand Wie Sukses Properti",
    logo: { src: "/images/clients/pt-grand-wie-sukses-properti.png", width: 380, height: 125 },
  },
  {
    name: "PT Binar Tri Sakti",
    logo: { src: "/images/clients/pt-binar-tri-sakti.png", width: 268, height: 220 },
  },
] as const satisfies readonly Client[];
