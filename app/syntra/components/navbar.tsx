// import React from "react";

// const SyntraNavbar = () => {
//     return (
//         <div className="w-full flex items-center py-8 px-10 justify-between z-10 absolute top-0 left-0">
//             <h2>Syntra</h2>

//             <ul className="flex items-center justify-center gap-10 text-sm font-medium">
//                 <li>SOLUTIONS</li>
//                 <li>MARKETPLACE</li>
//                 <li>DATA ENGINE</li>
//                 <li>CASE STUDIES</li>
//             </ul>

//             <p className="text-sm font-medium">
//                 CONTACT →
//             </p>
//         </div>
//     );
// };

// export default SyntraNavbar;

"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X, ChevronDown } from "lucide-react"
// import { Button } from "@/components/ui/button"

const navItems = [
  { label: "Product", href: "#", hasDropdown: true },
  { label: "Customers", href: "#" },
  { label: "Changelog", href: "#" },
  { label: "Pricing", href: "#" },
  { label: "Company", href: "#", hasDropdown: true },
  { label: "Contact", href: "#" },
]

export function SyntraNavbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-[72px] backdrop-blur-[20px] bg-[#2661af  border-b border-neutral-800">
      <div className="max-w-7xl mx-auto px-14 h-full flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          {/* <FluxiaLogo /> */}
          <span className="font-semibold text-[15px] tracking-[-0.011em] text-white">
              Fluxia
              </span>
              </Link>
        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="flex items-center gap-0.5 px-3 py-2 text-[14px] text-muted-foreground hover:text-foreground transition-colors tracking-[-0.013em]"
            >
              {item.label}
              {item.hasDropdown && (
                <ChevronDown className="w-3.5 h-3.5" />
              )}
            </Link>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            href="#"
            className="text-[14px] text-muted-foreground hover:text-foreground transition-colors tracking-[-0.013em]"
          >
            Log in
          </Link>
          <button
            // size="sm"
            className="h-8 px-4 rounded-full bg-foreground text-background hover:bg-foreground/90 text-[14px] font-medium tracking-[-0.013em]"
          >
            Sign up
          </button>
        </div>

        {/* Mobile Menu button */}
        <button
          className="md:hidden p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? (
            <X className="w-5 h-5 text-foreground" />
          ) : (
            <Menu className="w-5 h-5 text-foreground" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-[72px] left-0 right-0 bg-background border-b border-border p-4">
          <nav className="flex flex-col gap-2">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="flex items-center gap-1 px-3 py-2 text-[15px] text-muted-foreground hover:text-foreground transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label}
                {item.hasDropdown && <ChevronDown className="w-4 h-4" />}
              </Link>
            ))}
            <div className="flex flex-col gap-2 pt-4 border-t border-border mt-2">
              <Link
                href="#"
                className="px-3 py-2 text-[15px] text-muted-foreground hover:text-foreground transition-colors"
              >
                Log in
              </Link>
              <button className="rounded-full bg-foreground text-background hover:bg-foreground/90">
                Sign up
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}

function FluxiaLogo() {
  return (
    <svg width="20" height="20" viewBox="0 0 100 100" fill="none">
      <path
        d="M1.22541 61.5228c-.2225-.9485.90748-1.5459 1.59638-.8469L39.3342 97.1782c.6889.6889.1013 1.8189-.8468 1.5765C20.0515 94.4522 5.54779 79.9485 1.22541 61.5228ZM.00189135 46.8891c-.01764375.2833.08887215.5599.28957165.7606l52.3503052 52.3504c.2007.2007.4773.3073.7606.2896 2.3692-.1476 4.6938-.46 6.9624-.9347.7645-.16 1.0292-1.0963.4992-1.6264L1.93553 38.8393C1.40553 38.3093.469669 38.5739.309684 39.3385c-.474541 2.2686-.787002 4.5932-.93454465 6.9624ZM4.21093 29.7054c-.16595-.4326.01922-.9178.40987-1.1399C14.7197 22.3658 27.4206 18.2222 41.1471 18.2222c27.0929 0 49.4954 20.2533 52.6095 46.5112.0573.4838-.185.9541-.6078 1.1799-2.0102 1.0735-4.1144 2.0045-6.2985 2.7753-.5765.2035-1.2174-.0679-1.4747-.6173-7.229-15.4462-22.794-26.1716-40.8536-26.1716-14.1617 0-26.7637 6.5159-35.0413 16.7257-.3761.4642-.9971.5901-1.5028.3346-2.1857-1.1034-4.2753-2.3612-6.2485-3.7607Z"
        fill="currentColor"
      />
    </svg>
  )
}
