import { createProjectFinder } from "../create-project-finder";
import { projects as source } from "../id/projects";
import type { Project } from "../types";

const [
  oniqProperty,
  eSamsatKepri,
  ePendapatan,
  deliveryManagementSystem,
  kiepay,
  multistudi,
  siplaplus,
  gorent,
  getMove,
  megold,
  oniqAccounting,
  inventorySoftware,
  duniaKucing,
] = source;

export const projects = [
  {
    ...oniqProperty,
    client: "Kuadran product",
    description:
      "An integrated service for property developers. Property management, marketing, and business analysis in one cloud-based system.",
    image: {
      ...oniqProperty.image,
      alt: "Oniq Property on several laptops, with its product packaging",
    },
  },
  {
    ...eSamsatKepri,
    description:
      "Vehicle tax payments through virtual accounts, Bukalapak, Tokopedia, Alfamart, and Indomaret.",
    image: {
      ...eSamsatKepri.image,
      alt: "Menu and vehicle tax detail screens in the E-Samsat Kepri app",
    },
  },
  {
    ...ePendapatan,
    title: "E-Pendapatan, E-Monev, and E-Retribusi",
    description:
      "Revenue data, regional levies, and monitoring come straight from live transactions, so decisions can be made quickly.",
    image: { ...ePendapatan.image, alt: "Regional revenue applications on laptops and monitors" },
  },
  {
    ...deliveryManagementSystem,
    description:
      "Delivery orders connected to a mobile app, so every transaction is scheduled and monitored.",
    image: {
      ...deliveryManagementSystem.image,
      alt: "Delivery application on a laptop and two phones",
    },
  },
  {
    ...kiepay,
    description:
      "A payment app for Kienz members: phone credit, electricity, water, flight tickets, and train tickets.",
    image: { ...kiepay.image, alt: "Welcome, main menu, and payment screens in the Kiepay app" },
  },
  {
    ...multistudi,
    title: "Multistudi Academic System",
    description: "Management of new students, payments, and academic activities for the school.",
    image: { ...multistudi.image, alt: "School pages and the new student form on three monitors" },
  },
  {
    ...siplaplus,
    description:
      "Electricity and water meter readings by barcode scan. Bills reach tenants right away.",
    image: {
      ...siplaplus.image,
      alt: "Electricity usage, billing, and payment screens in the Siplaplus app",
    },
  },
  {
    ...gorent,
    description: "A marketplace for renting cars.",
    image: { ...gorent.image, alt: "Car search, chat, and booking screens in the Gorent app" },
  },
  {
    ...getMove,
    client: "Kuadran product",
    description:
      "A city courier service for senders and businesses, delivering directly to the destination.",
    image: {
      ...getMove.image,
      alt: "Courier booking and route tracking screens in the Get Move app",
    },
  },
  {
    ...megold,
    description:
      "Online gold buying and selling for the Bengkalis community, including installments and gold savings.",
    image: {
      ...megold.image,
      alt: "Balance, price chart, and gold purchase screens in the Megold app",
    },
  },
  {
    ...oniqAccounting,
    description:
      "An accounting application connected to the system the company already used, and extendable beyond finance.",
    image: { ...oniqAccounting.image, alt: "Accounting records on a laptop screen" },
  },
  {
    ...inventorySoftware,
    description:
      "From stock control to direct sales for manufacturing and retail. The data can also be opened online.",
    image: { ...inventorySoftware.image, alt: "Data list in a desktop application on a laptop" },
  },
  {
    ...duniaKucing,
    description: "A website with a creative, light, and elegant look.",
    image: { ...duniaKucing.image, alt: "Several pages of the Dunia Kucing website" },
  },
] as const satisfies readonly Project[];

export const getProject = createProjectFinder(projects);

export const caseSection = {
  title: "Case study",
  actionLabel: "See the full portfolio",
  needLabel: "Need",
  solutionLabel: "Solution",
} as const;
