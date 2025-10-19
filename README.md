# UbookVan

A fast, modern, dark-theme marketing site + booking wizard for booking a man with a van anywhere in England.

## Features

- **Modern dark theme** with customizable CSS variables
- **Multi-step booking wizard** with 7 steps:
  1. Pickup address (postcode lookup with manual entry fallback)
  2. Dropoff address (postcode lookup with manual entry fallback)
  3. Distance calculation (haversine fallback)
  4. Date & time selection (with ASAP option)
  5. Items count & notes
  6. Contact details (with validation)
  7. Review & submit
- **State persistence** using sessionStorage
- **Smooth animations** with Framer Motion
- **England-only validation** for addresses
- **Webhook integration** with HMAC SHA-256 signatures
- **Fully responsive** mobile-first design
- **Accessibility** WCAG 2.1 AA compliant

## Tech Stack

- Next.js 13 (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion
- shadcn/ui components
- date-fns

## Getting Started

### Install dependencies

```bash
npm install
```

### Configure environment variables

Copy the `.env` file and update the values:

```bash
# Supabase (optional - for future features)
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# Webhook configuration
UBOOKVAN_WEBHOOK_URL=https://your-webhook-endpoint.com
UBOOKVAN_WEBHOOK_SECRET=your_webhook_secret_for_signatures

# Service providers (defaults to 'mock' for local dev)
ADDRESS_PROVIDER=mock
DISTANCE_PROVIDER=mock
```

### Run development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

### Build for production

```bash
npm run build
npm start
```

## Environment Variables

### Required for Production

- `UBOOKVAN_WEBHOOK_URL` - The endpoint where booking data will be POSTed
- `UBOOKVAN_WEBHOOK_SECRET` - Secret key for HMAC SHA-256 signature (optional but recommended)

### Optional

- `ADDRESS_PROVIDER` - Address lookup provider (default: "mock")
  - `mock` - Uses mock data for development
  - Future: Add real providers like Postcodes.io
- `DISTANCE_PROVIDER` - Distance calculation provider (default: "mock")
  - `mock` - Uses haversine formula for distance estimation
  - Future: Add routing APIs like OpenRouteService or Google Maps

## Webhook Payload

When a booking is submitted, the following JSON is POSTed to `UBOOKVAN_WEBHOOK_URL`:

```json
{
  "pickup": {
    "postcode": "SW1A 1AA",
    "address1": "10 Downing Street",
    "address2": "",
    "city": "London",
    "county": "Greater London",
    "lat": 51.5034,
    "lng": -0.1276
  },
  "dropoff": {
    "postcode": "M1 1AE",
    "address1": "1 Piccadilly Gardens",
    "address2": "",
    "city": "Manchester",
    "county": "Greater Manchester",
    "lat": 53.4808,
    "lng": -2.2426
  },
  "distance_miles": 163.5,
  "when": {
    "date": "2025-10-20",
    "time": "14:00",
    "asap": false
  },
  "items_count": 5,
  "notes": "Heavy furniture, 2nd floor flat",
  "contact": {
    "name": "John Smith",
    "email": "john@example.com",
    "phone": "+447123456789"
  },
  "meta": {
    "source": "ubookvan.com",
    "ts": "2025-10-18T20:45:30.123Z"
  }
}
```

### Webhook Signature

If `UBOOKVAN_WEBHOOK_SECRET` is configured, an `X-Webhook-Signature` header will be included:

```
X-Webhook-Signature: <HMAC SHA-256 hex digest of the JSON payload>
```

Verify the signature on your server:

```javascript
const crypto = require('crypto');

function verifyWebhook(payload, signature, secret) {
  const expectedSignature = crypto
    .createHmac('sha256', secret)
    .update(payload)
    .digest('hex');
  return signature === expectedSignature;
}
```

## Project Structure

```
.
├── app/
│   ├── book/           # Booking wizard page
│   ├── legal/          # Privacy & terms pages
│   ├── success/        # Success confirmation page
│   ├── globals.css     # Global styles & CSS variables
│   ├── layout.tsx      # Root layout with metadata
│   └── page.tsx        # Homepage
├── components/
│   ├── booking/        # Booking wizard components
│   │   ├── AddressStep.tsx
│   │   ├── BookingWizard.tsx
│   │   ├── ContactStep.tsx
│   │   ├── DateTimeStep.tsx
│   │   ├── DistanceStep.tsx
│   │   ├── ItemsStep.tsx
│   │   ├── ProgressBar.tsx
│   │   └── ReviewStep.tsx
│   ├── ui/             # shadcn/ui components
│   ├── CTASection.tsx
│   ├── FAQ.tsx
│   ├── Footer.tsx
│   ├── Header.tsx
│   ├── Hero.tsx
│   ├── HowItWorks.tsx
│   └── WhisperQuotes.tsx
├── lib/
│   ├── services/       # Service adapters
│   │   ├── address.ts  # Address lookup & geocoding
│   │   ├── distance.ts # Distance calculation
│   │   └── webhook.ts  # Webhook submission
│   ├── store/
│   │   └── booking-store.ts  # Booking state management
│   ├── types.ts        # TypeScript interfaces
│   ├── utils.ts        # Utility functions
│   └── validation.ts   # Validation helpers
└── .env               # Environment variables
```

## Customizing the Theme

The dark theme uses CSS variables defined in `app/globals.css`. Adjust these to customize colors:

```css
:root {
  --background: 220 15% 8%;       /* Dark blue-grey background */
  --foreground: 0 0% 98%;         /* Near-white text */
  --primary: 142 76% 36%;         /* Green accent */
  --accent: 45 93% 47%;           /* Orange/yellow accent */
  /* ... and more */
}
```

## Mock Data for Development

The app includes mock adapters that work without external API keys:

### Mock Addresses

Try these postcodes in development:
- `SW1A 1AA` - 10 Downing Street, London
- `M1 1AE` - Piccadilly Gardens, Manchester
- `B1 1AA` - Victoria Square, Birmingham
- Any other postcode returns a sample address

### Distance Calculation

Uses the haversine formula to calculate straight-line distances between coordinates. In production, replace with a routing API for accurate road distances.

## Testing the Booking Flow

1. Visit homepage at `/`
2. Click "Book a van"
3. Complete all 7 steps:
   - Enter pickup postcode (try `SW1A 1AA`)
   - Enter dropoff postcode (try `M1 1AE`)
   - Review distance calculation
   - Select date & time
   - Set items count and notes
   - Enter contact details
   - Review and submit
4. View success page

Booking data persists in sessionStorage between steps and survives page refreshes.

## Accessibility Features

- Semantic HTML structure
- ARIA labels and descriptions
- Keyboard navigation support
- Focus visible states
- Screen reader friendly
- Respects `prefers-reduced-motion`

## Performance

- Server-side rendering with Next.js
- Optimized bundle sizes
- Lazy loading of non-critical assets
- Minimal JavaScript on homepage
- Image optimization ready

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile browsers (iOS Safari, Chrome Mobile)
- Progressive enhancement approach

## Future Enhancements

- [ ] Integrate real address lookup API (Postcodes.io, Google Places)
- [ ] Add routing API for accurate distances (OpenRouteService, Google Maps)
- [ ] Price calculation based on distance and items
- [ ] Payment integration (Stripe)
- [ ] Email notifications
- [ ] SMS confirmation
- [ ] Driver dashboard
- [ ] Booking management system
- [ ] Customer portal

## License

Proprietary - All rights reserved

## Support

For questions or issues, contact: support@ubookvan.com
