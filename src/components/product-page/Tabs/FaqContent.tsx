import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

type FaqItem = {
  question: string;
  answer: string;
};

const faqData: FaqItem[] = [
  {
    question: "What is the material of the jewelry piece?",
    answer:
      "Our jewelry pieces are crafted from high-quality resin materials, ensuring durability and beautiful appearance.",
  },
  {
    question: "What are the care instructions for the jewelry?",
    answer:
      "To maintain the beauty of your resin jewelry, avoid exposure to harsh chemicals, store in a cool dry place, and clean gently with a soft cloth.",
  },
  {
    question: "What is the design or pattern on the jewelry made of?",
    answer:
      "The designs are carefully crafted using premium resin materials and may include embedded elements, colors, and patterns for unique beauty.",
  },
  {
    question: "Is the jewelry suitable for all ages and genders?",
    answer:
      "Our jewelry collection is designed to be versatile and suitable for various styles and preferences across different age groups.",
  },
  {
    question: "What is the return policy for the jewelry?",
    answer:
      "We offer a 30-day return policy for unused items in original packaging. Contact us via WhatsApp for return instructions.",
  },
];

const FaqContent = () => {
  return (
    <section>
      <h3 className="text-xl sm:text-2xl font-bold text-black mb-5 sm:mb-6">
        Frequently asked questions
      </h3>
      <Accordion type="single" collapsible>
        {faqData.map((faq, idx) => (
          <AccordionItem key={idx} value={`item-${idx + 1}`}>
            <AccordionTrigger className="text-left">
              {faq.question}
            </AccordionTrigger>
            <AccordionContent>{faq.answer}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
};

export default FaqContent;
