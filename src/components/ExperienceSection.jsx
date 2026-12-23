import React from 'react';
import { CONTAINER, Icons, Reveal, SectionHeader } from './Icons';

/**
 * Group experience entries by company while preserving order so multiple roles
 * at the same organization render in a single consolidated timeline card.
 */
function groupByCompany(experience) {
  const groups = [];
  const indexByCompany = new Map();

  for (const item of experience) {
    const key = item.company;
    if (!indexByCompany.has(key)) {
      indexByCompany.set(key, groups.length);
      groups.push({ company: key, roles: [item] });
    } else {
      groups[indexByCompany.get(key)].roles.push(item);
    }
  }

  return groups;
}

/**
 * Consolidated company timeline cards paired cleanly beside Education.
 */
export function ExperienceSection({ experience, education }) {
  const companyGroups = groupByCompany(experience || []);

  return (
    <section id="experience" className="py-16 sm:py-20 lg:py-24 bg-[#F7F3EA]">
      <div className={CONTAINER}>
        <Reveal>
          <SectionHeader
            eyebrow="Career & Academics"
            title="Experience & Education"
            description="Production engineering experience at UBS paired with undergraduate study in Information Technology."
          />
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-[1.55fr_1fr] gap-6 lg:gap-8 items-start">
          {/* Experience Column */}
          <div className="space-y-5">
            {companyGroups.map((group, groupIdx) => (
              <Reveal key={group.company} delay={groupIdx * 80}>
                <article className="rounded-2xl p-6 sm:p-7 bg-white border border-[#DDD4C3] shadow-sm hover:border-[#3F5936]/60 transition-colors duration-300">
                  {/* Company Header */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-6 border-b border-[#EAE2D3]">
                    <h3 className="font-serif text-2xl font-bold text-[#161615]">
                      {group.company}
                    </h3>
                    {group.roles.length > 1 && (
                      <span className="font-mono text-xs font-medium text-[#6C665C] bg-[#F2ECE0] px-3 py-1 rounded-full border border-[#E2D9C8]">
                        {group.roles.length} Roles
                      </span>
                    )}
                  </div>

                  {/* Role Milestones */}
                  <div>
                    {group.roles.map((exp, idx) => {
                      const isUpcoming = (exp.status || '').toLowerCase() === 'upcoming';
                      const showStatusPill =
                        exp.status &&
                        exp.status.toLowerCase() !== (exp.duration || '').toLowerCase();
                      const isFirst = idx === 0;
                      const isLast = idx === group.roles.length - 1;

                      return (
                        <div
                          key={`${exp.role}-${idx}`}
                          className={`relative pl-6 ${!isFirst ? 'pt-6' : ''} ${
                            !isLast ? 'pb-6 border-b border-[#EAE2D3]' : ''
                          }`}
                        >
                          {/* Continuous timeline line */}
                          {!isFirst && (
                            <span
                              className="absolute left-[4px] top-0 h-[14px] w-px bg-[#DDD4C3]"
                              aria-hidden="true"
                            />
                          )}
                          {!isLast && (
                            <span
                              className="absolute left-[4px] bottom-0 w-px bg-[#DDD4C3]"
                              style={{ top: isFirst ? '18px' : '42px' }}
                              aria-hidden="true"
                            />
                          )}

                          {/* Timeline node */}
                          <span
                            className={`absolute left-0 w-2.5 h-2.5 rounded-full ring-4 ring-white ${
                              isUpcoming ? 'bg-[#3F5936]' : 'bg-[#6C665C]'
                            }`}
                            style={{ top: isFirst ? '7px' : '31px' }}
                            aria-hidden="true"
                          />

                          <div className="flex flex-wrap items-start justify-between gap-2.5 mb-2.5">
                            <div className="flex flex-wrap items-center gap-2.5">
                              <h4 className="text-[17.5px] font-bold text-[#161615]">
                                {exp.role}
                              </h4>
                              {showStatusPill && (
                                <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold tracking-wide bg-[#F2ECE0] text-[#4A4741] border border-[#DDD4C3]">
                                  {exp.status}
                                </span>
                              )}
                            </div>

                            <span
                              className={`font-mono text-xs font-semibold uppercase tracking-[0.1em] px-3 py-1 rounded-md border ${
                                isUpcoming
                                  ? 'bg-[#3F5936]/10 text-[#3F5936] border-[#3F5936]/25'
                                  : 'bg-[#F2ECE0] text-[#6C665C] border-[#E2D9C8]'
                              }`}
                            >
                              {exp.duration}
                            </span>
                          </div>

                          <p className="text-[#4A4741] text-[15.5px] leading-[1.68] mb-3.5">
                            {exp.description}
                          </p>

                          {exp.highlights && exp.highlights.length > 0 && (
                            <ul className="space-y-2">
                              {exp.highlights.map((item, i) => (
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
                      );
                    })}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {/* Education Column */}
          {education && (
            <Reveal delay={100}>
              <aside className="rounded-2xl p-6 sm:p-7 bg-white border border-[#DDD4C3] shadow-sm">
                <div className="flex items-center gap-3 pb-5 mb-5 border-b border-[#EAE2D3]">
                  <div className="w-10 h-10 rounded-xl bg-[#161615] text-[#FCF9F3] flex items-center justify-center">
                    {Icons.gradCap}
                  </div>
                  <div>
                    <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#3F5936] block">
                      Education
                    </span>
                    <span className="text-xs text-[#6C665C] font-medium">
                      Undergraduate Degree
                    </span>
                  </div>
                </div>

                <h3 className="font-serif text-xl sm:text-[1.4rem] font-bold text-[#161615] leading-snug mb-2">
                  {education.institution}
                </h3>

                <p className="text-[16px] font-semibold text-[#3F5936] mb-5">
                  {education.degree}
                </p>

                {education.focus && (
                  <div className="pt-5 border-t border-[#EAE2D3]">
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#6C665C] font-semibold mb-2.5">
                      Core Focus &amp; Coursework
                    </p>
                    <p className="text-[15px] text-[#4A4741] leading-[1.68]">
                      {education.focus}
                    </p>
                  </div>
                )}
              </aside>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
