import React, { useEffect, useRef, useState } from 'react';

// ---- Utilities ----

// Hook to add 'visible' class when element scrolls into view
function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('visible');
          observer.unobserve(el);
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return ref;
}

// Reusable wrapper that fades-in on scroll
function Reveal({ children, className = '', delay = 0 }) {
  const ref = useReveal();
  return (
    <div
      ref={ref}
      className={`reveal ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

// ---- SVG Icons ----

const Icons = {
  github: (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
    </svg>
  ),
  linkedin: (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
  ),
  x: (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
    </svg>
  ),
  email: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75"/>
    </svg>
  ),
  external: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3"/>
    </svg>
  ),
  resume: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9z"/>
    </svg>
  ),
  menu: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 9h16.5m-16.5 6.75h16.5"/>
    </svg>
  ),
  close: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"/>
    </svg>
  ),
};

// ---- Section Components ----

function Navbar({ name }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 768) setMobileOpen(false); };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const navLinks = [
    { href: '#experience', label: 'Experience' },
    { href: '#projects', label: 'Projects' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-charcoal/95 backdrop-blur-sm shadow-lg py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-5xl mx-auto px-6 flex justify-between items-center">
        <a href="#" className="font-serif text-lg text-white font-semibold tracking-wide">
          {name.split(' ')[0]}
          <span className="text-sage-light">.</span>
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex gap-8 text-sm uppercase tracking-widest text-white/80 font-medium">
          {navLinks.map(l => (
            <a key={l.href} href={l.href} className="hover:text-sage-light transition-colors">{l.label}</a>
          ))}
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-white/80 hover:text-white transition-colors"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation"
        >
          {mobileOpen ? Icons.close : Icons.menu}
        </button>
      </div>

      {/* Mobile dropdown */}
      {mobileOpen && (
        <div className="md:hidden bg-charcoal/95 backdrop-blur-sm border-t border-white/10 mt-2">
          <div className="flex flex-col px-6 py-4 gap-4 text-sm uppercase tracking-widest text-white/80 font-medium">
            {navLinks.map(l => (
              <a
                key={l.href}
                href={l.href}
                className="hover:text-sage-light transition-colors py-2"
                onClick={() => setMobileOpen(false)}
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}

function Hero({ personal }) {
  return (
    <section className="relative bg-charcoal text-white min-h-screen flex items-center overflow-hidden">
      {/* Background layers for depth */}
      <div className="absolute inset-0 bg-gradient-to-br from-charcoal via-charcoal-light to-charcoal" />
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-sage/8 rounded-full blur-[120px] -translate-y-1/4 translate-x-1/4" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-taupe/5 rounded-full blur-[100px] translate-y-1/4 -translate-x-1/4" />

      <div className="relative max-w-5xl mx-auto px-6 py-24 md:py-32 w-full">
        <div className="flex flex-col-reverse md:flex-row items-center gap-12 md:gap-16">

          {/* Left: Text content */}
          <div className="flex-1 text-center md:text-left">
            <p className="text-sage-light text-xs sm:text-sm uppercase tracking-[0.3em] mb-5 font-semibold animate-fade-in-up">
              {personal.title}
            </p>
            <h1
              className="font-serif text-4xl sm:text-5xl lg:text-7xl font-bold mb-5 leading-[1.08] animate-fade-in-up"
              style={{ animationDelay: '100ms' }}
            >
              {personal.name}
            </h1>
            <div
              className="w-12 h-[3px] bg-sage mb-6 animate-fade-in-up mx-auto md:mx-0 rounded-full"
              style={{ animationDelay: '200ms' }}
            />
            <p
              className="text-base sm:text-lg md:text-xl text-white/60 max-w-lg leading-relaxed font-light mb-8 animate-fade-in-up mx-auto md:mx-0"
              style={{ animationDelay: '300ms' }}
            >
              {personal.tagline || personal.bio}
            </p>

            {/* CTA buttons */}
            <div
              className="flex flex-wrap justify-center md:justify-start gap-3 animate-fade-in-up"
              style={{ animationDelay: '400ms' }}
            >
              <a
                href={`mailto:${personal.email}`}
                className="px-7 py-3.5 bg-white text-charcoal text-xs sm:text-sm uppercase tracking-widest font-bold rounded-full hover:bg-sage hover:text-white hover:scale-105 hover:shadow-[0_0_30px_rgba(124,140,110,0.4)] transition-all duration-300"
              >
                Get in Touch
              </a>
              <a
                href={personal.github}
                target="_blank"
                rel="noreferrer"
                className="px-7 py-3.5 border border-white/30 text-xs sm:text-sm uppercase tracking-widest font-semibold rounded-full hover:bg-white/10 hover:border-white/60 transition-all duration-300"
              >
                View Work
              </a>
            </div>

            {/* Social icons row */}
            <div
              className="flex justify-center md:justify-start gap-4 mt-8 animate-fade-in-up"
              style={{ animationDelay: '500ms' }}
            >
              {personal.github && (
                <a href={personal.github} target="_blank" rel="noreferrer" className="text-white/40 hover:text-sage-light transition-colors" aria-label="GitHub">
                  {Icons.github}
                </a>
              )}
              {personal.linkedin && (
                <a href={personal.linkedin} target="_blank" rel="noreferrer" className="text-white/40 hover:text-sage-light transition-colors" aria-label="LinkedIn">
                  {Icons.linkedin}
                </a>
              )}
              {personal.x && (
                <a href={personal.x} target="_blank" rel="noreferrer" className="text-white/40 hover:text-sage-light transition-colors" aria-label="X">
                  {Icons.x}
                </a>
              )}
              <a href={`mailto:${personal.email}`} className="text-white/40 hover:text-sage-light transition-colors" aria-label="Email">
                {Icons.email}
              </a>
            </div>
          </div>

          {/* Right: Photo */}
          <div
            className="flex-shrink-0 animate-fade-in-up"
            style={{ animationDelay: '200ms' }}
          >
            <div className="relative group">
              {/* Animated decorative rings */}
              <div className="absolute -inset-3 rounded-full border border-dashed border-sage/25 animate-[spin_20s_linear_infinite] group-hover:border-sage/50 transition-colors duration-500" />
              <div className="absolute -inset-6 rounded-full border border-dashed border-sage/15 animate-[spin_30s_linear_infinite_reverse] group-hover:border-sage/35 transition-colors duration-500" />
              <div className="absolute -inset-9 rounded-full border border-sage/8 animate-[pulse_4s_ease-in-out_infinite] group-hover:border-sage/20 transition-colors duration-500" />

              {/* Orbiting dot on the inner ring */}
              <div className="absolute -inset-3 animate-[spin_8s_linear_infinite]">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-sage rounded-full shadow-[0_0_8px_rgba(124,140,110,0.6)]" />
              </div>

              <img
                src={personal.photo || '/photo.jpg'}
                alt={personal.name}
                className="w-44 h-44 sm:w-52 sm:h-52 md:w-64 md:h-64 rounded-full object-cover ring-4 ring-sage/30 shadow-2xl group-hover:ring-sage/50 transition-all duration-500"
                onError={(e) => {
                  // Fallback to initials if no photo found
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'flex';
                }}
              />
              {/* Initials fallback */}
              <div
                className="w-44 h-44 sm:w-52 sm:h-52 md:w-64 md:h-64 rounded-full bg-sage/20 items-center justify-center text-5xl md:text-6xl font-serif font-bold text-sage-light hidden"
              >
                {personal.name.split(' ').map(n => n[0]).join('')}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-5 h-8 rounded-full border-2 border-white/20 flex items-start justify-center pt-1.5">
          <div className="w-1 h-2 rounded-full bg-white/40" />
        </div>
      </div>
    </section>
  );
}

function ExperienceSection({ experience }) {
  return (
    <section id="experience" className="py-20 md:py-28">
      <div className="max-w-5xl mx-auto px-6">
        <Reveal>
          <div className="flex items-center gap-4 mb-14">
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold whitespace-nowrap">Experience</h2>
            <div className="flex-1 h-px bg-beige-300" />
          </div>
        </Reveal>

        <div className="space-y-10">
          {experience.map((exp, idx) => (
            <Reveal key={idx} delay={idx * 100}>
              <div className="group relative bg-white/60 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border border-beige-200 hover:border-sage/40 hover:shadow-md transition-all duration-300">
                {/* Accent stripe */}
                <div className="absolute left-0 top-6 bottom-6 w-1 bg-beige-300 rounded-full group-hover:bg-sage transition-colors duration-300" />

                <div className="pl-5 sm:pl-6">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 mb-1">
                    <h3 className="text-2xl sm:text-3xl font-bold group-hover:text-sage transition-colors">
                      {exp.company}
                    </h3>
                    <span className="text-xs uppercase tracking-[0.15em] text-taupe font-semibold bg-beige-100 px-3 py-1 rounded-full w-fit mt-1 sm:mt-2 flex-shrink-0">
                      {exp.duration}
                    </span>
                  </div>

                  <p className="text-sage font-semibold text-sm sm:text-base mb-4">{exp.role}</p>
                  <p className="text-charcoal-muted leading-relaxed text-sm sm:text-base mb-4">{exp.description}</p>

                  {exp.highlights && exp.highlights.length > 0 && (
                    <ul className="space-y-2 mt-4">
                      {exp.highlights.map((item, i) => (
                        <li key={i} className="flex items-start gap-3 text-sm text-charcoal-muted">
                          <span className="mt-1.5 w-1.5 h-1.5 bg-sage rounded-full flex-shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectsSection({ projects }) {
  return (
    <section id="projects" className="py-20 md:py-28 bg-beige-50">
      <div className="max-w-5xl mx-auto px-6">
        <Reveal>
          <div className="flex items-center gap-4 mb-14">
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold whitespace-nowrap">Projects</h2>
            <div className="flex-1 h-px bg-beige-300" />
          </div>
        </Reveal>

        <div className="grid sm:grid-cols-2 gap-6">
          {projects.map((proj, idx) => (
            <Reveal key={idx} delay={idx * 120}>
              <div className="bg-white rounded-2xl p-6 sm:p-8 border border-beige-200 hover:border-sage/40 hover:shadow-lg transition-all duration-300 group h-full flex flex-col">
                {/* Header: number + name */}
                <div className="flex items-start gap-4 mb-4">
                  <span className="text-4xl sm:text-5xl font-serif text-beige-300 font-bold leading-none select-none group-hover:text-sage/30 transition-colors">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <h3 className="text-lg sm:text-xl font-bold mt-2 group-hover:text-sage transition-colors">
                    {proj.name}
                  </h3>
                </div>

                <p className="text-charcoal-muted text-sm leading-relaxed mb-5 flex-1">
                  {proj.description}
                </p>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {(Array.isArray(proj.tech) ? proj.tech : proj.tech.split(', ')).map((t, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-0.5 text-[10px] sm:text-xs font-semibold uppercase tracking-wider bg-beige-100 text-taupe rounded-full"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-4 text-sm font-semibold pt-4 border-t border-beige-100">
                  {proj.github && (
                    <a
                      href={proj.github}
                      target="_blank"
                      rel="noreferrer"
                      className="text-charcoal-muted hover:text-sage transition-colors flex items-center gap-1.5"
                    >
                      {Icons.github}
                      <span className="text-xs">Code</span>
                    </a>
                  )}
                  {proj.live && (
                    <a
                      href={proj.live}
                      target="_blank"
                      rel="noreferrer"
                      className="text-charcoal-muted hover:text-sage transition-colors flex items-center gap-1.5"
                    >
                      {Icons.external}
                      <span className="text-xs">Live</span>
                    </a>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactSection({ personal }) {
  const socialLinks = [
    personal.email && { href: `mailto:${personal.email}`, icon: Icons.email, label: 'Email' },
    personal.github && { href: personal.github, icon: Icons.github, label: 'GitHub' },
    personal.linkedin && { href: personal.linkedin, icon: Icons.linkedin, label: 'LinkedIn' },
    personal.x && { href: personal.x, icon: Icons.x, label: 'X' },
    personal.resume && { href: personal.resume, icon: Icons.resume, label: 'Resume' },
  ].filter(Boolean);

  return (
    <section id="contact" className="py-20 md:py-28 bg-charcoal text-white">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <Reveal>
          <p className="text-sage-light text-xs sm:text-sm uppercase tracking-[0.3em] mb-4 font-semibold">Contact</p>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold mb-6">Let's Connect</h2>
          <p className="text-white/50 max-w-md mx-auto mb-10 leading-relaxed text-sm sm:text-base">
            {personal.bio}
          </p>
        </Reveal>

        <Reveal delay={100}>
          <a
            href={`mailto:${personal.email}`}
            className="inline-block px-8 py-4 bg-sage text-white text-xs sm:text-sm uppercase tracking-widest font-semibold rounded-full hover:bg-sage-dark transition-all duration-300 mb-10"
          >
            Say Hello
          </a>
        </Reveal>

        <Reveal delay={200}>
          <div className="flex justify-center gap-5">
            {socialLinks.map((link, idx) => (
              <a
                key={idx}
                href={link.href}
                target={link.href.startsWith('mailto') ? undefined : '_blank'}
                rel={link.href.startsWith('mailto') ? undefined : 'noreferrer'}
                className="group flex flex-col items-center gap-2"
                aria-label={link.label}
              >
                <span className="w-12 h-12 rounded-full border border-white/15 flex items-center justify-center text-white/50 group-hover:text-sage-light group-hover:border-sage/40 group-hover:bg-white/5 transition-all duration-300">
                  {link.icon}
                </span>
                <span className="text-[10px] uppercase tracking-wider text-white/30 group-hover:text-white/60 transition-colors">
                  {link.label}
                </span>
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Footer({ name }) {
  return (
    <footer className="bg-charcoal-light text-white/30 text-xs text-center py-6 tracking-wider uppercase">
      &copy; {new Date().getFullYear()} {name}
    </footer>
  );
}

// ---- App ----

function App() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch('/data/config.json')
      .then(res => res.json())
      .then(json => setData(json))
      .catch(err => console.error(err));
  }, []);

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-charcoal">
        <div className="w-6 h-6 border-2 border-sage border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="font-sans">
      <Navbar name={data.personal.name} />
      <Hero personal={data.personal} />
      <ExperienceSection experience={data.experience} />
      <ProjectsSection projects={data.projects} />
      <ContactSection personal={data.personal} />
      <Footer name={data.personal.name} />
    </div>
  );
}

export default App;
