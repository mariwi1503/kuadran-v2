import { createProjectFinder } from "../create-project-finder";
import { projects as source } from "../id/projects";
import type { Project } from "../types";

const [
  propertyReports,
  customerPortal,
  courierTracking,
  procurement,
  cafeCashier,
  onlineService,
  fieldAttendance,
  fleet,
  clinicWebsite,
  promoWebsite,
  retailIntegration,
] = source;

export const projects = [
  {
    ...propertyReports,
    client: "Property developer",
    title: "Monthly reports no longer wait for manual recaps",
    description: "Unit sales, unit stock, and finance go into one desktop application.",
    result: { value: "5 days to 1 day", label: "to prepare the monthly report" },
    image: { ...propertyReports.image, alt: "Sample financial report in a desktop application" },
  },
  {
    ...customerPortal,
    client: "Building materials distributor",
    title: "Customers check their own orders and bills",
    description: "A web portal for viewing order status, history, and payments.",
    result: { value: "50% fewer", label: "questions about order status" },
    image: { ...customerPortal.image, alt: "Orders and bills screen in the customer portal" },
  },
  {
    ...courierTracking,
    client: "Logistics company",
    title: "See where a delivery is without calling the courier",
    description: "A courier app for updating status, and tracking for customers.",
    result: { value: "60% fewer", label: "calls asking about delivery status" },
    image: {
      ...courierTracking.image,
      alt: "Sample courier and delivery tracking screens in a mobile app",
    },
  },
  {
    ...procurement,
    client: "Manufacturing company",
    title: "Procurement approvals no longer get stuck on a desk",
    description: "A staged approval flow that checks the budget automatically.",
    result: { value: "2 weeks to 3 days", label: "to approve a procurement request" },
    image: {
      ...procurement.image,
      alt: "Sample procurement approval screen in a custom application",
    },
  },
  {
    ...cafeCashier,
    client: "Café chain",
    title: "Closing the till every night is now faster",
    description: "Cashier, stock, and reports for every branch in one application.",
    result: { value: "30 minutes to 5 minutes", label: "to close the till at each branch" },
    image: { ...cafeCashier.image, alt: "Transaction screen in a cashier application" },
  },
  {
    ...onlineService,
    client: "Government agency",
    title: "Residents register from home, not at the counter",
    description: "An online service for entering data, uploading files, and taking a queue number.",
    result: { value: "3 out of 4", label: "registrations come in online" },
    image: { ...onlineService.image, alt: "Sample online service screen in a web application" },
  },
  {
    ...fieldAttendance,
    client: "Contractor",
    title: "Field attendance is recorded together with its location",
    description: "Clock in by phone at the project site, visible to the office right away.",
    result: { value: "2 days to 2 hours", label: "for the monthly attendance recap" },
    image: { ...fieldAttendance.image, alt: "Clock-in screen and team attendance list on a phone" },
  },
  {
    ...fleet,
    client: "Transport company",
    title: "Fleet schedules and routes arranged on one screen",
    description: "A system for managing trucks, routes, and daily delivery status.",
    result: { value: "25% more", label: "deliveries completed every day" },
    image: { ...fleet.image, alt: "Fleet map and today's deliveries screen" },
  },
  {
    ...clinicWebsite,
    client: "Clinic",
    title: "Patients find doctors' schedules without calling",
    description: "A company profile with schedules, services, and an appointment button.",
    result: { value: "Twice as many", label: "appointments made through the website" },
    image: { ...clinicWebsite.image, alt: "Sample clinic website" },
  },
  {
    ...promoWebsite,
    client: "Retail shop",
    title: "An opening promotion with a page of its own",
    description: "A one-page landing page connected directly to WhatsApp.",
    result: { value: "5 working days", label: "from order to going live" },
    image: { ...promoWebsite.image, alt: "Sample promotional landing page" },
  },
  {
    ...retailIntegration,
    client: "Retail company",
    title: "It turned out not everything had to be rebuilt",
    description: "Our review found the old systems still sound. They only needed connecting.",
    result: { value: "40% cheaper", label: "than the plan to rebuild" },
    image: { ...retailIntegration.image, alt: "Connected cashier and warehouse applications" },
  },
] as const satisfies readonly Project[];

export const getProject = createProjectFinder(projects);

export const caseSection = {
  title: "Case study",
  actionLabel: "See the full portfolio",
  sampleNote: "Sample data. Stories, figures, and images will be replaced with real projects.",
  problemLabel: "Problem",
  solutionLabel: "Solution",
} as const;
