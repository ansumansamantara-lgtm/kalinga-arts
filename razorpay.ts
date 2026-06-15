// src/lib/razorpay.ts
// Razorpay Route Integration for Multi-Vendor Split Payments
// Platform holds funds, deducts configurable commission/handling, and routes seller payout.

import Razorpay from 'razorpay';
import crypto from 'crypto';

// Initialize Razorpay instance
export const razorpay = new Razorpay({
  key_id: process.env.PAYMENT_GATEWAY_KEY_ID || '',
  key_secret: process.env.PAYMENT_GATEWAY_KEY_SECRET || '',
});

export interface CreateOrderParams {
  amount: number; // Total amount in INR
  platformFee: number; // Commission amount in INR
  handlingFee: number; // Handling fee in INR
  sellerRazorpayAccountId: string; // The linked account ID of the seller
  currency: string;
  receipt: string;
  customerId: string;
}

/**
 * Creates a Razorpay Order with Route parameters for automatic fund splitting.
 * The platform receives the fee, and the seller receives the payout after delivery.
 */
export async function createRazorpayOrder(params: CreateOrderParams) {
  const totalAmountInPaise = Math.round(params.amount * 100);
  const platformFeeInPaise = Math.round(params.platformFee * 100);
  const handlingFeeInPaise = Math.round(params.handlingFee * 100);
  
  // Seller gets the total minus platform fees
  const sellerAmountInPaise = totalAmountInPaise - platformFeeInPaise - handlingFeeInPaise;

  const options = {
    amount: totalAmountInPaise,
    currency: params.currency || 'INR',
    receipt: params.receipt,
    payment_capture: 1, // Auto-capture
    route: {
      // Razorpay Route configuration for split payments
      account: params.sellerRazorpayAccountId,
      amount: sellerAmountInPaise,
      currency: 'INR',
      links: [],
    },
    notes: {
      customerId: params.customerId,
      platformFee: params.platformFee.toString(),
      handlingFee: params.handlingFee.toString(),
    },
  };

  try {
    const order = await razorpay.orders.create(options);
    return order;
  } catch (error) {
    console.error('Razorpay Order Creation Failed:', error);
    throw new Error('Failed to create payment order');
  }
}

/**
 * Verifies the payment signature to prevent tampering.
 */
export function verifyPaymentSignature(
  razorpayOrderId: string,
  razorpayPaymentId: string,
  razorpaySignature: string
): boolean {
  const body = razorpayOrderId + '|' + razorpayPaymentId;
  const expectedSignature = crypto
    .createHmac('sha256', process.env.PAYMENT_GATEWAY_KEY_SECRET || '')
    .update(body.toString())
    .digest('hex');

  return expectedSignature === razorpaySignature;
}

/**
 * Triggers a manual payout to the seller's linked account.
 * Used when the order status changes to DELIVERED and the return window has passed.
 */
export async function triggerSellerPayout(
  fundAccountId: string, // Seller's Razorpay fund account ID
  amountInPaise: number,
  currency: string = 'INR',
  notes: Record<string, string> = {}
) {
  try {
    const payout = await razorpay.payouts.create({
      account_number: fundAccountId,
      amount: amountInPaise,
      currency,
      mode: 'IMPS', // or NEFT/RTGS/UPI
      purpose: 'payout',
      queue_if_low_balance: true,
      notes,
    });
    return payout;
  } catch (error) {
    console.error('Razorpay Payout Failed:', error);
    throw new Error('Failed to trigger seller payout');
  }
}