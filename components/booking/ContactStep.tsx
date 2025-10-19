'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { ArrowRight, User, Mail, Phone, AlertCircle } from 'lucide-react';
import { validateEmail, validateUKPhone, formatUKPhone } from '@/lib/validation';

interface ContactStepProps {
  initialName?: string;
  initialEmail?: string;
  initialPhone?: string;
  onComplete: (name: string, email: string, phone: string) => void;
}

export function ContactStep({
  initialName = '',
  initialEmail = '',
  initialPhone = '',
  onComplete,
}: ContactStepProps) {
  const [name, setName] = useState(initialName);
  const [email, setEmail] = useState(initialEmail);
  const [phone, setPhone] = useState(initialPhone);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!name.trim()) {
      newErrors.name = 'Please enter your name';
    }

    if (!email.trim()) {
      newErrors.email = 'Please enter your email';
    } else if (!validateEmail(email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!phone.trim()) {
      newErrors.phone = 'Please enter your phone number';
    } else if (!validateUKPhone(phone)) {
      newErrors.phone = 'Please enter a valid UK phone number (e.g., 07123456789)';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleContinue = () => {
    if (validate()) {
      const formattedPhone = formatUKPhone(phone);
      onComplete(name.trim(), email.trim(), formattedPhone);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-6"
    >
      <div>
        <h2 className="text-3xl font-semibold mb-2">Contact details</h2>
        <p className="text-muted-foreground">
          How can we reach you?
        </p>
      </div>

      <div className="space-y-5">
        <div>
          <Label htmlFor="name" className="flex items-center gap-2">
            <User className="w-4 h-4" />
            Full name
          </Label>
          <Input
            id="name"
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) setErrors({ ...errors, name: '' });
            }}
            placeholder="John Smith"
            className="mt-2"
          />
          {errors.name && (
            <p className="text-sm text-destructive mt-1 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" />
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <Label htmlFor="email" className="flex items-center gap-2">
            <Mail className="w-4 h-4" />
            Email
          </Label>
          <Input
            id="email"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) setErrors({ ...errors, email: '' });
            }}
            placeholder="john@example.com"
            className="mt-2"
          />
          {errors.email && (
            <p className="text-sm text-destructive mt-1 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" />
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <Label htmlFor="phone" className="flex items-center gap-2">
            <Phone className="w-4 h-4" />
            Phone
          </Label>
          <Input
            id="phone"
            type="tel"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              if (errors.phone) setErrors({ ...errors, phone: '' });
            }}
            placeholder="07123456789"
            className="mt-2"
          />
          {errors.phone && (
            <p className="text-sm text-destructive mt-1 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" />
              {errors.phone}
            </p>
          )}
          <p className="text-xs text-muted-foreground mt-1">
            UK format: 07123456789 or +447123456789
          </p>
        </div>
      </div>

      <Alert>
        <AlertDescription className="text-sm">
          Your details will only be used to confirm your booking and contact you about your move.
        </AlertDescription>
      </Alert>

      <Button onClick={handleContinue} size="lg" className="w-full">
        Continue
        <ArrowRight className="w-5 h-5 ml-2" />
      </Button>
    </motion.div>
  );
}
