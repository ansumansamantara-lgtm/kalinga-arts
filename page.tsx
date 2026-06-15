export default function Home() {
  const categories = [
    { name: 'Flavoured Cashews', icon: '🥜', desc: 'Premium roasted and spiced cashews from Odisha\'s coastal farms.', color: 'bg-amber-100 text-amber-800' },
    { name: 'Millets & Organic', icon: '🌾', desc: 'Nutritious, locally sourced millets and organic staples.', color: 'bg-green-100 text-green-800' },
    { name: 'Tofu & Soy Products', icon: '🧊', desc: 'Fresh, protein-rich soy products made traditionally.', color: 'bg-blue-100 text-blue-800' },
    { name: 'Handloom Textiles', icon: '🧵', desc: 'Authentic Sambalpuri, Bomkai, and Kotpad handloom weaves.', color: 'bg-purple-100 text-purple-800' },
    { name: 'Handicrafts', icon: '🏺', desc: 'Pattachitra, Dhokra, and silver filigree masterpieces.', color: 'bg-red-100 text-red-800' },
    { name: 'Corporate Gifting', icon: '🎁', desc: 'Curated Odisha-themed gift hampers for businesses.', color: 'bg-indigo-100 text-indigo-800' },
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-orange-600 to-red-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="md:w-2/3">
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
              Welcome to <span className="text-orange-200">Kalinga Arts</span>, <br />
              Authentic Odisha, Delivered to You.
            </h1>
            <p className="text-xl text-orange-100 mb-8 max-w-2xl">
              Discover a curated marketplace of flavoured cashews, organic millets, handloom textiles, and traditional handicrafts. Directly from Odisha's farmers, artisans, and SHGs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="/products" className="inline-flex justify-center items-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-orange-700 bg-white hover:bg-orange-50 md:text-lg md:px-10">
                Start Shopping
              </a>
              <a href="/seller/register" className="inline-flex justify-center items-center px-8 py-3 border border-white text-base font-medium rounded-md text-white hover:bg-orange-700 md:text-lg md:px-10">
                Become a Seller
              </a>
            </div>
          </div>
        </div>
        {/* Decorative element */}
        <div className="absolute right-0 top-0 h-full w-1/3 bg-orange-500 opacity-20 hidden md:block" style={{ clipPath: 'polygon(20% 0%, 100% 0, 100% 100%, 0% 100%)' }}></div>
      </div>

      {/* Categories Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900">Explore Our Heritage</h2>
          <p className="mt-4 text-lg text-gray-600">Handpicked categories celebrating Odisha's rich culture and agriculture.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((cat, idx) => (
            <div key={idx} className="group relative bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-lg transition-shadow duration-300 cursor-pointer">
              <div className={`w-12 h-12 rounded-lg ${cat.color} flex items-center justify-center text-2xl mb-4`}>
                {cat.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-orange-600 transition-colors">{cat.name}</h3>
              <p className="text-gray-600 text-sm">{cat.desc}</p>
              <div className="mt-4 flex items-center text-orange-600 font-medium text-sm">
                Explore 
                <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Trust & Security Banner */}
      <div className="bg-gray-50 border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="mx-auto w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-4">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
              </div>
              <h3 className="font-semibold text-gray-900">Secure Payments</h3>
              <p className="text-sm text-gray-600 mt-2">UPI, Cards, and Net Banking protected by bank-grade encryption.</p>
            </div>
            <div>
              <div className="mx-auto w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 mb-4">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
              </div>
              <h3 className="font-semibold text-gray-900">Empowering Local Artisans</h3>
              <p className="text-sm text-gray-600 mt-2">Direct trade ensuring fair wages for farmers and SHGs.</p>
            </div>
            <div>
              <div className="mx-auto w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 mb-4">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
              </div>
              <h3 className="font-semibold text-gray-900">WhatsApp Updates</h3>
              <p className="text-sm text-gray-600 mt-2">Real-time order tracking and delivery notifications.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}