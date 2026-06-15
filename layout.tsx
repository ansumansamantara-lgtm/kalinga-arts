import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Kalinga Arts | Authentic Odisha Marketplace',
  description: 'Discover authentic flavoured cashews, millets, handloom textiles, and handicrafts directly from Odisha\'s finest artisans and farmers at kalingaarts.online.',
  keywords: 'Kalinga Arts, Odisha, handloom, millets, cashews, handicrafts, organic, marketplace, multi-vendor',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-gray-50 text-gray-900 antialiased`}>
        <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center">
                <span className="text-2xl font-bold text-orange-600">Kalinga Arts</span>
                <span className="ml-2 text-xs bg-orange-100 text-orange-800 px-2 py-1 rounded-full">Authentic & Direct</span>
              </div>
              <nav className="hidden md:flex space-x-8">
                <a href="/products" className="text-gray-700 hover:text-orange-600 font-medium">Products</a>
                <a href="/categories" className="text-gray-700 hover:text-orange-600 font-medium">Categories</a>
                <a href="/sellers" className="text-gray-700 hover:text-orange-600 font-medium">Our Sellers</a>
              </nav>
              <div className="flex items-center space-x-4">
                <a href="/login" className="text-gray-700 hover:text-orange-600 font-medium">Login</a>
                <a href="/cart" className="relative p-2 text-gray-600 hover:text-orange-600">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
                </a>
              </div>
            </div>
          </div>
        </header>
        <main className="min-h-screen">
          {children}
        </main>
        <footer className="bg-gray-900 text-white py-12 mt-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-lg font-bold text-orange-500 mb-4">Kalinga Arts</h3>
              <p className="text-gray-400 text-sm">Empowering Odisha's farmers, artisans, and SHGs by connecting them directly with conscious consumers.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Shop</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white">Flavoured Cashews</a></li>
                <li><a href="#" className="hover:text-white">Millets & Organic</a></li>
                <li><a href="#" className="hover:text-white">Handloom Textiles</a></li>
                <li><a href="#" className="hover:text-white">Handicrafts</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white">Order Tracking</a></li>
                <li><a href="#" className="hover:text-white">Returns & Refunds</a></li>
                <li><a href="#" className="hover:text-white">WhatsApp Support</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Become a Seller</h4>
              <p className="text-gray-400 text-sm mb-4">Join our marketplace and reach thousands of customers.</p>
              <a href="/seller/register" className="inline-block bg-orange-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-orange-700">Register Store</a>
            </div>
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 pt-8 border-t border-gray-800 text-center text-sm text-gray-500">
            © {new Date().getFullYear()} Kalinga Arts (kalingaarts.online). All rights reserved. Secure & Encrypted Platform.
          </div>
        </footer>
      </body>
    </html>
  );
}