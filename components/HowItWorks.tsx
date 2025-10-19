'use client';

import { motion } from 'framer-motion';
import { MapPin, Calendar, Truck } from 'lucide-react';

const steps = [
  {
    icon: MapPin,
    title: 'Enter your details',
    description: 'Tell us where to pick up and drop off, plus what you\'re moving.',
  },
  {
    icon: Calendar,
    title: 'Choose your time',
    description: 'Pick a date and time that works for you, or request ASAP.',
  },
  {
    icon: Truck,
    title: 'We handle the rest',
    description: 'A professional driver arrives with a van at your chosen time.',
  },
];

export function HowItWorks() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">How it works</h2>
          <p className="text-lg text-muted-foreground">
            Three simple steps to your move
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative"
            >
              <div className="bg-card border border-border rounded-xl p-8 h-full hover:border-primary/50 transition-colors">
                <div className="bg-primary/10 rounded-full w-14 h-14 flex items-center justify-center mb-6">
                  <step.icon className="w-7 h-7 text-primary" />
                </div>

                <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {step.description}
                </p>

                <div className="absolute -top-3 -right-3 bg-primary text-primary-foreground rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm">
                  {index + 1}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
