'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Calendar } from '@/components/ui/calendar';
import { ArrowRight, Clock, Calendar as CalendarIcon } from 'lucide-react';
import { format } from 'date-fns';

interface DateTimeStepProps {
  onComplete: (date: string, time: string, asap: boolean) => void;
}

export function DateTimeStep({ onComplete }: DateTimeStepProps) {
  const [selectedDate, setSelectedDate] = useState<Date>();
  const [selectedTime, setSelectedTime] = useState('');
  const [isAsap, setIsAsap] = useState(false);

  const timeSlots = generateTimeSlots();

  const handleContinue = () => {
    if (isAsap) {
      const now = new Date();
      onComplete(format(now, 'yyyy-MM-dd'), format(now, 'HH:mm'), true);
    } else if (selectedDate && selectedTime) {
      onComplete(format(selectedDate, 'yyyy-MM-dd'), selectedTime, false);
    }
  };

  const canContinue = isAsap || (selectedDate && selectedTime);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-6"
    >
      <div>
        <h2 className="text-3xl font-semibold mb-2">When do you need the van?</h2>
        <p className="text-muted-foreground">
          Choose a date and time for your move
        </p>
      </div>

      <div className="space-y-6">
        <Button
          variant={isAsap ? 'default' : 'outline'}
          onClick={() => setIsAsap(!isAsap)}
          className="w-full py-6 text-lg"
          size="lg"
        >
          <Clock className="w-5 h-5 mr-2" />
          ASAP (next available)
        </Button>

        {!isAsap && (
          <div className="space-y-6">
            <div>
              <Label className="flex items-center gap-2 mb-3">
                <CalendarIcon className="w-4 h-4" />
                Select date
              </Label>
              <div className="flex justify-center bg-card border border-border rounded-lg p-4">
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={setSelectedDate}
                  disabled={(date) => date < new Date()}
                  className="rounded-md"
                />
              </div>
            </div>

            {selectedDate && (
              <div>
                <Label className="flex items-center gap-2 mb-3">
                  <Clock className="w-4 h-4" />
                  Select time
                </Label>
                <div className="grid grid-cols-4 gap-2">
                  {timeSlots.map((slot) => (
                    <Button
                      key={slot}
                      variant={selectedTime === slot ? 'default' : 'outline'}
                      onClick={() => setSelectedTime(slot)}
                      className="py-3"
                    >
                      {slot}
                    </Button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      <Button
        onClick={handleContinue}
        disabled={!canContinue}
        size="lg"
        className="w-full"
      >
        Continue
        <ArrowRight className="w-5 h-5 ml-2" />
      </Button>
    </motion.div>
  );
}

function generateTimeSlots(): string[] {
  const slots: string[] = [];
  for (let hour = 8; hour < 20; hour++) {
    for (let minute = 0; minute < 60; minute += 30) {
      const time = `${hour.toString().padStart(2, '0')}:${minute
        .toString()
        .padStart(2, '0')}`;
      slots.push(time);
    }
  }
  return slots;
}
