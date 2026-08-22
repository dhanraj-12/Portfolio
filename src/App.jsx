import React, { useEffect, useState } from 'react';

function App() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch('/data/config.json')
      .then(res => res.json())
      .then(json => setData(json))
      .catch(err => console.error(err));
  }, []);

  if (!data) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

  return (
    <div className="max-w-4xl mx-auto px-6 py-20 font-sans">
      
      {/* Hero Section */}
      <header className="mb-24">
        <h1 className="font-serif text-5xl md:text-7xl font-bold mb-4">{data.personal.name}</h1>
        <h2 className="text-xl md:text-2xl text-sage mb-6 font-light">{data.personal.title}</h2>
        <p className="text-lg opacity-80 mb-8 max-w-2xl leading-relaxed">{data.personal.bio}</p>
        
        <div className="flex gap-6 text-sm uppercase tracking-widest font-semibold">
          <a href={data.personal.github} target="_blank" rel="noreferrer" className="hover:text-sage transition-colors">GitHub</a>
          <a href={data.personal.linkedin} target="_blank" rel="noreferrer" className="hover:text-sage transition-colors">LinkedIn</a>
          <a href={`mailto:${data.personal.email}`} className="hover:text-sage transition-colors">Email</a>
        </div>
      </header>

      {/* Experience Section */}
      <section className="mb-24">
        <h3 className="font-serif text-3xl mb-10 border-b border-beige-300 pb-2">Experience</h3>
        <div className="space-y-12">
          {data.experience.map((exp, idx) => (
            <div key={idx} className="md:flex justify-between items-start">
              <div className="md:w-1/3 mb-2 md:mb-0">
                <span className="text-sm uppercase tracking-wider opacity-60 font-semibold">{exp.duration}</span>
              </div>
              <div className="md:w-2/3">
                <h4 className="text-xl font-bold">{exp.role}</h4>
                <div className="text-sage font-medium mb-3">{exp.company}</div>
                <p className="opacity-80 leading-relaxed">{exp.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Projects Section */}
      <section className="mb-24">
        <h3 className="font-serif text-3xl mb-10 border-b border-beige-300 pb-2">Projects</h3>
        <div className="grid md:grid-cols-2 gap-8">
          {data.projects.map((proj, idx) => (
            <div key={idx} className="bg-beige-50 p-8 rounded border border-beige-200 hover:border-sage transition-colors group relative">
              <h4 className="text-xl font-bold mb-2 group-hover:text-sage transition-colors">{proj.name}</h4>
              <p className="opacity-80 mb-6 text-sm leading-relaxed">{proj.description}</p>
              <div className="text-xs uppercase tracking-wider opacity-60 font-semibold mb-6">{proj.tech}</div>
              <a href={proj.link} target="_blank" rel="noreferrer" className="text-sm font-semibold hover:text-sage transition-colors before:absolute before:inset-0">View Project &rarr;</a>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center opacity-50 text-sm py-10">
        &copy; {new Date().getFullYear()} {data.personal.name}. All rights reserved.
      </footer>
    </div>
  );
}

export default App;
