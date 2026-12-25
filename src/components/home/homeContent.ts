import { siteConfig } from "@/lib/config";

export const homeWhatsappUrl = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(
  "Hi Sai, I want to talk about a problem in my business: ",
)}`;

export const discoveryCallUrl = "https://cal.com/saikumarlabs/discovery-call?theme=light";

/** An illustration of how a diagnosis works, not a real client. */
export const sampleDiagnosis = [
  { label: "You tell us", text: "“We get enquiries, but very few become customers.”" },
  { label: "We check", text: "Where enquiries arrive, who replies, and how long the reply takes." },
  { label: "We find", text: "Messages sent in the evening wait until the next morning." },
  { label: "We build", text: "A WhatsApp assistant that replies at night and alerts you to serious buyers." },
];

export const problems = [
  {
    problem: "People can't find us, or our website brings no calls",
    fix: "A fast website that explains what you do and makes it easy to contact you.",
    service: "Websites",
    href: "/services/websites",
  },
  {
    problem: "We reply late and lose the customer",
    fix: "An AI agent on WhatsApp that answers, books and passes the chat to your team.",
    service: "AI agents",
    href: "/services/ai-automation",
  },
  {
    problem: "My staff answer the same questions all day",
    fix: "A chatbot that answers from your own documents, price lists and policies.",
    service: "AI chatbots",
    href: "/services/ai-automation",
  },
  {
    problem: "We copy data between Excel, WhatsApp and email",
    fix: "Automation that moves the data, sends the reminders and tells you when something fails.",
    service: "Automation",
    href: "/services/ai-automation",
  },
  {
    problem: "No ready-made software fits how we work",
    fix: "A web app or internal tool built around your process.",
    service: "Custom software",
    href: "/services/custom-software",
  },
];

/** Sample chat. It follows the rules of the demo clinic workflow, not a real patient. */
export const sampleChat = [
  { from: "customer", text: "Hi, can I come for teeth cleaning on Saturday?", time: "9:12 PM" },
  { from: "assistant", text: "Hi Meera, yes. We are open 10 AM to 6 PM on Saturday. What time suits you?", time: "9:12 PM" },
  { from: "customer", text: "11 in the morning", time: "9:13 PM" },
  {
    from: "assistant",
    text: "11 AM is free, so I have booked your teeth cleaning for Saturday. You will get a reminder the day before.",
    time: "9:13 PM",
  },
] as const;

export const exampleSteps = [
  {
    title: "It checks before it books",
    text: "The assistant looks at the clinic's calendar and takes the slot only if it is free.",
  },
  {
    title: "It reminds the patient",
    text: "A WhatsApp reminder goes out the day before, and the patient can reply to change the time.",
  },
  {
    title: "It knows when to stop",
    text: "It never gives medical advice. Someone who describes an emergency is told to call the clinic.",
  },
];

export const steps = [
  {
    title: "Diagnose",
    text: "A 30-minute call about how work happens today and where it gets stuck.",
  },
  {
    title: "Recommend",
    text: "We tell you what to fix first and what it costs. If a simple change will do, we say that instead of selling you software.",
  },
  {
    title: "Build",
    text: "You see it working on a test version and ask for changes before your customers use it.",
  },
  {
    title: "Launch",
    text: "It goes live on your own accounts, and we show your team how to use it.",
  },
  {
    title: "Look after it",
    text: "On a monthly plan, we fix what breaks and make changes as your business changes.",
  },
];

export const faqs = [
  {
    q: "I don't know what I need. Can I still message you?",
    a: "Yes. Describe the problem in your own words, in English, Telugu or Hindi. Working out what you need is the first step.",
  },
  {
    q: "Which businesses do you work with?",
    a: "Any business with a problem that a website, software or automation can fix. Clinics, coaching institutes, real estate agents, gyms and salons are good examples.",
  },
  {
    q: "Do I need AI?",
    a: "Not always. A clear website or a simple automation is often enough, and it costs less to run. We recommend AI when customers write in their own words and need an answer.",
  },
  {
    q: "How long does it take?",
    a: "Most websites and automations take 1 to 2 weeks. Custom software takes longer, and you get a timeline before we start.",
  },
  {
    q: "Who owns what you build?",
    a: "You do. We hand over the code and workflows, and set them up on accounts in your name.",
  },
];
