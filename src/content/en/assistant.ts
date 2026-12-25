import { formatPrice } from "@/lib/format-price";
import { assistant as source, assistantMenu } from "../id/assistant";
import type { AssistantTopicId } from "../id/assistant";
import type { AssistantTopic } from "../types";
import { websitePackages } from "./packages";
import { aiService, consultation, quadrantServices } from "./services";
import { site } from "./site";

const [desktop, web, mobile, custom] = quadrantServices;

const toLink = ({ name, href }: { name: string; href: string }) => ({ label: name, href });

export { assistantMenu };

export const assistant = {
  ...source,
  name: "Ask Kuadran",
  bubble: "Hello! Can we help you?",
  note: "Automatic answers",
  greeting: "Hello! This is Kuadran Teknologi's automated assistant.",
  logLabel: "Conversation",
  optionsLabel: "Question options",
  userLabel: "You:",
  closeLabel: "Close",
  menuLabel: "Main menu",
  adminLabel: "Chat with us",
  adminAction: "Ask us on WhatsApp",
  adminMessage: "Hello Kuadran, I have a question.",
  adminMessageAbout: 'Hello Kuadran, I\'d like to know more about "{question}"',
} as const;

export const assistantTopics: Record<AssistantTopicId, AssistantTopic<AssistantTopicId>> = {
  about: {
    question: "What is Kuadran Teknologi?",
    answer: [
      "Kuadran Teknologi is a software house and IT consultant in Batam. We serve clients in Indonesia, Singapore, and Malaysia.",
      ["Read more at ", site.nav.about, "."],
    ],
    next: ["services", "portfolio", "contact", "other"],
  },
  services: {
    question: "What services do you offer?",
    answer: [
      [
        "We build ",
        toLink(desktop),
        ", ",
        toLink(web),
        ", ",
        toLink(mobile),
        ", ",
        toLink(custom),
        ", and ",
        toLink(aiService),
        ".",
      ],
      ["We also offer ", toLink(consultation), " and ", toLink(websitePackages), "."],
    ],
    next: ["choose", "ai", "existingApp", "appPrice", "other"],
  },
  choose: {
    question: "I don't know which one to choose",
    answer: [
      "Just start from the problem. We'll help you map out what system you need and where to begin.",
      ["There is a short guide at ", toLink(consultation), "."],
    ],
    needsAdmin: true,
    next: ["process", "appPrice", "duration", "other"],
  },
  ai: {
    question: "Can you build an application with AI?",
    answer: [
      "Yes. We build AI-based applications, or add AI to the systems you already use.",
      ["See examples on the ", toLink(aiService), " page."],
    ],
    next: ["existingApp", "appPrice", "process", "other"],
  },
  existingApp: {
    question: "What about our old application?",
    answer: [
      "We review it first. If it is still sound, we connect it. If not, we move the data to the new system.",
    ],
    needsAdmin: true,
    next: ["process", "appPrice", "ai", "other"],
  },
  appPrice: {
    question: "How much does an application cost?",
    answer: [
      "It depends on the features and workflow, so there is no single price for everyone.",
      "Tell us what you need. The consultation is free, and we'll outline the cost with no obligation to continue.",
    ],
    needsAdmin: true,
    next: ["duration", "websitePrice", "process", "other"],
  },
  websitePrice: {
    question: "How much does a website cost?",
    answer: [
      `From ${formatPrice(websitePackages.startingPrice, "en")}, ${websitePackages.offer}.`,
      ["Compare what each package includes at ", toLink(websitePackages), "."],
    ],
    next: ["renewal", "appPrice", "other"],
  },
  renewal: {
    question: "Are there costs after the first year?",
    answer: [
      "Yes, for renewing the domain and hosting every year. The development cost is paid only once.",
      "Please ask our team for the amount.",
    ],
    needsAdmin: true,
    next: ["websitePrice", "contact", "other"],
  },
  process: {
    question: "How does the process work?",
    answer: [
      "There are six steps: consultation, requirements analysis, design, development, testing, then launch and support.",
    ],
    next: ["duration", "appPrice", "portfolio", "other"],
  },
  duration: {
    question: "How long does it take?",
    answer: [
      "It depends on the size of the application. We give you a time estimate once the needs are clear.",
    ],
    needsAdmin: true,
    next: ["process", "appPrice", "other"],
  },
  portfolio: {
    question: "Do you have examples of your work?",
    answer: [["Yes, see them on the ", site.nav.portfolio, " page."]],
    next: ["services", "process", "other"],
  },
  contact: {
    question: "Contact and office address",
    answer: [
      `Our office is at ${site.address.join(" ")}.`,
      [
        "Email ",
        { label: site.email, href: `mailto:${site.email}` },
        `, call center ${site.callCenter}, or WhatsApp ${site.whatsapp}.`,
      ],
    ],
    needsAdmin: true,
    next: ["about", "services", "other"],
  },
  other: {
    question: "My question isn't here",
    answer: ["Please ask our team directly on WhatsApp."],
    needsAdmin: true,
    next: assistantMenu.filter((topic) => topic !== "other"),
  },
};
