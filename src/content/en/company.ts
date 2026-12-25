import { director as directorSource } from "../id/company";
import type { Director, Result } from "../types";

export const companyStats = [
  { value: "80+", label: "companies, customers, and partners rely on our applications" },
  { value: "5", label: "major Indonesian cities served by our development team" },
  { value: "3", label: "countries we serve: Indonesia, Singapore, and Malaysia" },
] as const satisfies readonly Result[];

export const director = directorSource satisfies Director;
