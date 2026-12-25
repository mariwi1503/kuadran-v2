import { aboutHeroImage as heroImageSource, companyDetails as detailsSource } from "../id/about";
import type { DetailItem, Feature, ImageAsset } from "../types";
import { site } from "./site";

const [, , , businessNumber, certificate] = detailsSource.items;

export const aboutHero = {
  title: "From Batam, for businesses that keep growing",
  description:
    "Kuadran Teknologi is a software house and IT consultant serving clients in Indonesia, Singapore, and Malaysia.",
  objectLabel: "3D map of Indonesia with a marker on Batam",
} as const;

export const aboutHeroImage = heroImageSource satisfies ImageAsset;

export const aboutDirector = {
  title: "A message from our director",
  message: [
    "We are a software development company from Batam. Our clients are mainly in Batam, Singapore, and Malaysia, and we welcome clients from other parts of Indonesia.",
    "Every company expects the best from the systems and technology it uses. That is why we commit our best resources, so your technology investment is one to be proud of.",
  ],
} as const;

export const visionMission = [
  {
    title: "Vision",
    description:
      "To be a professional provider of software development services and products, for better enterprise application systems.",
  },
  {
    title: "Mission",
    description: "To help customers grow their business through an integrated software experience.",
  },
] as const satisfies readonly Feature[];

export const aboutValues = {
  title: "How we help our customers",
  items: [
    {
      title: "Create",
      description: "Technology solutions that help your company work better.",
    },
    {
      title: "Design",
      description: "Concepts that apply new technology to real problems.",
    },
    {
      title: "Connect",
      description: "People and technology, so problems are solved together.",
    },
  ],
} as const satisfies { title: string; items: readonly Feature[] };

export const aboutTeam = {
  title: "The team behind your application",
  description: "Each area is handled by a team with its own expertise.",
  board: "Board of directors",
  lead: "Software solutions",
  divisions: ["Business, research, and development", "HR and corporate support", "Finance"],
  units: ["Enterprise software", "Web solutions", "Mobile app solutions", "Customer relations"],
} as const;

export const companyDetails = {
  title: "Company details",
  items: [
    { label: "Legal name", value: site.legalName },
    { label: "Field", value: "Software development and IT consulting" },
    { label: "Address", value: site.address.join(" ") },
    {
      ...businessNumber,
      label: "Business number (NIB)",
      value: "Business Identification Number, awaiting data",
    },
    {
      ...certificate,
      label: "Certificates",
      value: "Company or team certificates, awaiting data",
    },
  ],
} as const satisfies { title: string; items: readonly DetailItem[] };
