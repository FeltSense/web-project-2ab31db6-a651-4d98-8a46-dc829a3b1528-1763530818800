import React from 'react';
import Link from 'next/link';
import { Instagram, Facebook, Twitter, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Company Info */}
        <div>
          <h3 className="text-xl font-semibold mb-4 text-white">Atelier Luxe</h3>
          <p className="text-gray-400 mb-4 leading-relaxed">
            Crafting exquisite fashion experiences with timeless elegance and modern sophistication.
          </p>
          <div className="flex space-x-4">
            <a href="https://instagram.com" className="text-gray-400 hover:text-white transition-colors duration-300">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="https://facebook.com" className="text-gray-400 hover:text-white transition-colors duration-300">
              <Facebook className="w-5 h-5" />
            </a>
            <a href="https://twitter.com" className="text-gray-400 hover:text-white transition-colors duration-300">
              <Twitter className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Shop Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-white">Shop</h3>
          <Link href="/collections/new-arrivals" className="block text-gray-400 hover:text-white mb-2 transition-colors duration-300">
            New Arrivals
          </Link>
          <Link href="/collections/women" className="block text-gray-400 hover:text-white mb-2 transition-colors duration-300">
            Women
          </Link>
          <Link href="/collections/men" className="block text-gray-400 hover:text-white mb-2 transition-colors duration-300">
            Men
          </Link>
          <Link href="/collections/accessories" className="block text-gray-400 hover:text-white mb-2 transition-colors duration-300">
            Accessories
          </Link>
          <Link href="/collections/sale" className="block text-gray-400 hover:text-white mb-2 transition-colors duration-300">
            Sale
          </Link>
        </div>

        {/* Company Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-white">Company</h3>
          <Link href="/about" className="block text-gray-400 hover:text-white mb-2 transition-colors duration-300">
            About Us
          </Link>
          <Link href="/contact" className="block text-gray-400 hover:text-white mb-2 transition-colors duration-300">
            Contact
          </Link>
          <Link href="/careers" className="block text-gray-400 hover:text-white mb-2 transition-colors duration-300">
            Careers
          </Link>
          <Link href="/sustainability" className="block text-gray-400 hover:text-white mb-2 transition-colors duration-300">
            Sustainability
          </Link>
          <Link href="/press" className="block text-gray-400 hover:text-white mb-2 transition-colors duration-300">
            Press
          </Link>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-white">Contact</h3>
          <div className="flex items-start mb-3">
            <MapPin className="w-5 h-5 text-gray-400 mr-2 mt-1 flex-shrink-0" />
            <p className="text-gray-400">
              123 Fashion Avenue<br />
              New York, NY 10001
            </p>
          </div>
          <div className="flex items-center mb-3">
            <Phone className="w-5 h-5 text-gray-400 mr-2 flex-shrink-0" />
            <a href="tel:+1234567890" className="text-gray-400 hover:text-white transition-colors duration-300">
              +1 (234) 567-890
            </a>
          </div>
          <div className="flex items-center mb-3">
            <Mail className="w-5 h-5 text-gray-400 mr-2 flex-shrink-0" />
            <a href="mailto:hello@atelierluxe.com" className="text-gray-400 hover:text-white transition-colors duration-300">
              hello@atelierluxe.com
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto px-4 mt-8 pt-8 border-t border-gray-800">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="text-center text-gray-500 mb-4 md:mb-0">
            © 2024 Atelier Luxe. All rights reserved.
          </div>
          <div className="flex space-x-6">
            <Link href="/privacy" className="text-gray-400 hover:text-white text-sm transition-colors duration-300">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-gray-400 hover:text-white text-sm transition-colors duration-300">
              Terms of Service
            </Link>
            <Link href="/shipping" className="text-gray-400 hover:text-white text-sm transition-colors duration-300">
              Shipping Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
