'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export function CTASection() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-br from-primary/20 to-accent/10 border border-primary/30 rounded-2xl p-12 text-center"
        >
          <h2 className="text-4xl font-bold mb-4">
            Ready to book your move?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Get started now and have a professional driver with a van at your location when you need it.
          </p>

          <Link href="/book">
            <Button size="lg" className="text-lg px-10 py-7 shadow-xl shadow-primary/20">
              Book a van now
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
