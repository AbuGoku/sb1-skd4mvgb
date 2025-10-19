'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { CheckCircle, Home } from 'lucide-react';
import { motion } from 'framer-motion';

export default function SuccessPage() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="max-w-md w-full text-center"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
          className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/20 mb-6"
        >
          <CheckCircle className="w-10 h-10 text-primary" />
        </motion.div>

        <h1 className="text-4xl font-bold mb-4">Booking received!</h1>

        <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
          Thank you for your booking. We'll review your details and be in touch shortly to confirm your move.
        </p>

        <div className="space-y-3">
          <p className="text-sm text-muted-foreground">
            You'll receive a confirmation email within the next hour.
          </p>

          <Link href="/">
            <Button size="lg" className="w-full">
              <Home className="w-5 h-5 mr-2" />
              Back to home
            </Button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
