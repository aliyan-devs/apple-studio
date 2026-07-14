import React from 'react';
import { Twitter, Instagram, Linkedin, Youtube } from 'lucide-react';
import { NAV_LINKS } from '../data/landingData';

export default function Footer() {
  return (
    <footer id="footer" className="relative bg-[#09090b] text-neutral-100 pt-24 pb-16 overflow-hidden border-t border-neutral-900">
      {/* Luxurious subtle backdrop radial gradient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-indigo-500/[0.03] rounded-full blur-3xl pointer-events-none" />
      
      <div className="relative max-w-5xl mx-auto px-6 md:px-12 z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 pb-16">
          
          {/* Logo & Vision Column */}
          <div className="flex flex-col gap-6 lg:col-span-2">
            <a
              href="#home"
              className="flex items-center gap-2.5 text-white hover:opacity-80 transition-opacity w-fit"
            >
              <svg className="w-[20px] h-[20px] text-white fill-current" viewBox="0 0 170 170">
                <path d="M150.37 130.25c-2.45 5.66-5.35 10.87-8.71 15.66-4.58 6.53-8.33 11.05-11.22 13.56-4.48 4.12-9.28 6.23-14.42 6.35-3.69 0-8.14-1.05-13.32-3.18-5.19-2.12-9.97-3.17-14.34-3.17-4.58 0-9.49 1.05-14.75 3.17-5.26 2.13-9.5 3.24-12.74 3.35-4.34.13-9.13-1.92-14.36-6.17-3.29-2.7-7.23-7.53-11.82-14.48C28.2 133.17 22 115.15 22 96.11c0-14.34 3.74-26.31 11.22-35.91 7.48-9.61 16.59-14.47 27.32-14.59 5.25-.13 10.66 1.7 16.22 5.51 5.56 3.82 9.5 5.52 11.82 5.11 2.32-.4 6.35-2.22 12.08-5.46 5.73-3.24 10.89-4.73 15.48-4.48 13.62.62 24.1 5.56 31.42 14.81-11.82 7.11-17.58 16.71-17.29 28.81.29 9.87 4.06 18.06 11.3 24.56 7.24 6.5 15.65 9.94 25.24 10.3 1.05 4.38.11 9.49-2.67 15.24zM119.22 9c0 8.01-2.84 15.42-8.51 22.24-5.67 6.81-12.86 11.13-21.56 12.95-.5-10.42 2.66-19.82 9.48-28.2C105.45 7.61 114.28 2.84 119.22 9z" />
              </svg>
              <span className="font-sans font-medium tracking-wider text-sm text-neutral-100">Apple</span>
            </a>
            <p className="text-[13px] text-neutral-400 font-light leading-relaxed max-w-sm mt-1">
              Uncompromising minimalist devices. We fuse premium natural materials, clean aesthetics, and tactile engineering to elevate physical experiences.
            </p>
          </div>

          {/* Quick Links Column */}
          <div>
            <h4 className="text-[10px] font-mono uppercase tracking-[0.25em] text-neutral-400 font-semibold mb-6">
              Navigation
            </h4>
            <ul className="space-y-4">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-[13px] text-neutral-400 hover:text-white transition-all duration-300 font-light hover:translate-x-0.5 inline-block"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social Column */}
          <div>
            <h4 className="text-[10px] font-mono uppercase tracking-[0.25em] text-neutral-400 font-semibold mb-6">
              Connect
            </h4>
            <div className="flex items-center gap-3 mb-6">
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-600 hover:bg-neutral-800/40 transition-all duration-350"
                aria-label="Twitter/X Link"
              >
                <Twitter className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-600 hover:bg-neutral-800/40 transition-all duration-350"
                aria-label="Instagram Link"
              >
                <Instagram className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-600 hover:bg-neutral-800/40 transition-all duration-350"
                aria-label="LinkedIn Link"
              >
                <Linkedin className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-600 hover:bg-neutral-800/40 transition-all duration-350"
                aria-label="YouTube Link"
              >
                <Youtube className="w-3.5 h-3.5" />
              </a>
            </div>
            <span className="text-xs text-neutral-400 font-light leading-relaxed block">
              support@apple.com <br />
              +1 (800) MY-APPLE
            </span>
          </div>

        </div>

        {/* Bottom Horizontal Bar */}
        <div className="border-t border-neutral-900 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500 font-light">
          <span>
            © 2026 Apple Inc. All rights reserved.
          </span>
          <div className="flex gap-6">
            <a href="#privacy" className="hover:text-neutral-300 transition-colors">Privacy Policy</a>
            <a href="#terms" className="hover:text-neutral-300 transition-colors">Terms of Service</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
