// src/app/api/webhooks/whatsapp-ai/route.ts
// WhatsApp AI Chatbot for Automated Customer Support
// Handles natural language queries like "Where is my order?", "Show me handloom sarees", or "How do I return?"

import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { sendWhatsAppMessage } from '@/lib/whatsapp';

const VERIFY_TOKEN = process.env.WHATSAPP_VERIFY_TOKEN || 'kalinga_arts_verify_token';

// GET: Meta webhook verification
export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const mode = searchParams.get('hub.mode');
  const token = searchParams.get('hub.verify_token');
  const challenge = searchParams.get('hub.challenge');

  if (mode === 'subscribe' && token === VERIFY_TOKEN) {
    return new NextResponse(challenge, { status: 200 });
  }
  return new NextResponse('Forbidden', { status: 403 });
}

// POST: Handle incoming WhatsApp messages and route to AI/Rule-based engine
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Extract message details
    const entry = body.entry?.[0];
    const change = entry?.changes?.[0];
    const message = change?.value?.messages?.[0];
    const from = message?.from; // Customer phone number

    if (!message || message.type !== 'text') {
      return new NextResponse('EVENT_RECEIVED', { status: 200 });
    }

    const userInput = message.text.body.toLowerCase().trim();
    console.log(`[WhatsApp AI] Received from ${from}: "${userInput}"`);

    // Route to appropriate AI/Rule-based handler
    let responseText = '';

    if (userInput.includes('order') || userInput.includes('track') || userInput.includes('status')) {
      responseText = await handleOrderTracking(from);
    } else if (userInput.includes('return') || userInput.includes('refund')) {
      responseText = await handleReturnPolicy();
    } else if (userInput.includes('handloom') || userInput.includes('saree') || userInput.includes('craft')) {
      responseText = await handleProductDiscovery(userInput);
    } else if (userInput.includes('help') || userInput.includes('support') || userInput.includes('hi') || userInput.includes('hello')) {
      responseText = `🙏 Namaste! Welcome to Kalinga Arts. I am your virtual assistant.\n\nYou can ask me to:\n1️⃣ Track my order\n2️⃣ Show handloom sarees\n3️⃣ Return & refund policy\n4️⃣ Talk to human support\n\nReply with a number or type your question!`;
    } else {
      responseText = `I'm sorry, I didn't quite catch that. 😅\n\nPlease reply with "help" to see what I can do, or type "support" to connect with our human team.`;
    }

    // Send the AI-generated response back via WhatsApp
    if (responseText) {
      await sendWhatsAppMessage({
        to: from,
        template: 'customer_support_reply', // Ensure this template is approved in Meta Manager, or use 'text' type if using free-form (requires business verification)
        languageCode: 'en',
        variables: [responseText], // Passing the whole text as a variable for a flexible template, or use raw text API if allowed
      });
      
      // Fallback: If using standard text message API (not template) for conversational AI:
      // await sendRawWhatsAppText(from, responseText);
    }

    return new NextResponse('EVENT_RECEIVED', { status: 200 });
  } catch (error) {
    console.error('[WhatsApp AI] Error processing webhook:', error);
    return new NextResponse('Internal Server Error', { status: 500 });
  }
}

// --- AI / Rule-Based Handlers ---

async function handleOrderTracking(phone: string): Promise<string> {
  // Normalize phone number (remove +91, spaces, etc. to match DB format)
  const normalizedPhone = phone.replace(/\D/g, '');
  
  // Fetch the most recent order for this customer
  const recentOrder = await prisma.order.findFirst({
    where: {
      customer: { phone: { contains: normalizedPhone } },
    },
    orderBy: { createdAt: 'desc' },
    include: {
      items: { include: { product: { select: { name: true } } } },
    },
  });

  if (!recentOrder) {
    return `I couldn't find any active orders linked to this WhatsApp number. 📦\n\nPlease make sure you are messaging from the number you used to place the order, or reply with "support" for help.`;
  }

  const statusEmoji = {
    PENDING: '⏳',
    CONFIRMED: '✅',
    PROCESSING: '📦',
    SHIPPED: '🚚',
    DELIVERED: '🎉',
    DISPUTED: '⚠️',
    CANCELLED: '❌',
  };

  const emoji = statusEmoji[recentOrder.status as keyof typeof statusEmoji] || '📦';
  const itemName = recentOrder.items[0]?.product.name || 'Your items';
  
  return `${emoji} *Order Update*\n\nOrder ID: *${recentOrder.id.slice(-8).toUpperCase()}*\nItem: ${itemName}\nStatus: *${recentOrder.status}*\nTotal: ₹${recentOrder.totalAmount.toFixed(2)}\n\n${recentOrder.trackingNumber ? `Tracking: ${recentOrder.trackingNumber}` : 'You will receive a tracking link once shipped.'}\n\nReply "help" for more options.`;
}

async function handleReturnPolicy(): Promise<string> {
  return `🔄 *Return & Refund Policy*\n\nWe want you to love your Kalinga Arts products!\n\n• *Handloom & Handicrafts*: 7-day easy return for manufacturing defects.\n• *Food Items (Cashews, Millets)*: Non-returnable unless damaged/spoiled upon delivery (please share a photo).\n• *Refunds*: Processed within 5-7 business days to your original payment method.\n\nTo initiate a return, reply with your Order ID and the reason.`;
}

async function handleProductDiscovery(query: string): Promise<string> {
  // Simple keyword matching for product discovery (can be upgraded to Vector DB / Embeddings later)
  let category = 'Handloom Textiles';
  if (query.includes('cashew') || query.includes('nut')) category = 'Flavoured Cashews';
  if (query.includes('millet') || query.includes('ragi')) category = 'Millets & Organic';
  if (query.includes('craft') || query.includes('silver')) category = 'Handicrafts';

  const products = await prisma.product.findMany({
    where: { category, isActive: true },
    take: 3,
    select: { name: true, price: true },
  });

  if (products.length === 0) {
    return `I couldn't find specific products right now, but you can browse our full collection at kalingaarts.online/products 🛍️`;
  }

  let productList = products.map((p, i) => `${i + 1}. *${p.name}* - ₹${p.price.toFixed(2)}`).join('\n');
  
  return `🛍️ *Top ${category} Picks for You:*\n\n${productList}\n\nTap here to view images and buy: https://kalingaarts.online/products?category=${encodeURIComponent(category)}\n\nReply "help" for more options.`;
}