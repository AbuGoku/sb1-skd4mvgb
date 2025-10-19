'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { CheckCircle, ArrowRight } from 'lucide-react';

export default function ThankYouPage() {
  return (
    <div className="min-h-screen bg-[--color-surface] flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="max-w-md w-full text-center space-y-6"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
          className="flex justify-center"
        >
          <div className="w-20 h-20 rounded-full bg-gradient-accent flex items-center justify-center">
            <CheckCircle className="w-12 h-12 text-white" />
          </div>
        </motion.div>

        <div>
          <h1 className="text-4xl font-bold mb-3 text-[--color-text]">
            Thank you!
          </h1>
          <p className="text-xl text-[--color-muted]">
            We'll be in touch shortly
          </p>
        </div>

        <p className="text-[--color-muted]">
          We've received your details and will contact you to confirm your booking.
        </p>

        <div className="pt-4">
          <Link href="/">
            <Button
              size="lg"
              className="bg-gradient-accent text-white hover:shadow-lg transition-all"
            >
              Start a new booking
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
