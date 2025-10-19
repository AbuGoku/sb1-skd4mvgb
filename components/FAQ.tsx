'use client';

import { motion } from 'framer-motion';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqs = [
  {
    question: 'Where do you operate?',
    answer: 'We currently operate across England, covering major cities and towns. Simply enter your postcodes during booking to confirm coverage.',
  },
  {
    question: 'How is pricing calculated?',
    answer: 'Pricing is based on distance, time, and the size of your move. You\'ll receive a transparent quote before confirming your booking — no hidden fees.',
  },
  {
    question: 'Can I cancel or reschedule?',
    answer: 'Yes, you can cancel or reschedule your booking up to 24 hours before your scheduled time at no charge. Contact us as soon as possible if plans change.',
  },
  {
    question: 'What\'s included in the service?',
    answer: 'Every booking includes a professional driver, fully insured van, and loading assistance. Fuel and standard insurance are covered — you just pay for the service.',
  },
  {
    question: 'How quickly can I get a van?',
    answer: 'We offer ASAP bookings subject to availability. For guaranteed service, we recommend booking at least 24 hours in advance.',
  },
];

export function FAQ() {
  return (
    <section className="py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold mb-4">Frequently asked questions</h2>
          <p className="text-lg text-muted-foreground">
            Everything you need to know
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-card border border-border rounded-lg px-6"
              >
                <AccordionTrigger className="text-left hover:no-underline py-5">
                  <span className="font-semibold">{faq.question}</span>
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-5 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
