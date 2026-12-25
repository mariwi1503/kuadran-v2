import * as source from "../id/service-pages";
import type { ServicePage } from "../types";
import { websitePackages } from "./packages";
import { aiService } from "./services";

const { desktop, web, mobile, custom } = source.servicePages;

export const servicePageTexts = {
  ...source.servicePageTexts,
  objectLabel: (name: string) => `3D illustration of ${name}`,
  signsTitle: (name: string) => `When ${name} is right for you`,
  productsTitle: "What we can build for you",
  sampleNote: "This list and the answers to the questions below are still samples.",
  faqTitle: (name: string) => `Questions about ${name}`,
  contactTitle: (name: string) => `Let's discuss your ${name}`,
} as const;

export const servicePages = {
  desktop: {
    title: "Desktop applications for work that can't stop",
    description:
      "Installed on office computers, fast to use all day, and still working when the internet is down.",
    signs: [
      "Your team works at the same computers every day",
      "The internet at your workplace is not always stable",
      "You use receipt printers, barcode scanners, or other devices",
      "Data needs to be stored on your own office server",
    ],
    strengths: {
      title: "Connected directly to your office equipment",
      illustrationLabel:
        "Cashier application on a monitor with a keyboard, receipt printer, and barcode scanner",
      items: [
        {
          title: "Keeps running without internet",
          description:
            "Data is stored on the computer or a local server, then synchronized once connected.",
        },
        {
          title: "Works with your devices",
          description: "Receipt printers, barcode scanners, scales, and cash drawers.",
        },
        {
          title: "Fast for heavy data entry",
          description: "Keyboard shortcuts speed up repetitive work.",
        },
        {
          title: "Access rights per user",
          description: "Everyone sees only the menus that belong to their job.",
        },
      ],
    },
    products: [
      { title: "Cashier and sales", description: "Fast transactions with printed receipts" },
      { title: "Accounting", description: "Journals, invoices, and financial reports" },
      { title: "Warehouse and stock", description: "Goods in, goods out, and stock counts" },
      { title: "Payroll", description: "Attendance, overtime, and payslips" },
      { title: "Vehicle showroom", description: "Unit stock, sales, and buyer data" },
      {
        title: "Document and label printing",
        description: "Letter formats, invoices, and barcodes",
      },
    ],
    caseStudy: {
      ...desktop.caseStudy,
      problem: "Unit sales and finance data was recorded in separate files by each department.",
      solution:
        "One desktop application for sales, unit stock, and finance, connected through the office server.",
    },
    faq: [
      {
        question: "Can it be used on several computers at once?",
        answer: "Yes. All computers connect to one office server, so the data is always the same.",
      },
      {
        question: "Is it only for Windows?",
        answer:
          "We usually build for Windows because it is the most widely used in offices. We discuss other operating systems during the consultation.",
      },
      {
        question: "Can a web or mobile application be added later?",
        answer:
          "Yes. Tell us about the plan from the start so we can prepare the data to be shared.",
      },
    ],
  },
  web: {
    title: "Web applications you can open from anywhere",
    description:
      "No installation. Your team, branches, and customers use the same system in a browser.",
    signs: [
      "You have more than one branch or work location",
      "Customers or residents need to access services themselves",
      "Your team uses many different devices",
      "You want to update the system without reinstalling it on every computer",
    ],
    strengths: {
      title: "One system that fits every screen",
      illustrationLabel: "The same page on a computer, a tablet, and a phone",
      items: [
        {
          title: "Adapts to the screen size",
          description: "Comfortable to use on computers, tablets, and phones.",
        },
        {
          title: "Updated all at once",
          description: "Changes apply immediately for every user.",
        },
        {
          title: "Access based on role",
          description: "Managers, staff, and customers see different pages.",
        },
        {
          title: "Connected to other services",
          description: "Payments, email, WhatsApp, or systems you already use.",
        },
      ],
    },
    products: [
      { title: "Report dashboards", description: "Key figures visible on one page" },
      { title: "Customer portals", description: "Orders, bills, and history" },
      { title: "Online public services", description: "Registration, file uploads, and queues" },
      { title: "Online stores", description: "Catalog, cart, and payment" },
      {
        title: "Company information systems",
        description: "Employee data, assets, and documents",
      },
      { title: "Bookings and schedules", description: "Reserve rooms, services, or staff" },
    ],
    caseStudy: {
      ...web.caseStudy,
      problem: "Residents had to come in and queue just to hand over documents.",
      solution: "An online service for entering data, uploading files, and taking a queue number.",
    },
    faq: [
      {
        question: "How is it different from an ordinary website?",
        answer: [
          "An ordinary website holds information to read. A web application is for getting work done: entering data, processing orders, or viewing reports. If you need a website to introduce your business, see ",
          { label: websitePackages.name, href: websitePackages.href },
          ".",
        ],
      },
      {
        question: "Can it be opened on a phone?",
        answer:
          "Yes. The layout adapts to phone screens. If you need notifications or offline work, a mobile application is a better fit.",
      },
      {
        question: "Where is the data stored?",
        answer:
          "On a cloud server or your own server. We help you choose based on your security needs and budget.",
      },
    ],
  },
  mobile: {
    title: "Mobile applications that stay in your customers' pockets",
    description: "For Android and iOS, from customer orders to tasks for your team in the field.",
    signs: [
      "Your customers use phones more often than computers",
      "Your team works in the field, not in the office",
      "You need location, camera, or notifications",
      "Orders often come from the same customers",
    ],
    strengths: {
      title: "Making full use of the phone",
      illustrationLabel:
        "Two phone screens: item scanning and a route, with a new task notification",
      items: [
        {
          title: "Instant notifications",
          description: "Orders, tasks, and reminders arrive right away.",
        },
        {
          title: "Location and maps",
          description: "Courier routes and team positions shown on a map.",
        },
        { title: "Camera and scanning", description: "Photo evidence, barcodes, and QR codes." },
        {
          title: "Keeps recording without a signal",
          description: "Data is sent automatically once the phone reconnects.",
        },
      ],
    },
    products: [
      { title: "Ordering", description: "Customers order and pay by themselves" },
      { title: "Courier tracking", description: "Delivery position and status" },
      { title: "Attendance", description: "Clock-ins with location and photo" },
      { title: "Membership", description: "Points, promotions, and purchase history" },
      { title: "Field inspection", description: "Checklists, photos, and reports" },
      { title: "Billing and payments", description: "Reminders and proof of payment" },
    ],
    caseStudy: {
      ...mobile.caseStudy,
      problem: "Customers called the office, then the office called couriers one by one.",
      solution: "A courier app for updating status, and tracking that customers can open.",
    },
    faq: [
      {
        question: "Android first, or iOS at the same time?",
        answer:
          "It depends on your users. If most of them use Android, starting there can save cost early on.",
      },
      {
        question: "Who takes care of the Play Store and App Store?",
        answer:
          "We help with the process until the application is published. The store accounts are best registered under your company's name.",
      },
      {
        question: "Do we need an admin page too?",
        answer:
          "Usually, yes. Admins manage orders, users, and reports through a connected web application.",
      },
    ],
  },
  custom: {
    title: "Applications shaped around the way you work",
    description:
      "For processes that ready-made applications don't fit. We start from your workflow, then build the system.",
    signs: [
      "Ready-made applications force your team to change how it works",
      "You use several applications that are not connected",
      "Your process has special rules or approvals",
      "Your needs will keep growing as the business does",
    ],
    strengths: {
      title: "It starts with the workflow, not a list of features",
      illustrationLabel: "Sample flow: request, budget check, approval, purchase, report",
      items: [
        {
          title: "Your rules, not the application's",
          description: "Approval stages and authority limits follow company policy.",
        },
        {
          title: "Bringing existing systems together",
          description: "Data from old applications stays in use and connected.",
        },
        {
          title: "Reports in your format",
          description: "Reports look the same as the ones your team already uses.",
        },
        {
          title: "Built in stages",
          description: "Start with the most urgent part, then grow from there.",
        },
      ],
    },
    products: [
      { title: "Delivery Management System", description: "Fleet and delivery management" },
      {
        title: "Electricity meter recording",
        description: "Meter data from the field to the office",
      },
      { title: "Massage and spa", description: "Reservations, therapists, and cashier" },
      { title: "Bill payment (PPOB)", description: "Phone credit, electricity, and bills" },
      { title: "Export and import", description: "Documents and goods status" },
      {
        title: "Your own process",
        description: "Tell us how it works and we'll map it out",
        isHighlighted: true,
      },
    ],
    caseStudy: {
      ...custom.caseStudy,
      problem: "Paper forms moved from desk to desk, and it was hard to know where they were.",
      solution: "A staged approval application that checks the budget and records every decision.",
    },
    faq: [
      {
        question: "Is it more expensive than a ready-made application?",
        answer:
          "The initial cost is usually higher. In return, you don't pay for features you don't use or change how your team works.",
      },
      {
        question: "Can we start with a small part?",
        answer:
          "Yes, and we often recommend it. The most urgent process is finished first, and other parts follow.",
      },
      {
        question: "What about the applications we already use?",
        answer:
          "We review them first. If they are still sound, we connect them. If not, we move the data to the new system.",
      },
      {
        question: "Can AI be added?",
        answer: [
          "Yes, for example to read documents or summarize reports. See examples on the ",
          { label: aiService.name, href: aiService.href },
          " page.",
        ],
      },
    ],
  },
  ai: {
    title: "Applications that help with your work",
    description: "We build AI-based applications, or add AI to the systems you already use.",
    signs: [
      "Your team answers the same questions over and over every day",
      "Invoices or forms are still copied into the system one by one",
      "Important information is scattered across many documents and hard to find",
      "You already have an application and want to add AI to it",
    ],
    strengths: {
      title: "AI helps, the decisions stay with you",
      illustrationLabel:
        "Sample conversation: staff ask whether stock is enough, and the assistant answers from the stock report",
      items: [
        {
          title: "Uses your business information",
          description: "Answers are drawn from the documents and data you choose.",
        },
        {
          title: "Results can be checked",
          description: "Important parts are reviewed by a person before they are used.",
        },
        {
          title: "Fits into your existing system",
          description: "Where the system allows it, your team doesn't need to switch applications.",
        },
        {
          title: "Limited data access",
          description: "You decide which data the AI may read.",
        },
      ],
    },
    products: [
      { title: "Customer chat assistant", description: "Answers from your business information" },
      { title: "Document reading", description: "Invoices, forms, and letters become data" },
      { title: "Internal document search", description: "Ask in everyday language" },
      { title: "Report summaries", description: "Long data becomes easy to read" },
      { title: "Message sorting", description: "Incoming messages grouped by type" },
      {
        title: "AI in your application",
        description: "Tell us about the work and we'll map it out",
        isHighlighted: true,
      },
    ],
    faq: [
      {
        question: "Are the AI's answers always correct?",
        answer:
          "Not always. That is why we decide together with you which parts the AI may handle and which parts are still checked by a person.",
      },
      {
        question: "What about the confidentiality of our data?",
        answer:
          "We discuss from the start which data may be used. If a third-party AI service is involved, we explain what data is sent there before you agree to it.",
      },
      {
        question: "Can AI be added to an existing application?",
        answer:
          "Often, yes. We review the application first, then present the options that make the most sense.",
      },
      {
        question: "Are there recurring costs?",
        answer:
          "Usually, yes, because AI services are generally charged by usage. We give you an estimate before work begins.",
      },
    ],
  },
} as const satisfies Record<keyof typeof source.servicePages, ServicePage>;
