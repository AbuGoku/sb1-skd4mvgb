'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Truck } from 'lucide-react';
import { motion } from 'framer-motion';

export function Header() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="border-b border-border bg-background/80 backdrop-blur-sm sticky top-0 z-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center gap-2 group">
            <Truck className="w-6 h-6 text-primary transition-transform group-hover:scale-110" />
            <span className="text-xl font-bold">UbookVan</span>
          </Link>

          <nav className="flex items-center gap-4">
            <Link href="/book">
              <Button size="lg" className="shadow-lg shadow-primary/20">
                Book a van
              </Button>
            </Link>
          </nav>
        </div>
      </div>
    </motion.header>
  );
}
