export default function Pricing() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Bespoke Tailoring Services</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">From essential alterations to complete custom couture, discover the perfect service for your sartorial needs</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Essential Tier */}
          <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition-shadow duration-300">
            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Essential</h3>
              <p className="text-gray-600 mb-4">Perfect for alterations & repairs</p>
              <p className="text-5xl font-bold text-gray-900 mb-2">$150</p>
              <p className="text-gray-500">starting from</p>
            </div>
            
            <ul className="space-y-4 mb-8">
              <li className="flex items-start text-gray-700">
                <span className="text-blue-600 font-bold mr-3">✓</span>
                <span>Hemming & adjustments</span>
              </li>
              <li className="flex items-start text-gray-700">
                <span className="text-blue-600 font-bold mr-3">✓</span>
                <span>Basic repairs & mending</span>
              </li>
              <li className="flex items-start text-gray-700">
                <span className="text-blue-600 font-bold mr-3">✓</span>
                <span>Zipper replacement</span>
              </li>
              <li className="flex items-start text-gray-700">
                <span className="text-blue-600 font-bold mr-3">✓</span>
                <span>Button replacement</span>
              </li>
              <li className="flex items-start text-gray-700">
                <span className="text-blue-600 font-bold mr-3">✓</span>
                <span>2-week turnaround</span>
              </li>
            </ul>
            
            <button className="w-full bg-gray-900 hover:bg-gray-800 text-white py-3 rounded-lg font-semibold transition-colors duration-300">
              Get Started
            </button>
          </div>

          {/* Signature Tier - Featured */}
          <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl shadow-2xl p-8 transform md:scale-105 relative">
            <div className="absolute top-0 right-0 bg-yellow-400 text-gray-900 px-4 py-1 rounded-bl-lg rounded-tr-xl font-bold text-sm">
              POPULAR
            </div>
            
            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold text-white mb-2">Signature</h3>
              <p className="text-blue-100 mb-4">Custom tailoring & styling</p>
              <p className="text-5xl font-bold text-white mb-2">$850</p>
              <p className="text-blue-200">starting from</p>
            </div>
            
            <ul className="space-y-4 mb-8">
              <li className="flex items-start text-white">
                <span className="text-yellow-400 font-bold mr-3">✓</span>
                <span>All Essential services</span>
              </li>
              <li className="flex items-start text-white">
                <span className="text-yellow-400 font-bold mr-3">✓</span>
                <span>Made-to-measure garments</span>
              </li>
              <li className="flex items-start text-white">
                <span className="text-yellow-400 font-bold mr-3">✓</span>
                <span>Premium fabric selection</span>
              </li>
              <li className="flex items-start text-white">
                <span className="text-yellow-400 font-bold mr-3">✓</span>
                <span>Personal style consultation</span>
              </li>
              <li className="flex items-start text-white">
                <span className="text-yellow-400 font-bold mr-3">✓</span>
                <span>3 fitting sessions included</span>
              </li>
              <li className="flex items-start text-white">
                <span className="text-yellow-400 font-bold mr-3">✓</span>
                <span>4-6 week turnaround</span>
              </li>
            </ul>
            
            <button className="w-full bg-white hover:bg-gray-100 text-blue-600 py-3 rounded-lg font-semibold transition-colors duration-300">
              Choose Signature
            </button>
          </div>

          {/* Couture Tier */}
          <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition-shadow duration-300 border-2 border-gray-200">
            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Couture</h3>
              <p className="text-gray-600 mb-4">Bespoke luxury craftsmanship</p>
              <p className="text-5xl font-bold text-gray-900 mb-2">$2,500</p>
              <p className="text-gray-500">starting from</p>
            </div>
            
            <ul className="space-y-4 mb-8">
              <li className="flex items-start text-gray-700">
                <span className="text-blue-600 font-bold mr-3">✓</span>
                <span>All Signature services</span>
              </li>
              <li className="flex items-start text-gray-700">
                <span className="text-blue-600 font-bold mr-3">✓</span>
                <span>Fully bespoke patterns</span>
              </li>
              <li className="flex items-start text-gray-700">
                <span className="text-blue-600 font-bold mr-3">✓</span>
                <span>Luxury & rare fabrics</span>
              </li>
              <li className="flex items-start text-gray-700">
                <span className="text-blue-600 font-bold mr-3">✓</span>
                <span>Hand-finished details</span>
              </li>
              <li className="flex items-start text-gray-700">
                <span className="text-blue-600 font-bold mr-3">✓</span>
                <span>Unlimited fittings</span>
              </li>
              <li className="flex items-start text-gray-700">
                <span className="text-blue-600 font-bold mr-3">✓</span>
                <span>Wardrobe consultation</span>
              </li>
              <li className="flex items-start text-gray-700">
                <span className="text-blue-600 font-bold mr-3">✓</span>
                <span>Priority 8-week delivery</span>
              </li>
            </ul>
            
            <button className="w-full bg-gray-900 hover:bg-gray-800 text-white py-3 rounded-lg font-semibold transition-colors duration-300">
              Book Consultation
            </button>
          </div>
        </div>

        <div className="mt-16 text-center">
          <p className="text-gray-600 mb-4">All services include complimentary garment care instructions and lifetime repair support</p>
          <p className="text-gray-700 font-semibold">Need something unique? <a href="#" className="text-blue-600 hover:text-blue-700 underline">Contact us</a> for custom quotes</p>
        </div>
      </div>
    </section>
  );
}