import { BookingData } from '../types';
import crypto from 'crypto';

export interface WebhookService {
  submit(data: BookingData): Promise<void>;
}

export class HttpWebhookService implements WebhookService {
  private url: string;
  private secret?: string;

  constructor(url: string, secret?: string) {
    this.url = url;
    this.secret = secret;
  }

  async submit(data: BookingData): Promise<void> {
    const payload = JSON.stringify(data);
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    };

    if (this.secret) {
      const signature = crypto
        .createHmac('sha256', this.secret)
        .update(payload)
        .digest('hex');
      headers['X-Webhook-Signature'] = signature;
    }

    const response = await fetch(this.url, {
      method: 'POST',
      headers,
      body: payload,
    });

    if (!response.ok) {
      throw new Error(`Webhook failed: ${response.status} ${response.statusText}`);
    }
  }
}

export function getWebhookService(): WebhookService {
  const url = process.env.UBOOKVAN_WEBHOOK_URL || 'https://example.com/webhook';
  const secret = process.env.UBOOKVAN_WEBHOOK_SECRET;

  return new HttpWebhookService(url, secret);
}
