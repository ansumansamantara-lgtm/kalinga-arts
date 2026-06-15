// prisma/seed.ts
// Populates the database with realistic Odisha-first marketplace data for development and testing.

import { PrismaClient, Role, SellerTier } from '@prisma/client';
import { encrypt } from '../src/lib/encryption';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seed...');

  // 1. Clear existing data (in dev)
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.review.deleteMany();
  await prisma.product.deleteMany();
  await prisma.sellerProfile.deleteMany();
  await prisma.customerProfile.deleteMany();
  await prisma.user.deleteMany();
  await prisma.platformSettings.deleteMany();

  // 2. Create Platform Settings (Configurable Fees)
  await prisma.platformSettings.create({
    data: {
      id: 'global_settings',
      defaultCommission: 5.0, // 5% platform fee
      defaultHandlingFee: 15.0, // ₹15 fixed handling fee
    },
  });
  console.log('✅ Platform settings created.');

  // 3. Create Founder (Super Admin)
  const founder = await prisma.user.create({
    data: {
      phone: '+919999999999',
      name: 'Platform Founder',
      role: Role.FOUNDER,
      mfaEnabled: true,
    },
  });
  console.log('✅ Founder account created.');

  // 4. Create Sellers (SHGs, Artisans, Farmers)
  const seller1 = await prisma.sellerProfile.create({
    data: {
      storeName: 'Koraput Organic Millet SHG',
      category: 'Millets & Organic',
      location: 'Koraput, Odisha',
      description: 'Empowering tribal women farmers through organic millet cultivation.',
      tier: SellerTier.SILVER,
      isApproved: true,
      payoutEnabled: true,
      bankAccountName: encrypt('Koraput SHG Joint Account'),
      bankAccountNum: encrypt('123456789012'), // Encrypted at rest
      ifscCode: encrypt('SBIN0001234'),
    },
  });

  const seller2 = await prisma.sellerProfile.create({
    data: {
      storeName: 'Sambalpuri Handloom Weavers',
      category: 'Handloom Textiles',
      location: 'Bargarh, Odisha',
      description: 'Authentic Bomkai and Sambalpuri sarees woven on traditional pit looms.',
      tier: SellerTier.GOLD,
      isApproved: true,
      payoutEnabled: true,
      bankAccountName: encrypt('Weavers Coop Society'),
      bankAccountNum: encrypt('987654321098'),
      ifscCode: encrypt('HDFC0005678'),
    },
  });

  const seller3 = await prisma.sellerProfile.create({
    data: {
      storeName: 'Cuttack Tarakasi (Silver Filigree)',
      category: 'Handicrafts',
      location: 'Cuttack, Odisha',
      description: 'Generations of artisans crafting intricate silver filigree jewelry and decor.',
      tier: SellerTier.BRONZE,
      isApproved: false, // Pending approval
      payoutEnabled: false,
    },
  });
  console.log('✅ Seller profiles created.');

  // 5. Create Products
  const products = await Promise.all([
    prisma.product.create({
      data: {
        sellerId: seller1.id,
        name: 'Organic Ragi (Finger Millet) Flour - 1kg',
        description: 'Stone-ground, 100% organic ragi flour from the hills of Koraput. Rich in calcium and fiber.',
        category: 'Millets & Organic',
        price: 120.0,
        stock: 500,
        images: ['https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=600&q=80'],
        isActive: true,
      },
    }),
    prisma.product.create({
      data: {
        sellerId: seller1.id,
        name: 'Premium Roasted Spiced Cashews - 250g',
        description: 'Locally sourced Odisha cashews, roasted with traditional panch phoron spices.',
        category: 'Flavoured Cashews',
        price: 250.0,
        stock: 200,
        images: ['https://images.unsplash.com/photo-1599599810694-b5b37304c041?auto=format&fit=crop&w=600&q=80'],
        isActive: true,
      },
    }),
    prisma.product.create({
      data: {
        sellerId: seller2.id,
        name: 'Traditional Sambalpuri Cotton Saree (Red & Black)',
        description: 'Handwoven Ikat cotton saree featuring traditional elephant and shankha motifs.',
        category: 'Handloom Textiles',
        price: 2499.0,
        stock: 15,
        images: ['https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=600&q=80'],
        isActive: true,
        // Mock 3D model URL for Phase 2 interactive viewing
      },
    }),
    prisma.product.create({
      data: {
        sellerId: seller3.id,
        name: 'Silver Filigree Pendant (Tarakasi)',
        description: 'Intricate handmade silver filigree pendant, a hallmark of Cuttack craftsmanship.',
        category: 'Handicrafts',
        price: 1850.0,
        stock: 8,
        images: ['https://images.unsplash.com/photo-1602751584552-8ba42d523f17?auto=format&fit=crop&w=600&q=80'],
        isActive: true,
      },
    }),
  ]);
  console.log('✅ Products created.');

  // 6. Create a Customer
  const customer = await prisma.user.create({
    data: {
      phone: '+919876543210',
      name: 'Rahul Das',
      role: Role.CUSTOMER,
      customerProfile: {
        create: {
          city: 'Bhubaneswar',
          state: 'Odisha',
          pincode: '751001',
          loyaltyPoints: 150,
        },
      },
    },
  });
  console.log('✅ Customer profile created.');

  console.log('🎉 Database seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });