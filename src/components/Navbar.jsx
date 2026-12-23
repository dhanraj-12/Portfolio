import React, { useEffect, useState } from 'react';
import { CONTAINER, Icons } from './Icons';

const NAV_LINKS = [
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Stack' },
  { href: '#competitive', label: 'CP' },
  { href: '#contact', label: 'Contact' },
];

/**
 * Sticky warm-editorial navigation bar matching the page canvas.
 */
export function Navbar({ name, email }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setMobileOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#F7F3EA]/95 backdrop-blur-md border-b border-[#DDD4C3] shadow-sm py-3.5'
          : 'bg-[#F7F3EA]/85 backdrop-blur-sm border-b border-[#E4DCCB] py-4'
      }`}
    >
      <div className={CONTAINER}>
        <div className="flex justify-between items-center">
          <a
            href="#"
            className="font-serif text-xl sm:text-[1.35rem] font-bold tracking-tight text-[#161615]"
          >
            {name.split(' ')[0]}
            <span className="text-[#3F5936]">.</span>
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[14.5px] font-medium text-[#4A4741] hover:text-[#161615] transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
            {email && (
              <a
                href={`mailto:${email}`}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#161615] text-[#FCF9F3] text-[13.5px] font-semibold hover:bg-[#2E2D2A] transition-colors duration-200"
              >
                Hire / Talk
              </a>
            )}
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            className="md:hidden p-1.5 text-[#161615] hover:text-[#3F5936] transition-colors"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation"
          >
            {mobileOpen ? Icons.close : Icons.menu}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          mobileOpen ? 'max-h-72 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="bg-[#FAF7F0] border-t border-[#DDD4C3]">
          <div className={CONTAINER}>
            <div className="flex flex-col py-4 gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-[15px] text-[#4A4741] hover:text-[#161615] font-medium py-2.5 transition-colors"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
