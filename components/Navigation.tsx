import React from 'react';

export default function Navigation() {
  return (
    <nav className="sticky top-0 z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center">
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Atelier Luxe</h1>
        </div>
        
        <ul className="hidden md:flex items-center space-x-8">
          <li>
            <a href="#collections" className="text-gray-700 hover:text-gray-900 font-medium transition-colors">
              Collections
            </a>
          </li>
          <li>
            <a href="#new-arrivals" className="text-gray-700 hover:text-gray-900 font-medium transition-colors">
              New Arrivals
            </a>
          </li>
          <li>
            <a href="#about" className="text-gray-700 hover:text-gray-900 font-medium transition-colors">
              About
            </a>
          </li>
          <li>
            <a href="#lookbook" className="text-gray-700 hover:text-gray-900 font-medium transition-colors">
              Lookbook
            </a>
          </li>
        </ul>

        <div className="flex items-center space-x-4">
          <button className="hidden md:block text-gray-700 hover:text-gray-900 font-medium transition-colors">
            Sign In
          </button>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold transition-colors shadow-sm">
            Contact
          </button>
        </div>

        <button className="md:hidden text-gray-700 hover:text-gray-900">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>
    </nav>
  );
}
