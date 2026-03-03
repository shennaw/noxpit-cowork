'use client';

import Link from 'next/link';

import { usePathname } from 'next/navigation';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/products/gear-set-honda-revo', label: 'Products' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export default function Header() {
  const pathname = usePathname();

  function isActive(href: string) {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-[999] backdrop-blur-[12px] border-b border-gray-200 transition-all duration-300" style={{ background: 'rgba(254,255,255,0.97)' }}>
      <div className="max-w-[1200px] mx-auto px-6 flex items-center justify-between h-[72px]">
        <Link href="/" className="flex items-center gap-0.5">
          <img src="/images/logo.png" alt="NOXPIT" className="block h-10 w-auto" />
        </Link>

        <nav className="flex items-center gap-9">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`font-heading font-semibold text-[13px] tracking-[1px] uppercase no-underline transition-colors duration-200 relative ${
                isActive(link.href)
                  ? 'text-future-blue after:content-[""] after:absolute after:bottom-[-4px] after:left-0 after:right-0 after:h-0.5 after:bg-future-blue after:rounded-sm'
                  : 'text-gray-700 hover:text-future-blue'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <div className="w-10 h-10 flex items-center justify-center rounded-full transition-colors cursor-pointer text-gray-700 hover:bg-gray-100">
            <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="9" cy="9" r="7" />
              <path d="M14 14l4 4" />
            </svg>
          </div>
          <div className="w-10 h-10 flex items-center justify-center rounded-full transition-colors cursor-pointer text-gray-700 hover:bg-gray-100 relative">
            <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 6h12l-1.5 9H7.5L6 6z" />
              <circle cx="9" cy="19" r="1" />
              <circle cx="15" cy="19" r="1" />
            </svg>
            <span className="absolute top-1 right-1 w-4 h-4 bg-atomic-pink text-white text-[10px] font-bold rounded-full flex items-center justify-center">
              2
            </span>
          </div>
          <Link
            href="#"
            className="bg-future-blue text-white px-6 py-2.5 rounded-full no-underline font-heading font-bold text-xs tracking-[1px] uppercase transition-all duration-300 hover:bg-future-blue-dark"
          >
            Buy Now
          </Link>
        </div>
      </div>
    </header>
  );
}
