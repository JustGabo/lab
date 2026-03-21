import React from 'react'
import Link from 'next/link'

const Footer = () => {
  return (
    <footer className="w-full bg-[#111111] text-white py-16 px-8 md:px-12 lg:px-20">
      <div className="w-full max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
          {/* Columna 1: About */}
          <div className="flex flex-col gap-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider mb-2">
              About
            </h3>
            <ul className="flex flex-col gap-3">
              <li>
                <Link href="/about/our-story" className="text-sm text-gray-300 hover:text-white transition-colors">
                  Our Story
                </Link>
              </li>
              <li>
                <Link href="/about/store-locator" className="text-sm text-gray-300 hover:text-white transition-colors">
                  Store Locator
                </Link>
              </li>
              <li>
                <Link href="/about/sustainability" className="text-sm text-gray-300 hover:text-white transition-colors">
                  Sustainability
                </Link>
              </li>
              <li>
                <Link href="/about/careers" className="text-sm text-gray-300 hover:text-white transition-colors">
                  Careers
                </Link>
              </li>
              <li>
                <Link href="/about/contact" className="text-sm text-gray-300 hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Columna 2: Customer Service */}
          <div className="flex flex-col gap-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider mb-2">
              Customer Service
            </h3>
            <ul className="flex flex-col gap-3">
              <li>
                <Link href="/customer-service/prices" className="text-sm text-gray-300 hover:text-white transition-colors">
                  Prices and Payments
                </Link>
              </li>
              <li>
                <Link href="/customer-service/shipping" className="text-sm text-gray-300 hover:text-white transition-colors">
                  Shipping
                </Link>
              </li>
              <li>
                <Link href="/customer-service/returns" className="text-sm text-gray-300 hover:text-white transition-colors">
                  Return Policy
                </Link>
              </li>
              <li>
                <Link href="/customer-service/terms" className="text-sm text-gray-300 hover:text-white transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/customer-service/privacy" className="text-sm text-gray-300 hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Columna 3: Social Media */}
          <div className="flex flex-col gap-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider mb-2">
              Social Media
            </h3>
            <ul className="flex flex-col gap-3">
              <li>
                <Link href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-sm text-gray-300 hover:text-white transition-colors">
                  Instagram
                </Link>
              </li>
              <li>
                <Link href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-sm text-gray-300 hover:text-white transition-colors">
                  Facebook
                </Link>
              </li>
              <li>
                <Link href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-sm text-gray-300 hover:text-white transition-colors">
                  Linkedin
                </Link>
              </li>
            </ul>
          </div>

          {/* Logo de marca */}
          <div className="flex items-end justify-end md:justify-start">
            <h2 className="text-4xl md:text-5xl font-bold uppercase tracking-tight">
              Nixtio
            </h2>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer