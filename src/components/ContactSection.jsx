import React from 'react';
import { CONTAINER, CopyEmailButton, Icons, ResumeButton, Reveal } from './Icons';

/**
 * Unified warm-editorial contact CTA section matching the page surface.
 */
export function ContactSection({ personal }) {
  const socialLinks = [
    personal.email && {
      href: `mailto:${personal.email}`,
      icon: Icons.email,
      label: 'Email',
      value: personal.email,
    },
    personal.github && {
      href: personal.github,
      icon: Icons.github,
      label: 'GitHub',
      value: '@dhanraj-12',
    },
    personal.linkedin && {
      href: personal.linkedin,
      icon: Icons.linkedin,
      label: 'LinkedIn',
      value: 'Dhanraj Jadhav',
    },
    personal.x && {
      href: personal.x,
      icon: Icons.x,
      label: 'X / Twitter',
      value: '@geekydhanraj',
    },
  ].filter(Boolean);

  return (
    <section id="contact" className="bg-[#F7F3EA] text-[#161615] py-16 sm:py-20 lg:py-24 border-t border-[#E4DCCB]">
      <div className={CONTAINER}>
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.15fr] gap-10 lg:gap-12 items-center">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#3F5936] mb-3">
                Get in Touch
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-[#161615] leading-tight mb-4">
                Let&apos;s build something reliable.
              </h2>
              <p className="text-[#4A4741] text-[16.5px] leading-[1.7] max-w-xl mb-7">
                Open to conversations around distributed systems, backend engineering, full-stack architecture, and interesting technical problems.
              </p>

              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={`mailto:${personal.email}`}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#161615] text-[#FCF9F3] text-[14.5px] font-semibold hover:bg-[#2E2D2A] shadow-sm transition-all duration-200 whitespace-nowrap"
                >
                  Say Hello
                  {Icons.arrow}
                </a>
                <ResumeButton resume={personal.resume} name={personal.name} />
                <CopyEmailButton
                  email={personal.email}
                  label="Copy Email"
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-white border border-[#CFC5B2] text-[#161615] text-[14.5px] font-medium hover:border-[#161615] transition-all duration-200 whitespace-nowrap"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith('mailto') ? undefined : '_blank'}
                  rel={link.href.startsWith('mailto') ? undefined : 'noreferrer'}
                  className="group rounded-xl p-4 bg-white border border-[#DDD4C3] hover:border-[#3F5936] shadow-sm transition-all duration-200 flex items-center gap-3.5"
                >
                  <span className="w-10 h-10 rounded-lg bg-[#F2ECE0] border border-[#E2D9C8] flex items-center justify-center text-[#161615] group-hover:text-[#3F5936] transition-colors">
                    {link.icon}
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#6C665C] font-semibold">
                      {link.label}
                    </p>
                    <p className="text-[13.5px] sm:text-[14px] font-medium text-[#161615] break-all sm:break-normal">
                      {link.value}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer({ name }) {
  return (
    <footer className="bg-[#F7F3EA] text-[#6C665C] border-t border-[#E4DCCB] py-7">
      <div className={CONTAINER}>
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-[13.5px]">
          <p className="font-medium text-[#4A4741]">
            &copy; {new Date().getFullYear()} {name}
          </p>
          <p className="font-mono text-xs text-[#6C665C]">
            Built with React, Tailwind CSS &amp; JSON config
          </p>
        </div>
      </div>
    </footer>
  );
}
