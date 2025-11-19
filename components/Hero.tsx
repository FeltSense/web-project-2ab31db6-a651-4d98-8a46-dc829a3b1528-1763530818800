import React from 'react';

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center bg-gradient-to-br from-gray-50 via-white to-gray-100">
      <div className="max-w-7xl mx-auto px-4 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-block">
              <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold tracking-wide uppercase">
                Spring/Summer 2024
              </span>
            </div>
            
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold text-gray-900 leading-tight">
              Atelier Luxe
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-600 leading-relaxed max-w-2xl">
              For fashion-conscious women seeking curated, quality pieces that define elegance and sophistication.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all">
                Shop Collection
              </button>
              <button className="bg-white hover:bg-gray-50 text-gray-900 px-8 py-4 rounded-lg text-lg font-semibold border-2 border-gray-200 transition-colors shadow-md hover:shadow-lg">
                View Lookbook
              </button>
            </div>

            <div className="flex items-center gap-8 pt-8">
              <div className="text-center">
                <p className="text-3xl font-bold text-gray-900">500+</p>
                <p className="text-sm text-gray-600 mt-1">Curated Pieces</p>
              </div>
              <div className="h-12 w-px bg-gray-300"></div>
              <div className="text-center">
                <p className="text-3xl font-bold text-gray-900">50+</p>
                <p className="text-sm text-gray-600 mt-1">Designer Brands</p>
              </div>
              <div className="h-12 w-px bg-gray-300"></div>
              <div className="text-center">
                <p className="text-3xl font-bold text-gray-900">5★</p>
                <p className="text-sm text-gray-600 mt-1">Customer Rating</p>
              </div>
            </div>
          </div>

          <div className="hidden lg:block">
            <div className="relative">
              <div className="bg-gradient-to-br from-blue-100 to-blue-50 rounded-3xl p-8 shadow-2xl">
                <div className="aspect-[3/4] bg-white rounded-2xl shadow-lg flex items-center justify-center">
                  <div className="text-center p-12">
                    <div className="w-32 h-32 bg-gray-200 rounded-full mx-auto mb-6"></div>
                    <p className="text-gray-400 text-lg font-medium">Featured Collection Image</p>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl p-6 shadow-xl">
                <p className="text-sm text-gray-600 mb-2">New Arrival</p>
                <p className="text-xl font-bold text-gray-900">Silk Evening Gown</p>
                <p className="text-blue-600 font-semibold mt-2">$1,299</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
