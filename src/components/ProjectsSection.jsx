import React from 'react';
import { CONTAINER, Icons, Reveal, SectionHeader } from './Icons';

function ProjectLinks({ proj }) {
  return (
    <div className="flex flex-wrap items-center gap-2.5">
      {proj.live && (
        <a
          href={proj.live}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[13.5px] font-semibold bg-[#161615] text-[#FCF9F3] hover:bg-[#2E2D2A] transition-all duration-200"
        >
          Live Website
          {Icons.external}
        </a>
      )}
      {proj.github && (
        <a
          href={proj.github}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-[13.5px] font-semibold border border-[#CFC5B2] bg-[#FAF7F0] text-[#161615] hover:border-[#161615] hover:bg-[#F2ECE0] transition-all duration-200"
        >
          {Icons.github}
          Source
        </a>
      )}
    </div>
  );
}

function FeaturedProjectCard({ proj }) {
  const tags = Array.isArray(proj.tech) ? proj.tech : proj.tech.split(', ');

  return (
    <Reveal>
      <article className="rounded-2xl p-6 sm:p-8 lg:p-9 bg-white border border-[#3F5936]/40 shadow-sm mb-6">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 pb-6 border-b border-[#EAE2D3]">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#3F5936]/10 border border-[#3F5936]/25 mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#3F5936]" />
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#3F5936]">
                Featured Systems Project
              </span>
            </div>

            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#161615] tracking-tight">
              {proj.name}
            </h3>
            {proj.tagline && (
              <p className="text-[15.5px] font-semibold text-[#3F5936] mt-1.5">
                {proj.tagline}
              </p>
            )}
          </div>

          <ProjectLinks proj={proj} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-8 pt-6 items-start">
          <div>
            <p className="text-[#4A4741] text-[16px] leading-[1.72] mb-5">
              {proj.description}
            </p>

            {proj.highlights && proj.highlights.length > 0 && (
              <ul className="space-y-2.5 mb-6">
                {proj.highlights.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-[15px] text-[#2A2A27] leading-relaxed">
                    <span className="mt-[9px] w-1.5 h-1.5 bg-[#3F5936] rounded-full flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}

            <div className="flex flex-wrap gap-2">
              {tags.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 text-[13px] font-mono font-medium bg-[#F2ECE0] text-[#161615] border border-[#E2D9C8] rounded-md"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Metrics spotlight panel */}
          {proj.metrics && proj.metrics.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3.5">
              {proj.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-xl p-4 bg-[#F7F3EA] border border-[#DDD4C3]"
                >
                  <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#6C665C] font-semibold mb-1">
                    {metric.label}
                  </p>
                  <p className="font-serif text-xl sm:text-2xl font-bold text-[#161615]">
                    {metric.value}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </article>
    </Reveal>
  );
}

/**
 * Projects section rendering a flagship spotlight card followed by a balanced 2-column grid.
 */
export function ProjectsSection({ projects }) {
  if (!projects || projects.length === 0) return null;

  const featured = projects.find((p) => p.featured) || projects[0];
  const rest = projects.filter((p) => p !== featured);

  return (
    <section id="projects" className="py-16 sm:py-20 lg:py-24 bg-[#F7F3EA] border-t border-[#E4DCCB]">
      <div className={CONTAINER}>
        <Reveal>
          <SectionHeader
            eyebrow="Selected Work"
            title="Engineering Projects"
            description="Systems infrastructure, AI retrieval pipelines, cloud workflows, and low-level networking."
          />
        </Reveal>

        {featured && <FeaturedProjectCard proj={featured} />}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {rest.map((proj, idx) => {
            const tags = Array.isArray(proj.tech) ? proj.tech : proj.tech.split(', ');
            return (
              <Reveal key={proj.name} delay={idx * 70}>
                <article className="h-full flex flex-col justify-between rounded-2xl p-6 sm:p-7 bg-white border border-[#DDD4C3] shadow-sm hover:border-[#3F5936]/60 hover:shadow-md transition-all duration-300">
                  <div>
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <div>
                        <span className="font-mono text-xs font-semibold text-[#6C665C]">
                          0{idx + 2}
                        </span>
                        <h3 className="font-serif text-[1.45rem] font-bold text-[#161615] leading-snug">
                          {proj.name}
                        </h3>
                      </div>
                      <ProjectLinks proj={proj} />
                    </div>

                    {proj.tagline && (
                      <p className="text-[14.5px] font-semibold text-[#3F5936] mb-3">
                        {proj.tagline}
                      </p>
                    )}

                    <p className="text-[#4A4741] text-[15.5px] leading-[1.68] mb-4">
                      {proj.description}
                    </p>

                    {proj.highlights && proj.highlights.length > 0 && (
                      <ul className="space-y-2 mb-5 pt-3 border-t border-[#EAE2D3]">
                        {proj.highlights.map((item, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2.5 text-[14.5px] text-[#2A2A27] leading-relaxed"
                          >
                            <span className="mt-[8px] w-1.5 h-1.5 bg-[#3F5936] rounded-full flex-shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-2 pt-3">
                    {tags.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 text-[12.5px] font-mono font-medium bg-[#F2ECE0] text-[#161615] border border-[#E2D9C8] rounded-md"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
