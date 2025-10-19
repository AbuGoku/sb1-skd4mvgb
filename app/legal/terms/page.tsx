import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

export const metadata = {
  title: 'Terms of Service — UbookVan',
  description: 'Terms of service for UbookVan',
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <Link href="/">
          <Button variant="ghost" className="mb-8 -ml-2">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to home
          </Button>
        </Link>

        <h1 className="text-4xl font-bold mb-8">Terms of Service</h1>

        <div className="prose prose-invert max-w-none space-y-6 text-muted-foreground">
          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-3">Acceptance of Terms</h2>
            <p>
              By using UbookVan's services, you agree to these terms. If you do not agree, please do not use our service.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-3">Service Description</h2>
            <p>
              UbookVan provides a booking platform connecting customers with professional van drivers for moving services across England. We facilitate bookings but do not directly provide transportation services.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-3">Booking and Payment</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>All bookings are subject to driver availability</li>
              <li>Prices are calculated based on distance, time, and service requirements</li>
              <li>Payment terms will be confirmed when your booking is accepted</li>
              <li>Cancellations made less than 24 hours before scheduled time may incur fees</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-3">Your Responsibilities</h2>
            <p>You agree to:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Provide accurate pickup and dropoff information</li>
              <li>Be present at the scheduled time</li>
              <li>Ensure items are properly packed and ready for transport</li>
              <li>Inform us of any special requirements or hazardous materials</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-3">Liability</h2>
            <p>
              All services are provided by fully insured drivers. Standard insurance covers loss or damage during transit. For high-value items, please inform us in advance to arrange additional coverage.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-3">Cancellation Policy</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>Free cancellation: 24+ hours before scheduled time</li>
              <li>Late cancellation: Less than 24 hours may incur a fee</li>
              <li>No-show: Full charge may apply</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-3">Modifications</h2>
            <p>
              We reserve the right to modify these terms at any time. Continued use of our service after changes constitutes acceptance of new terms.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-3">Contact</h2>
            <p>
              For questions about these terms, contact us at legal@ubookvan.com.
            </p>
          </section>

          <p className="text-sm pt-8 border-t border-border">
            Last updated: {new Date().toLocaleDateString('en-GB', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>
      </div>
    </div>
  );
}
