import React, { useEffect, useRef, useState } from 'react';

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
      { threshold: 0.15 }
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

// ---- Section Components ----

function Navbar({ name }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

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
        <div className="flex gap-8 text-sm uppercase tracking-widest text-white/80 font-medium">
          <a href="#experience" className="hover:text-sage-light transition-colors">Experience</a>
          <a href="#projects" className="hover:text-sage-light transition-colors">Projects</a>
          <a href="#contact" className="hover:text-sage-light transition-colors">Contact</a>
        </div>
      </div>
    </nav>
  );
}

function Hero({ personal }) {
  return (
    <section className="relative bg-charcoal text-white min-h-[90vh] flex items-center overflow-hidden">
      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-charcoal via-charcoal-light to-charcoal opacity-80" />

      {/* Decorative accent */}
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-sage/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

      <div className="relative max-w-5xl mx-auto px-6 py-32 w-full">
        <p className="text-sage-light text-sm uppercase tracking-[0.3em] mb-6 font-semibold animate-fade-in-up">
          {personal.title}
        </p>
        <h1 className="font-serif text-5xl sm:text-6xl md:text-8xl font-bold mb-6 leading-[1.05] animate-fade-in-up" style={{ animationDelay: '100ms' }}>
          {personal.name}
        </h1>
        <div className="w-16 h-[3px] bg-sage mb-8 animate-fade-in-up" style={{ animationDelay: '200ms' }} />
        <p className="text-xl md:text-2xl text-white/70 max-w-xl leading-relaxed font-light mb-10 animate-fade-in-up" style={{ animationDelay: '300ms' }}>
          {personal.tagline || personal.bio}
        </p>

        <div className="flex flex-wrap gap-4 animate-fade-in-up" style={{ animationDelay: '400ms' }}>
          <a
            href={personal.github}
            target="_blank"
            rel="noreferrer"
            className="px-6 py-3 border border-white/30 text-sm uppercase tracking-widest font-semibold hover:bg-white hover:text-charcoal transition-all duration-300"
          >
            GitHub
          </a>
          <a
            href={personal.linkedin}
            target="_blank"
            rel="noreferrer"
            className="px-6 py-3 border border-white/30 text-sm uppercase tracking-widest font-semibold hover:bg-white hover:text-charcoal transition-all duration-300"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${personal.email}`}
            className="px-6 py-3 bg-sage text-white text-sm uppercase tracking-widest font-semibold hover:bg-sage-dark transition-all duration-300"
          >
            Get in Touch
          </a>
        </div>
      </div>
    </section>
  );
}

function ExperienceSection({ experience }) {
  return (
    <section id="experience" className="py-24 md:py-32">
      <div className="max-w-5xl mx-auto px-6">
        <Reveal>
          <div className="flex items-center gap-4 mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold">Experience</h2>
            <div className="flex-1 h-px bg-beige-300" />
          </div>
        </Reveal>

        <div className="space-y-16">
          {experience.map((exp, idx) => (
            <Reveal key={idx} delay={idx * 100}>
              <div className="group md:grid md:grid-cols-[1fr_2.5fr] gap-12 items-start">
                {/* Left: Duration & Company */}
                <div className="mb-4 md:mb-0">
                  <span className="text-xs uppercase tracking-[0.2em] text-taupe font-semibold block mb-2">
                    {exp.duration}
                  </span>
                  <span className="text-sage font-semibold text-lg">{exp.company}</span>
                </div>

                {/* Right: Role & Details */}
                <div>
                  <h3 className="text-2xl font-bold mb-4 group-hover:text-sage transition-colors">
                    {exp.role}
                  </h3>
                  <p className="text-charcoal-muted leading-relaxed mb-4">{exp.description}</p>

                  {exp.highlights && exp.highlights.length > 0 && (
                    <ul className="space-y-2">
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
    <section id="projects" className="py-24 md:py-32 bg-beige-50">
      <div className="max-w-5xl mx-auto px-6">
        <Reveal>
          <div className="flex items-center gap-4 mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold">Projects</h2>
            <div className="flex-1 h-px bg-beige-300" />
          </div>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((proj, idx) => (
            <Reveal key={idx} delay={idx * 120}>
              <div className="bg-white p-8 rounded-lg border border-beige-200 hover:border-sage hover:shadow-lg transition-all duration-300 group h-full flex flex-col">
                {/* Project Number */}
                <span className="text-5xl font-serif text-beige-300 font-bold mb-4 select-none">
                  {String(idx + 1).padStart(2, '0')}
                </span>

                <h3 className="text-xl font-bold mb-3 group-hover:text-sage transition-colors">
                  {proj.name}
                </h3>
                <p className="text-charcoal-muted text-sm leading-relaxed mb-6 flex-1">
                  {proj.description}
                </p>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {(Array.isArray(proj.tech) ? proj.tech : proj.tech.split(', ')).map((t, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 text-xs font-semibold uppercase tracking-wider bg-beige-100 text-taupe border border-beige-200 rounded-full"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-4 text-sm font-semibold">
                  {proj.github && (
                    <a
                      href={proj.github}
                      target="_blank"
                      rel="noreferrer"
                      className="text-charcoal hover:text-sage transition-colors flex items-center gap-1.5"
                    >
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg>
                      Code
                    </a>
                  )}
                  {proj.live && (
                    <a
                      href={proj.live}
                      target="_blank"
                      rel="noreferrer"
                      className="text-charcoal hover:text-sage transition-colors flex items-center gap-1.5"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3"/></svg>
                      Live Demo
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
  return (
    <section id="contact" className="py-24 md:py-32 bg-charcoal text-white">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <Reveal>
          <p className="text-sage-light text-sm uppercase tracking-[0.3em] mb-4 font-semibold">Contact</p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">Let's Connect</h2>
          <p className="text-white/60 max-w-md mx-auto mb-12 leading-relaxed">
            {personal.bio}
          </p>
        </Reveal>

        <Reveal delay={150}>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href={`mailto:${personal.email}`}
              className="px-8 py-4 bg-sage text-white text-sm uppercase tracking-widest font-semibold hover:bg-sage-dark transition-all duration-300"
            >
              Say Hello
            </a>
            <a
              href={personal.github}
              target="_blank"
              rel="noreferrer"
              className="px-8 py-4 border border-white/30 text-sm uppercase tracking-widest font-semibold hover:bg-white hover:text-charcoal transition-all duration-300"
            >
              GitHub
            </a>
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noreferrer"
              className="px-8 py-4 border border-white/30 text-sm uppercase tracking-widest font-semibold hover:bg-white hover:text-charcoal transition-all duration-300"
            >
              LinkedIn
            </a>
            {personal.resume && (
              <a
                href={personal.resume}
                target="_blank"
                rel="noreferrer"
                className="px-8 py-4 border border-white/30 text-sm uppercase tracking-widest font-semibold hover:bg-white hover:text-charcoal transition-all duration-300"
              >
                Resume
              </a>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Footer({ name }) {
  return (
    <footer className="bg-charcoal-light text-white/40 text-xs text-center py-6 tracking-wider uppercase">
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
