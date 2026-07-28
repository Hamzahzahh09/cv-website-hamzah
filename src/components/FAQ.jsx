"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Briefcase,
  Laptop,
  MessageSquare,
  Globe,
} from "lucide-react";

const accordionItems = [
  {
    icon: Globe,
    value: "item-1",
    question: "Are you open to remote work?",
    answer:
      "Yes, absolutely! I have extensive experience working in remote and distributed teams across different timezones. I am comfortable with asynchronous communication and remote collaboration tools.",
  },
  {
    icon: Laptop,
    value: "item-2",
    question: "What is your primary tech stack?",
    answer:
      "My primary tech stack includes React, Next.js, and Vue.js for the frontend, and Node.js or Laravel for the backend. I'm also proficient with TypeScript, Tailwind CSS, PostgreSQL, and Docker.",
  },
  {
    icon: Briefcase,
    value: "item-3",
    question: "Are you available for freelance projects?",
    answer:
      "Yes, I am open to freelance opportunities depending on my current workload. If you have an exciting project, feel free to reach out and we can discuss the details and timeline.",
  },
  {
    icon: MessageSquare,
    value: "item-4",
    question: "How do we start a project together?",
    answer:
      "Simply send me an email or book a call through the button in the hero section. We'll start with a brief discussion to understand your requirements, followed by a proposal and project timeline.",
  },
];

export default function FAQ() {
  return (
    <section style={{ maxWidth: 1100, margin: '0 auto', padding: '60px 32px' }}>
      <hr className="divider" style={{ marginBottom: 48 }} />
      <div style={{ display: 'grid', gridTemplateColumns: '160px 1fr', gap: 40 }}>
        <div>
          <p className="section-label">FAQ</p>
        </div>
        
        <div className="w-full">
          <Accordion type="single" collapsible className="space-y-3">
            {accordionItems.map(({ icon: Icon, value, question, answer }) => (
              <AccordionItem
                key={value}
                value={value}
                className="group border border-white/10 rounded-md overflow-hidden transition-all duration-300 data-[state=open]:border-white/20"
              >
                <AccordionTrigger
                  className="flex items-center justify-between w-full px-5 py-4 bg-[#141414] text-left group-data-[state=open]:bg-[#1a1a1a] transition-colors hover:no-underline hover:bg-[#1a1a1a]"
                >
                  <div className="flex items-center gap-3 flex-1">
                    <Icon className="w-5 h-5 transition-colors duration-300 text-white/50 group-data-[state=open]:text-white" />
                    <span className="text-base font-medium text-white/80 group-data-[state=open]:text-white transition-colors">
                      {question}
                    </span>
                  </div>
                  {/* Radix UI Accordion wrapper adds the Chevron automatically in our wrapper */}
                </AccordionTrigger>

                <AccordionContent className="relative px-5 py-4 text-sm text-white/70 border-t border-white/10 before:absolute before:top-0 before:left-0 before:w-1 before:h-full before:bg-white/50 before:opacity-0 group-data-[state=open]:before:opacity-100 transition-all duration-300 bg-[#0f0f0f]">
                  <p className="leading-relaxed">{answer}</p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
