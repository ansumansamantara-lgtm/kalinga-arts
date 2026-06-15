// src/lib/whatsapp.ts
// WhatsApp Business Cloud API Integration
// Sends automated notifications for registration, orders, shipping, and offers.

const WHATSAPP_API_URL = 'https://graph.facebook.com/v17.0';
const PHONE_NUMBER_ID = process.env.WHATSAPP_PHONE_NUMBER_ID;
const ACCESS_TOKEN = process.env.WHATSAPP_API_KEY;

export type WhatsAppTemplate = 
  | 'order_confirmation'
  | 'payment_success'
  | 'order_shipped'
  | 'order_delivered'
  | 'seller_approved'
  | 'welcome_customer';

interface SendMessageParams {
  to: string; // Customer/Seller phone number (e.g., '919876543210')
  template: WhatsAppTemplate;
  languageCode: string; // e.g., 'en', 'hi', 'or' (Odia)
  variables?: string[]; // Dynamic variables for the template
}

export async function sendWhatsAppMessage({ to, template, languageCode = 'en', variables = [] }: SendMessageParams) {
  if (!PHONE_NUMBER_ID || !ACCESS_TOKEN) {
    console.warn('WhatsApp credentials not configured. Skipping message.');
    return { success: false, error: 'Missing credentials' };
  }

  const payload = {
    messaging_product: 'whatsapp',
    to: to,
    type: 'template',
    template: {
      name: template,
      language: {
        code: languageCode,
      },
      components: [
        {
          type: 'body',
          parameters: variables.map((value) => ({ type: 'text', text: value })),
        },
      ],
    },
  };

  try {
    const response = await fetch(`${WHATSAPP_API_URL}/${PHONE_NUMBER_ID}/messages`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${ACCESS_TOKEN}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error('WhatsApp API Error:', data);
      return { success: false, error: data.error?.message || 'Unknown error' };
    }

    console.log(`WhatsApp message sent successfully to ${to}: ${template}`);
    return { success: true, messageId: data.messages[0].id };
  } catch (error) {
    console.error('WhatsApp Network Error:', error);
    return { success: false, error: 'Network error' };
  }
}