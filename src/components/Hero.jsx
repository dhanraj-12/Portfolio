import React, { useState } from 'react';
import { CONTAINER, CopyEmailButton, Icons, ResumeButton } from './Icons';

/**
 * Editorial warm-beige hero with high-contrast charcoal typography,
 * forest-sage accents, and a clean white profile snapshot card.
 */
export function Hero({ personal, education }) {
  const [imgFailed, setImgFailed] = useState(false);

  const initials = personal.name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2);

  const socials = [
    personal.github && { href: personal.github, icon: Icons.github, label: 'GitHub' },
    personal.linkedin && { href: personal.linkedin, icon: Icons.linkedin, label: 'LinkedIn' },
    personal.x && { href: personal.x, icon: Icons.x, label: 'X' },
    personal.email && { href: `mailto:${personal.email}`, icon: Icons.email, label: 'Email' },
  ].filter(Boolean);

  return (
    <section className="bg-[#F7F3EA] text-[#161615] pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24 border-b border-[#E4DCCB]">
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 lg:grid-cols-[1.52fr_0.85fr] gap-8 lg:gap-12 items-center">
          {/* Left column: Identity, narrative, CTAs */}
          <div>
            {personal.availability && (
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-xl sm:rounded-full bg-white border border-[#DDD4C3] shadow-sm mb-6">
                <span className="w-2 h-2 rounded-full bg-[#3F5936] animate-pulse flex-shrink-0" />
                <span className="font-mono text-[11.5px] sm:text-xs font-medium text-[#161615] tracking-wide">
                  {personal.availability}
                </span>
              </div>
            )}

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.75rem] font-bold tracking-tight leading-[1.08] text-[#161615] mb-4">
              {personal.name}
            </h1>

            <p className="text-[15.5px] sm:text-[16.5px] font-semibold text-[#3F5936] mb-5 tracking-tight leading-snug flex flex-wrap items-center gap-x-2 gap-y-1">
              <span>{personal.title}</span>
              {personal.subtitle &&
                personal.subtitle.split('·').map((part) => (
                  <span key={part.trim()} className="inline-flex items-center gap-2 whitespace-nowrap">
                    <span className="text-[#8E8577]" aria-hidden="true">·</span>
                    <span>{part.trim()}</span>
                  </span>
                ))}
            </p>

            <p className="text-[#4A4741] text-[16.5px] sm:text-[17.5px] leading-[1.72] max-w-2xl mb-8">
              {personal.bio}
            </p>

            {/* Primary Actions */}
            <div className="flex flex-wrap items-center gap-3.5 mb-8">
              <a
                href={`mailto:${personal.email}`}
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#161615] text-[#FCF9F3] text-[14.5px] font-semibold hover:bg-[#2E2D2A] shadow-sm transition-all duration-200"
              >
                Get in Touch
                {Icons.arrow}
              </a>

              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#3F5936] text-[#FCF9F3] text-[14.5px] font-semibold hover:bg-[#32472B] shadow-sm transition-all duration-200"
              >
                View Projects
              </a>

              <ResumeButton resume={personal.resume} name={personal.name} />
            </div>

            {/* Social & Quick Copy Row */}
            <div className="flex flex-wrap items-center gap-2.5">
              {socials.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith('mailto') ? undefined : '_blank'}
                  rel={link.href.startsWith('mailto') ? undefined : 'noreferrer'}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white border border-[#DDD4C3] text-[#161615] hover:border-[#3F5936] hover:text-[#3F5936] text-sm font-medium transition-all duration-200"
                  aria-label={link.label}
                >
                  {link.icon}
                  <span>{link.label}</span>
                </a>
              ))}
              <CopyEmailButton email={personal.email} />
            </div>
          </div>

          {/* Right column: Portrait / Monogram + Snapshot Card */}
          <div>
            <div className="rounded-2xl bg-white border border-[#DDD4C3] p-6 sm:p-7 shadow-sm">
              <div className="flex items-center gap-5 pb-6 border-b border-[#EAE2D3]">
                <div className="relative flex-shrink-0">
                  {personal.photo && !imgFailed ? (
                    <img
                      src={personal.photo}
                      alt={personal.name}
                      width="112"
                      height="112"
                      decoding="async"
                      fetchPriority="high"
                      onError={() => setImgFailed(true)}
                      className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl object-cover object-top ring-1 ring-[#DDD4C3] shadow-sm"
                    />
                  ) : (
                    <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-[#161615] border border-[#2B2A27] flex flex-col items-center justify-center shadow-sm">
                      <span className="font-serif text-3xl sm:text-4xl font-bold text-[#FCF9F3] tracking-wider">
                        {initials}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9BB490] mt-1">
                        ENG
                      </span>
                    </div>
                  )}
                </div>

                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#3F5936] font-semibold mb-1">
                    Profile Snapshot
                  </p>
                  <p className="font-serif text-xl font-bold text-[#161615] leading-snug">
                    {personal.name}
                  </p>
                  {personal.location && (
                    <p className="inline-flex items-center gap-1.5 text-sm text-[#4A4741] mt-1.5">
                      {Icons.mapPin}
                      <span>{personal.location}</span>
                    </p>
                  )}
                </div>
              </div>

              <dl className="grid grid-cols-1 gap-4 pt-5 text-sm">
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#6C665C] font-semibold">
                    Next Role
                  </dt>
                  <dd className="text-[15.5px] font-semibold text-[#161615] mt-0.5">
                    Graduate Trainee Engineer, UBS
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#6C665C] font-semibold">
                    Core Engineering Focus
                  </dt>
                  <dd className="text-[15.5px] font-medium text-[#4A4741] mt-0.5">
                    Go, Distributed Systems, Node.js, React, FastAPI &amp; DevOps
                  </dd>
                </div>
                {education && (
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#6C665C] font-semibold">
                      Education
                    </dt>
                    <dd className="text-[15px] font-medium text-[#4A4741] mt-0.5">
                      {education.degree} - {education.institution}
                    </dd>
                  </div>
                )}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
