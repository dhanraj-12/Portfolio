import React, { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ExperienceSection } from './components/ExperienceSection';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { CompetitiveSection } from './components/CompetitiveSection';
import { ContactSection, Footer } from './components/ContactSection';

function App() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch('/data/config.json')
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((json) => setData(json))
      .catch((err) => {
        console.error('Failed to load config.json:', err);
        setError(true);
      });
  }, []);

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F7F3EA] text-[#161615] px-6 text-center">
        <p className="text-base font-medium">Unable to load portfolio configuration.</p>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F7F3EA]">
        <div className="w-6 h-6 border-2 border-[#3F5936]/30 border-t-[#3F5936] rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="font-sans bg-[#F7F3EA] text-[#161615] min-h-screen">
      <Navbar name={data.personal.name} email={data.personal.email} />
      <main>
        <Hero personal={data.personal} education={data.education} />
        <ExperienceSection
          experience={data.experience}
          education={data.education}
          leadership={data.leadership}
        />
        <ProjectsSection projects={data.projects} />
        <SkillsSection skills={data.skills} />
        <CompetitiveSection
          competitive={data.competitive}
          achievements={data.achievements}
        />
        <ContactSection personal={data.personal} />
      </main>
      <Footer name={data.personal.name} />
    </div>
  );
}

export default App;
