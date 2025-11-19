import React from 'react';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      rating: 5,
      quote: "Atelier Luxe transformed my wardrobe completely. The bespoke suit they crafted for me is absolutely perfect - the attention to detail and quality of craftsmanship is unmatched. I've never felt more confident!",
      name: "Alexander Sterling",
      title: "Investment Banker",
      avatar: "AS"
    },
    {
      id: 2,
      rating: 5,
      quote: "Working with Atelier Luxe was an incredible experience. From the initial consultation to the final fitting, every step was flawless. The custom evening gown they created exceeded all my expectations!",
      name: "Isabella Rousseau",
      title: "Art Gallery Owner",
      avatar: "IR"
    },
    {
      id: 3,
      rating: 5,
      quote: "The level of personalization and expertise at Atelier Luxe is extraordinary. They understood exactly what I wanted and delivered a masterpiece. This is true luxury tailoring at its finest!",
      name: "Marcus Chen",
      title: "Tech Entrepreneur",
      avatar: "MC"
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-gray-900 text-center mb-4">Client Testimonials</h2>
        <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
          Discover what our distinguished clients say about their bespoke experience with Atelier Luxe
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
              {/* Star Rating */}
              <div className="flex text-yellow-400 mb-4">
                {[...Array(testimonial.rating)].map((_, index) => (
                  <span key={index} className="text-xl">⭐</span>
                ))}
              </div>
              
              {/* Quote */}
              <p className="text-gray-700 italic mb-6 leading-relaxed">
                "{testimonial.quote}"
              </p>
              
              {/* Client Info */}
              <div className="flex items-center mt-auto">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full mr-3 flex items-center justify-center">
                  <span className="text-white font-bold text-sm">{testimonial.avatar}</span>
                </div>
                <div>
                  <p className="font-bold text-gray-900">{testimonial.name}</p>
                  <p className="text-gray-600 text-sm">{testimonial.title}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* CTA Section */}
        <div className="text-center mt-12">
          <p className="text-gray-700 mb-4">Experience the Atelier Luxe difference yourself</p>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-300 shadow-md hover:shadow-lg">
            Book Your Consultation
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
