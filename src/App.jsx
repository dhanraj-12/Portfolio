import React, { useEffect, useRef, useState } from 'react';

// ---- Utilities ----

const CONTENT = 'max-w-[760px] w-full mx-auto px-6';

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
    <svg className="w-[18px] h-[18px]" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
    </svg>
  ),
  linkedin: (
    <svg className="w-[18px] h-[18px]" fill="currentColor" viewBox="0 0 24 24">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
  ),
  x: (
    <svg className="w-[18px] h-[18px]" fill="currentColor" viewBox="0 0 24 24">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
    </svg>
  ),
  email: (
    <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75"/>
    </svg>
  ),
  external: (
    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3"/>
    </svg>
  ),
  resume: (
    <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9z"/>
    </svg>
  ),
  arrow: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3"/>
    </svg>
  ),
  menu: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 9h16.5m-16.5 6.75h16.5"/>
    </svg>
  ),
  close: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"/>
    </svg>
  ),
};

// ---- Section Components ----

function Navbar({ name }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 768) setMobileOpen(false); };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const navLinks = [
    { href: '#experience', label: 'Experience' },
    { href: '#projects', label: 'Projects' },
    { href: '#competitive', label: 'CP' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-beige-100/90 backdrop-blur-md shadow-[0_1px_0_rgba(0,0,0,0.06)] py-4'
          : 'bg-transparent py-6'
      }`}
    >
      <div className={CONTENT}>
        <div className="flex justify-between items-center">
          <a href="#" className="font-serif text-lg font-semibold tracking-wide text-charcoal">
            {name.split(' ')[0]}
            <span className="text-sage">.</span>
          </a>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map(l => (
              <a
                key={l.href}
                href={l.href}
                className="text-[13px] text-charcoal-muted hover:text-charcoal tracking-wide font-medium transition-colors duration-200"
              >
                {l.label}
              </a>
            ))}
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden text-charcoal-muted hover:text-charcoal transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation"
          >
            {mobileOpen ? Icons.close : Icons.menu}
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          mobileOpen ? 'max-h-60 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="bg-beige-100/95 backdrop-blur-md border-t border-charcoal/5">
          <div className={CONTENT}>
            <div className="flex flex-col py-4 gap-1">
              {navLinks.map(l => (
                <a
                  key={l.href}
                  href={l.href}
                  className="text-sm text-charcoal-muted hover:text-charcoal font-medium py-2.5 transition-colors"
                  onClick={() => setMobileOpen(false)}
                >
                  {l.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}

function Hero({ personal }) {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28">
      <div className={CONTENT}>
        {/* Photo + Name Row */}
        <div className="flex flex-col items-center text-center">
          {/* Photo */}
          <div className="mb-8 animate-fade-in-up">
            <div className="relative group">
              <img
                src={personal.photo || '/photo.jpg'}
                alt={personal.name}
                className="w-28 h-28 sm:w-32 sm:h-32 rounded-full object-cover ring-[3px] ring-beige-300 shadow-lg group-hover:ring-sage/40 transition-all duration-500"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'flex';
                }}
              />
              {/* Initials fallback */}
              <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-beige-200 items-center justify-center text-3xl font-serif font-bold text-charcoal-muted hidden">
                {personal.name.split(' ').map(n => n[0]).join('')}
              </div>
              {/* Status dot */}
              <div className="absolute bottom-1 right-1 w-4 h-4 bg-sage rounded-full border-[3px] border-beige-100 shadow-sm" title="Available" />
            </div>
          </div>

          {/* Name + Title */}
          <div className="animate-fade-in-up" style={{ animationDelay: '80ms' }}>
            <h1 className="font-serif text-4xl sm:text-5xl font-bold mb-3 leading-[1.1] text-charcoal">
              {personal.name}
            </h1>
            <p className="text-sage font-semibold text-sm sm:text-base tracking-wide mb-5">
              {personal.title}
            </p>
          </div>

          {/* Bio */}
          <p
            className="text-charcoal-muted text-[15px] sm:text-base max-w-lg leading-relaxed mb-8 animate-fade-in-up"
            style={{ animationDelay: '160ms' }}
          >
            {personal.bio}
          </p>

          {/* CTA + Socials */}
          <div className="flex flex-col items-center gap-6 animate-fade-in-up" style={{ animationDelay: '240ms' }}>
            {/* Action buttons */}
            <div className="flex items-center gap-3">
              <a
                href={`mailto:${personal.email}`}
                className="inline-flex items-center gap-2 px-6 py-2.5 bg-charcoal text-beige-50 text-[13px] font-semibold tracking-wide rounded-full hover:bg-charcoal-light hover:shadow-lg transition-all duration-300"
              >
                Get in Touch
                {Icons.arrow}
              </a>
              {personal.resume && (
                <a
                  href={personal.resume}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-2.5 border border-charcoal/15 text-charcoal text-[13px] font-semibold tracking-wide rounded-full hover:border-charcoal/30 hover:bg-beige-50 transition-all duration-300"
                >
                  Resume
                </a>
              )}
            </div>

            {/* Social links */}
            <div className="flex items-center gap-1">
              {[
                personal.github && { href: personal.github, icon: Icons.github, label: 'GitHub' },
                personal.linkedin && { href: personal.linkedin, icon: Icons.linkedin, label: 'LinkedIn' },
                personal.x && { href: personal.x, icon: Icons.x, label: 'X' },
                { href: `mailto:${personal.email}`, icon: Icons.email, label: 'Email' },
              ].filter(Boolean).map((link, i) => (
                <a
                  key={i}
                  href={link.href}
                  target={link.href.startsWith('mailto') ? undefined : '_blank'}
                  rel={link.href.startsWith('mailto') ? undefined : 'noreferrer'}
                  className="w-9 h-9 flex items-center justify-center rounded-full text-charcoal-muted hover:text-charcoal hover:bg-beige-200 transition-all duration-200"
                  aria-label={link.label}
                >
                  {link.icon}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ExperienceSection({ experience }) {
  return (
    <section id="experience" className="py-20 md:py-24">
      <div className={CONTENT}>
        <Reveal>
          <div className="mb-12">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-sage mb-2">Career</p>
            <h2 className="font-serif text-3xl sm:text-[2.5rem] font-bold leading-tight">Experience</h2>
          </div>
        </Reveal>

        <div className="space-y-6">
          {experience.map((exp, idx) => (
            <Reveal key={idx} delay={idx * 100}>
              <div className="group relative rounded-xl p-6 sm:p-7 border border-beige-200/80 bg-beige-50/50 hover:border-sage/25 hover:bg-white/60 transition-all duration-300">
                {/* Top row: company + duration */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-1">
                  <h3 className="text-xl sm:text-2xl font-bold text-charcoal group-hover:text-sage-dark transition-colors duration-300">
                    {exp.company}
                  </h3>
                  <span className="text-[11px] uppercase tracking-[0.12em] text-taupe font-semibold flex-shrink-0">
                    {exp.duration}
                  </span>
                </div>

                {/* Role */}
                <p className="text-sage font-semibold text-sm mb-4">{exp.role}</p>

                {/* Description */}
                <p className="text-charcoal-muted text-[14px] leading-[1.7] mb-4">{exp.description}</p>

                {/* Highlights */}
                {exp.highlights && exp.highlights.length > 0 && (
                  <ul className="space-y-2 pt-4 border-t border-beige-200/60">
                    {exp.highlights.map((item, i) => (
                      <li key={i} className="flex items-start gap-3 text-[14px] text-charcoal-muted leading-relaxed">
                        <span className="mt-[7px] w-1 h-1 bg-sage rounded-full flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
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
    <section id="projects" className="py-20 md:py-24">
      <div className={CONTENT}>
        <Reveal>
          <div className="mb-12">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-sage mb-2">Work</p>
            <h2 className="font-serif text-3xl sm:text-[2.5rem] font-bold leading-tight">Projects</h2>
          </div>
        </Reveal>

        <div className="space-y-5">
          {projects.map((proj, idx) => (
            <Reveal key={idx} delay={idx * 100}>
              <div className="group rounded-xl p-6 sm:p-7 border border-beige-200/80 bg-beige-50/50 hover:border-sage/25 hover:bg-white/60 transition-all duration-300">
                {/* Project name */}
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg sm:text-xl font-bold text-charcoal group-hover:text-sage-dark transition-colors duration-300">
                    {proj.name}
                  </h3>
                  <div className="flex items-center gap-2">
                    {proj.github && (
                      <a
                        href={proj.github}
                        target="_blank"
                        rel="noreferrer"
                        className="w-8 h-8 flex items-center justify-center rounded-full text-charcoal-muted hover:text-charcoal hover:bg-beige-200 transition-all duration-200"
                        aria-label={`${proj.name} source code`}
                      >
                        {Icons.github}
                      </a>
                    )}
                    {proj.live && (
                      <a
                        href={proj.live}
                        target="_blank"
                        rel="noreferrer"
                        className="w-8 h-8 flex items-center justify-center rounded-full text-charcoal-muted hover:text-charcoal hover:bg-beige-200 transition-all duration-200"
                        aria-label={`${proj.name} live demo`}
                      >
                        {Icons.external}
                      </a>
                    )}
                  </div>
                </div>

                {/* Description */}
                <p className="text-charcoal-muted text-[14px] leading-[1.7] mb-5">
                  {proj.description}
                </p>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-1.5">
                  {(Array.isArray(proj.tech) ? proj.tech : proj.tech.split(', ')).map((t, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 text-[11px] font-medium tracking-wide bg-beige-200/60 text-charcoal-muted rounded-md"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---- Competitive Programming Section (Live Fetching) ----

const API_BASE = 'https://competeapi.vercel.app/user';

// Fetch and normalize stats from each platform
async function fetchLeetCode(handle) {
  const res = await fetch(`${API_BASE}/leetcode/${handle}/`);
  if (!res.ok) throw new Error('LeetCode API error');
  const json = await res.json();
  const d = json.data || json;
  const user = d.matchedUser || {};
  const contest = d.userContestRanking || {};
  const acStats = user.submitStats?.acSubmissionNum || [];
  const totalSolved = acStats.find(s => s.difficulty === 'All')?.count || 0;
  return {
    rating: Math.round(contest.rating || 0),
    maxRating: Math.round(contest.rating || 0),
    problemsSolved: totalSolved,
    contests: contest.attendedContestsCount || 0,
    ratingHistory: null, // LeetCode contest history not available via this API
  };
}

async function fetchCodeforces(handle) {
  const res = await fetch(`${API_BASE}/codeforces/${handle}/`);
  if (!res.ok) throw new Error('Codeforces API error');
  const json = await res.json();
  const userInfo = json[0] || {};
  const ratingsData = json[1]?.ratings || [];

  // Sample the rating history to keep the chart readable (last 20 contests max)
  const sampled = ratingsData.length > 20
    ? ratingsData.filter((_, i) => {
        const step = Math.max(1, Math.floor((ratingsData.length - 1) / 19));
        return i % step === 0 || i === ratingsData.length - 1;
      }).slice(0, 20)
    : ratingsData;

  const ratingHistory = sampled.map(r => {
    const d = new Date(r.ratingUpdateTimeSeconds * 1000);
    const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    return {
      date: `${months[d.getMonth()]} ${String(d.getFullYear()).slice(-2)}`,
      rating: r.newRating,
      contest: r.contestName,
    };
  });

  return {
    rating: userInfo.rating || 0,
    maxRating: userInfo.maxRating || 0,
    problemsSolved: null, // not provided by this endpoint
    contests: ratingsData.length,
    rank: userInfo.rank,
    ratingHistory,
  };
}

async function fetchCodeChef(handle) {
  const res = await fetch(`${API_BASE}/codechef/${handle}/`);
  if (!res.ok) throw new Error('CodeChef API error');
  const json = await res.json();
  // Parse global rank - API returns it with whitespace/newlines
  const globalRankRaw = json.global_rank || '';
  const globalRank = globalRankRaw.toString().replace(/\s+/g, '').trim();
  return {
    rating: json.rating_number || 0,
    maxRating: json.max_rank || json.rating_number || 0,
    problemsSolved: null,
    contests: null,
    rank: json.rating || '', // Stars like "3★"
    globalRank: globalRank && globalRank !== 'Inactive' ? globalRank : null,
    ratingHistory: null,
  };
}

// Loading skeleton for a platform card
function CardSkeleton() {
  return (
    <div className="rounded-xl p-5 border border-beige-200/80 bg-beige-50/50 animate-pulse">
      <div className="flex items-center gap-2 mb-3">
        <div className="w-2 h-2 rounded-full bg-beige-300" />
        <div className="h-4 w-20 bg-beige-200 rounded" />
      </div>
      <div className="h-3 w-16 bg-beige-200/60 rounded mb-4" />
      <div className="grid grid-cols-2 gap-x-4 gap-y-3">
        <div><div className="h-2 w-10 bg-beige-200/60 rounded mb-1.5" /><div className="h-6 w-14 bg-beige-200 rounded" /></div>
        <div><div className="h-2 w-10 bg-beige-200/60 rounded mb-1.5" /><div className="h-6 w-14 bg-beige-200 rounded" /></div>
        <div><div className="h-2 w-10 bg-beige-200/60 rounded mb-1.5" /><div className="h-4 w-10 bg-beige-200 rounded" /></div>
        <div><div className="h-2 w-10 bg-beige-200/60 rounded mb-1.5" /><div className="h-4 w-10 bg-beige-200 rounded" /></div>
      </div>
    </div>
  );
}

function RatingChart({ ratingHistory, color }) {
  const padding = { top: 24, right: 16, bottom: 40, left: 48 };
  const width = 680;
  const height = 280;
  const chartW = width - padding.left - padding.right;
  const chartH = height - padding.top - padding.bottom;

  if (!ratingHistory || ratingHistory.length < 2) return null;

  const allRatings = ratingHistory.map(r => r.rating);
  const minR = Math.floor(Math.min(...allRatings) / 100) * 100;
  const maxR = Math.ceil(Math.max(...allRatings) / 100) * 100;
  const rangeR = maxR - minR || 1;

  const numPoints = ratingHistory.length;
  const toX = (i) => padding.left + (i / (numPoints - 1)) * chartW;
  const toY = (r) => padding.top + (1 - (r - minR) / rangeR) * chartH;

  // Y axis grid lines
  const ySteps = [];
  const yIncrement = rangeR > 600 ? 200 : 100;
  for (let r = minR; r <= maxR; r += yIncrement) {
    ySteps.push(r);
  }

  const pathD = ratingHistory.map((pt, i) => {
    const x = toX(i);
    const y = toY(pt.rating);
    return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(' ');

  // Gradient fill path
  const areaD = `${pathD} L${toX(numPoints - 1).toFixed(1)},${(padding.top + chartH).toFixed(1)} L${toX(0).toFixed(1)},${(padding.top + chartH).toFixed(1)} Z`;

  const [tooltip, setTooltip] = useState(null);

  // Determine which X labels to show
  const labelStep = numPoints > 12 ? Math.ceil(numPoints / 8) : numPoints > 6 ? 2 : 1;

  return (
    <div className="relative w-full overflow-x-auto">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-auto"
        style={{ minWidth: '400px' }}
        onMouseLeave={() => setTooltip(null)}
      >
        <defs>
          <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.15" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Grid lines */}
        {ySteps.map(r => (
          <g key={r}>
            <line
              x1={padding.left} y1={toY(r)}
              x2={width - padding.right} y2={toY(r)}
              stroke="currentColor" className="text-beige-300"
              strokeWidth="0.5" strokeDasharray="4,4"
            />
            <text
              x={padding.left - 8} y={toY(r) + 4}
              textAnchor="end" className="text-charcoal-muted/50"
              fill="currentColor" fontSize="10" fontFamily="Inter, sans-serif"
            >{r}</text>
          </g>
        ))}

        {/* X axis labels */}
        {ratingHistory.map((pt, i) => {
          if (i % labelStep !== 0 && i !== numPoints - 1) return null;
          return (
            <text
              key={i} x={toX(i)} y={height - 6}
              textAnchor="middle" className="text-charcoal-muted/50"
              fill="currentColor" fontSize="10" fontFamily="Inter, sans-serif"
            >{pt.date}</text>
          );
        })}

        {/* Area fill */}
        <path d={areaD} fill="url(#areaGrad)" />

        {/* Line */}
        <path
          d={pathD} fill="none" stroke={color}
          strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
        />

        {/* Data points + hover targets */}
        {ratingHistory.map((pt, i) => (
          <g key={i}>
            <circle cx={toX(i)} cy={toY(pt.rating)} r="2.5" fill={color}
              style={{ opacity: tooltip ? (tooltip.idx === i ? 1 : 0.3) : 0.7 }}
              className="transition-opacity duration-150"
            />
            <circle
              cx={toX(i)} cy={toY(pt.rating)} r="12" fill="transparent"
              onMouseEnter={() => setTooltip({ idx: i, ...pt, x: toX(i), y: toY(pt.rating) })}
              className="cursor-pointer"
            />
          </g>
        ))}

        {/* Hover crosshair */}
        {tooltip && (
          <line
            x1={tooltip.x} y1={padding.top}
            x2={tooltip.x} y2={padding.top + chartH}
            stroke={color} strokeWidth="1" strokeDasharray="3,3" opacity="0.3"
          />
        )}
      </svg>

      {/* Tooltip */}
      {tooltip && (
        <div
          className="absolute pointer-events-none bg-charcoal text-white text-[11px] px-3 py-2 rounded-lg shadow-lg max-w-[220px]"
          style={{
            left: `${(tooltip.x / width) * 100}%`,
            top: `${(tooltip.y / height) * 100}%`,
            transform: `translate(${tooltip.x > width * 0.7 ? '-100%' : '0'}, -130%)`,
          }}
        >
          <p className="font-semibold text-[12px]" style={{ color }}>{tooltip.rating}</p>
          <p className="text-white/50 text-[10px] mt-0.5">{tooltip.date}{tooltip.contest ? ` - ${tooltip.contest}` : ''}</p>
        </div>
      )}
    </div>
  );
}

function CompetitiveSection({ competitive }) {
  const [liveData, setLiveData] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!competitive || competitive.length === 0) return;

    const fetchAll = async () => {
      const results = {};
      await Promise.allSettled(
        competitive.map(async (p) => {
          try {
            let stats;
            if (p.platform === 'LeetCode') stats = await fetchLeetCode(p.handle);
            else if (p.platform === 'Codeforces') stats = await fetchCodeforces(p.handle);
            else if (p.platform === 'CodeChef') stats = await fetchCodeChef(p.handle);
            results[p.platform] = stats;
          } catch (e) {
            console.warn(`Failed to fetch ${p.platform} stats:`, e);
            results[p.platform] = null;
          }
        })
      );
      setLiveData(results);
      setLoading(false);
    };

    fetchAll();
  }, [competitive]);

  if (!competitive || competitive.length === 0) return null;

  // Find the platform with rating history for the chart (Codeforces)
  const chartPlatform = competitive.find(p => liveData[p.platform]?.ratingHistory?.length > 1);

  return (
    <section id="competitive" className="py-20 md:py-24">
      <div className={CONTENT}>
        <Reveal>
          <div className="mb-12">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-sage mb-2">Problem Solving</p>
            <h2 className="font-serif text-3xl sm:text-[2.5rem] font-bold leading-tight">Competitive Programming</h2>
          </div>
        </Reveal>

        {/* Platform cards */}
        <Reveal delay={100}>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
            {loading
              ? competitive.map((p) => <CardSkeleton key={p.platform} />)
              : competitive.map((p) => {
                  const stats = liveData[p.platform];
                  const failed = !stats;
                  return (
                    <a
                      key={p.platform}
                      href={p.profileUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="group rounded-xl p-5 border border-beige-200/80 bg-beige-50/50 hover:border-sage/25 hover:bg-white/60 transition-all duration-300"
                    >
                      {/* Platform name */}
                      <div className="flex items-center gap-2 mb-3">
                        <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: p.color }} />
                        <span className="text-sm font-bold text-charcoal group-hover:text-sage-dark transition-colors">
                          {p.platform}
                        </span>
                        <svg className="w-3 h-3 text-charcoal-muted/30 group-hover:text-sage ml-auto transition-colors" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25"/>
                        </svg>
                      </div>

                      {/* Handle */}
                      <p className="text-[12px] text-charcoal-muted/60 mb-4 font-mono">@{p.handle}</p>

                      {failed ? (
                        <p className="text-[12px] text-charcoal-muted/40 italic">Unable to load stats</p>
                      ) : (
                        <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                          <div>
                            <p className="text-[10px] uppercase tracking-wider text-charcoal-muted/40 font-medium">Rating</p>
                            <p className="text-lg font-bold" style={{ color: p.color }}>
                              {stats.rating || '-'}
                            </p>
                          </div>
                          <div>
                            <p className="text-[10px] uppercase tracking-wider text-charcoal-muted/40 font-medium">Max</p>
                            <p className="text-lg font-bold text-charcoal-muted">{stats.maxRating || '-'}</p>
                          </div>
                          {stats.problemsSolved != null && (
                            <div>
                              <p className="text-[10px] uppercase tracking-wider text-charcoal-muted/40 font-medium">Solved</p>
                              <p className="text-sm font-semibold text-charcoal">{stats.problemsSolved}</p>
                            </div>
                          )}
                          {stats.contests != null && (
                            <div>
                              <p className="text-[10px] uppercase tracking-wider text-charcoal-muted/40 font-medium">Contests</p>
                              <p className="text-sm font-semibold text-charcoal">{stats.contests}</p>
                            </div>
                          )}
                          {stats.rank && (
                            <div>
                              <p className="text-[10px] uppercase tracking-wider text-charcoal-muted/40 font-medium">Rank</p>
                              <p className="text-sm font-semibold text-charcoal capitalize">{stats.rank}</p>
                            </div>
                          )}
                          {stats.globalRank && (
                            <div>
                              <p className="text-[10px] uppercase tracking-wider text-charcoal-muted/40 font-medium">Global</p>
                              <p className="text-sm font-semibold text-charcoal">#{stats.globalRank}</p>
                            </div>
                          )}
                        </div>
                      )}
                    </a>
                  );
                })
            }
          </div>
        </Reveal>

        {/* Rating chart - shows Codeforces history (the only platform with full history) */}
        {/* {!loading && chartPlatform && (
          <Reveal delay={200}>
            <div className="rounded-xl p-5 sm:p-6 border border-beige-200/80 bg-beige-50/50">
              <div className="flex items-center justify-between mb-5">
                <p className="text-[12px] font-semibold text-charcoal-muted uppercase tracking-wider">
                  {chartPlatform.platform} Rating History
                </p>
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-[2px] rounded-full" style={{ backgroundColor: chartPlatform.color }} />
                  <span className="text-[10px] text-charcoal-muted/60 font-medium">{chartPlatform.platform}</span>
                </div>
              </div>
              <RatingChart
                ratingHistory={liveData[chartPlatform.platform].ratingHistory}
                color={chartPlatform.color}
              />
            </div>
          </Reveal>
        )} */}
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
    <section id="contact" className="py-20 md:py-24 border-t border-beige-200/60">
      <div className={`${CONTENT} text-center`}>
        <Reveal>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-sage mb-2">Connect</p>
          <h2 className="font-serif text-3xl sm:text-[2.5rem] font-bold mb-4">Let's Talk</h2>
          <p className="text-charcoal-muted text-[15px] max-w-md mx-auto leading-relaxed mb-8">
            Open to opportunities, collaborations, and conversations about interesting problems.
          </p>
        </Reveal>

        <Reveal delay={100}>
          <a
            href={`mailto:${personal.email}`}
            className="inline-flex items-center gap-2 px-7 py-3 bg-charcoal text-beige-50 text-[13px] font-semibold tracking-wide rounded-full hover:bg-charcoal-light hover:shadow-lg transition-all duration-300 mb-10"
          >
            Say Hello
            {Icons.arrow}
          </a>
        </Reveal>

        <Reveal delay={200}>
          <div className="flex justify-center items-center gap-1">
            {socialLinks.map((link, idx) => (
              <a
                key={idx}
                href={link.href}
                target={link.href.startsWith('mailto') ? undefined : '_blank'}
                rel={link.href.startsWith('mailto') ? undefined : 'noreferrer'}
                className="group flex flex-col items-center gap-1.5 px-3 py-2"
                aria-label={link.label}
              >
                <span className="w-10 h-10 rounded-full border border-beige-300 flex items-center justify-center text-charcoal-muted group-hover:text-charcoal group-hover:border-sage/40 group-hover:bg-beige-50 transition-all duration-200">
                  {link.icon}
                </span>
                <span className="text-[10px] font-medium tracking-wider text-charcoal-muted/50 group-hover:text-charcoal-muted transition-colors">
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
    <footer className="py-8 text-center">
      <div className={CONTENT}>
        <div className="border-t border-beige-200/60 pt-8">
          <p className="text-[11px] text-charcoal-muted/40 tracking-wider font-medium">
            &copy; {new Date().getFullYear()} {name}
          </p>
        </div>
      </div>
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
      <div className="min-h-screen flex items-center justify-center bg-beige-100">
        <div className="w-5 h-5 border-2 border-sage/30 border-t-sage rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="font-sans bg-beige-100 text-charcoal min-h-screen">
      <Navbar name={data.personal.name} />
      <Hero personal={data.personal} />
      <div className={CONTENT}>
        <div className="h-px bg-beige-200/60" />
      </div>
      <ExperienceSection experience={data.experience} />
      <div className={CONTENT}>
        <div className="h-px bg-beige-200/60" />
      </div>
      <ProjectsSection projects={data.projects} />
      {data.competitive && (
        <>
          <div className={CONTENT}>
            <div className="h-px bg-beige-200/60" />
          </div>
          <CompetitiveSection competitive={data.competitive} />
        </>
      )}
      <ContactSection personal={data.personal} />
      <Footer name={data.personal.name} />
    </div>
  );
}

export default App;
