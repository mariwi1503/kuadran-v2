export const illustrations = {
  recommendation: {
    title: "Our recommendation",
    priorities: ["Start with stock", "Then sales", "Keep the current app"],
    budget: "Estimated budget",
    phases: ["Phase 1", "Phase 2", "Phase 3"],
  },
  desktop: { title: "Cashier", total: "Total", pay: "Pay" },
  mobile: {
    scan: "Scan item",
    save: "Save",
    route: "Today's route",
    notification: "New task received",
  },
  ai: {
    title: "Assistant",
    question: "Is stock enough?",
    answer: "Enough for 6 days",
    source: "Source: Stock report",
    report: "Stock report",
  },
} as const;
