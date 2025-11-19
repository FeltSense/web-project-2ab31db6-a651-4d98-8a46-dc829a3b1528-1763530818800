import React from 'react';
import { Sparkles, Grid3x3, Users, Ruler, Lightbulb, Heart } from 'lucide-react';

export default function Services() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-gray-900 text-center mb-4">Our Services</h2>
        <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
          Experience luxury fashion with our comprehensive suite of services designed to elevate your style journey
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Seasonal Collection Showcase */}
          <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
              <Sparkles className="w-6 h-6 text-purple-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Seasonal Collection Showcase</h3>
            <p className="text-gray-600 mb-4">
              Explore our curated seasonal collections with stunning hero presentations featuring the latest trends and timeless pieces from world-renowned designers.
            </p>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="flex items-start">
                <span className="w-1.5 h-1.5 bg-purple-600 rounded-full mt-2 mr-2"></span>
                <span>Exclusive preview access</span>
              </li>
              <li className="flex items-start">
                <span className="w-1.5 h-1.5 bg-purple-600 rounded-full mt-2 mr-2"></span>
                <span>Seasonal trend reports</span>
              </li>
              <li className="flex items-start">
                <span className="w-1.5 h-1.5 bg-purple-600 rounded-full mt-2 mr-2"></span>
                <span>Limited edition releases</span>
              </li>
            </ul>
          </div>

          {/* Product Categories with Filtering */}
          <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
              <Grid3x3 className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Advanced Product Filtering</h3>
            <p className="text-gray-600 mb-4">
              Navigate our extensive collection effortlessly with intelligent filtering across women's wear, accessories, shoes, and bags.
            </p>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="flex items-start">
                <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 mr-2"></span>
                <span>Smart category organization</span>
              </li>
              <li className="flex items-start">
                <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 mr-2"></span>
                <span>Price, size & color filters</span>
              </li>
              <li className="flex items-start">
                <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 mr-2"></span>
                <span>Designer brand selection</span>
              </li>
            </ul>
          </div>

          {/* Designer Collections & Lookbook */}
          <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow">
            <div className="w-12 h-12 bg-rose-100 rounded-lg flex items-center justify-center mb-4">
              <Users className="w-6 h-6 text-rose-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Designer Collections Gallery</h3>
            <p className="text-gray-600 mb-4">
              Immerse yourself in exclusive designer collections and beautifully crafted lookbooks showcasing complete style narratives.
            </p>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="flex items-start">
                <span className="w-1.5 h-1.5 bg-rose-600 rounded-full mt-2 mr-2"></span>
                <span>Featured designer spotlights</span>
              </li>
              <li className="flex items-start">
                <span className="w-1.5 h-1.5 bg-rose-600 rounded-full mt-2 mr-2"></span>
                <span>High-resolution lookbooks</span>
              </li>
              <li className="flex items-start">
                <span className="w-1.5 h-1.5 bg-rose-600 rounded-full mt-2 mr-2"></span>
                <span>Behind-the-scenes content</span>
              </li>
            </ul>
          </div>

          {/* Size Guide */}
          <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow">
            <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center mb-4">
              <Ruler className="w-6 h-6 text-emerald-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Comprehensive Size Guide</h3>
            <p className="text-gray-600 mb-4">
              Find your perfect fit with our detailed size charts, measurement guides, and fit recommendations for every designer brand.
            </p>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="flex items-start">
                <span className="w-1.5 h-1.5 bg-emerald-600 rounded-full mt-2 mr-2"></span>
                <span>International size conversion</span>
              </li>
              <li className="flex items-start">
                <span className="w-1.5 h-1.5 bg-emerald-600 rounded-full mt-2 mr-2"></span>
                <span>Measurement tutorials</span>
              </li>
              <li className="flex items-start">
                <span className="w-1.5 h-1.5 bg-emerald-600 rounded-full mt-2 mr-2"></span>
                <span>Fit preference profiles</span>
              </li>
            </ul>
          </div>

          {/* Styling Tips */}
          <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow">
            <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center mb-4">
              <Lightbulb className="w-6 h-6 text-amber-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Expert Styling Tips</h3>
            <p className="text-gray-600 mb-4">
              Unlock your style potential with curated styling advice, trend insights, and outfit inspiration from fashion experts.
            </p>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="flex items-start">
                <span className="w-1.5 h-1.5 bg-amber-600 rounded-full mt-2 mr-2"></span>
                <span>Seasonal styling guides</span>
              </li>
              <li className="flex items-start">
                <span className="w-1.5 h-1.5 bg-amber-600 rounded-full mt-2 mr-2"></span>
                <span>Occasion-based outfits</span>
              </li>
              <li className="flex items-start">
                <span className="w-1.5 h-1.5 bg-amber-600 rounded-full mt-2 mr-2"></span>
                <span>Mix & match suggestions</span>
              </li>
            </ul>
          </div>

          {/* Personalized Recommendations */}
          <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow">
            <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center mb-4">
              <Heart className="w-6 h-6 text-pink-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Personalized Recommendations</h3>
            <p className="text-gray-600 mb-4">
              Experience shopping tailored to you with AI-powered recommendations based on your style preferences, browsing history, and wishlist.
            </p>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="flex items-start">
                <span className="w-1.5 h-1.5 bg-pink-600 rounded-full mt-2 mr-2"></span>
                <span>Style profile creation</span>
              </li>
              <li className="flex items-start">
                <span className="w-1.5 h-1.5 bg-pink-600 rounded-full mt-2 mr-2"></span>
                <span>Smart product suggestions</span>
              </li>
              <li className="flex items-start">
                <span className="w-1.5 h-1.5 bg-pink-600 rounded-full mt-2 mr-2"></span>
                <span>Exclusive member offers</span>
              </li>
            </ul>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-12">
          <h3 className="text-3xl font-bold text-gray-900 mb-4">Ready to Experience Luxury Fashion?</h3>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Join Atelier Luxe today and discover a world of elegance, sophistication, and personalized service.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-gray-900 hover:bg-gray-800 text-white px-8 py-4 rounded-lg font-semibold transition-colors">
              Explore Collections
            </button>
            <button className="bg-white hover:bg-gray-50 text-gray-900 px-8 py-4 rounded-lg font-semibold border-2 border-gray-900 transition-colors">
              Book Consultation
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}