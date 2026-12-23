import React from 'react';
import { CONTAINER, Reveal, SectionHeader } from './Icons';

/**
 * Categorized technical stack grid driven directly by config.json.
 */
export function SkillsSection({ skills }) {
  if (!skills || skills.length === 0) return null;

  return (
    <section id="skills" className="py-16 sm:py-20 lg:py-24 bg-[#F7F3EA] border-t border-[#E4DCCB]">
      <div className={CONTAINER}>
        <Reveal>
          <SectionHeader
            eyebrow="Technical Stack"
            title="Tools &amp; Technologies"
            description="Core languages, backend frameworks, databases, and infrastructure tools used across production and systems projects."
          />
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {skills.map((group, idx) => (
            <Reveal key={group.category} delay={idx * 70}>
              <div className="h-full rounded-2xl p-6 bg-white border border-[#DDD4C3] shadow-sm hover:border-[#3F5936]/60 transition-colors duration-300">
                <div className="flex items-center justify-between gap-2 pb-3.5 mb-4 border-b border-[#EAE2D3]">
                  <h3 className="font-serif text-lg font-bold text-[#161615]">
                    {group.category}
                  </h3>
                  <span className="font-mono text-xs font-semibold text-[#3F5936]">
                    {String(group.items.length).padStart(2, '0')}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1.5 text-[13.5px] font-medium bg-[#F2ECE0] text-[#161615] border border-[#E2D9C8] rounded-lg"
                    >
                      {item}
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
