import { motion } from 'framer-motion';
import { MapPin, Calendar } from 'lucide-react';
import { experience, education } from '../data/profile';

export default function Experience() {
  return (
    <section id="experience" className="relative py-28 px-6">
      {/* subtle bg */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 80% 60% at 50% 50%, #21262d14, transparent)',
        }}
      />

      <div className="max-w-6xl mx-auto relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <span className="section-label">Career & Academia</span>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold text-[#e6edf3]">
            Experience &{' '}
            <span style={{ color: '#58a6ff' }}>Education</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Professional Experience */}
          <div>
            <h3 className="text-lg font-semibold text-[#c9d1d9] mb-8 flex items-center gap-3">
              <span
                className="px-3 py-1 text-xs rounded-full font-mono"
                style={{ background: '#58a6ff22', color: '#58a6ff', border: '1px solid #58a6ff44' }}
              >
                WORK
              </span>
              Professional Experience
            </h3>

            <div className="relative pl-6">
              {/* Timeline line */}
              <div
                className="absolute left-0 top-2 bottom-2 w-px"
                style={{ background: 'linear-gradient(to bottom, #58a6ff, #58a6ff22)' }}
              />

              <div className="space-y-8">
                {experience.map((e, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="relative"
                  >
                    {/* Timeline dot */}
                    <div
                      className="absolute -left-6 mt-1.5 w-2.5 h-2.5 rounded-full"
                      style={{
                        background: '#58a6ff',
                        boxShadow: '0 0 8px #58a6ff',
                        transform: 'translateX(-50%)',
                        left: '-1px',
                      }}
                    />

                    <div className="card p-5 ml-2">
                      <div className="flex flex-wrap gap-2 items-start justify-between mb-2">
                        <h4 className="font-bold text-[#e6edf3] text-sm leading-snug">{e.role}</h4>
                        <div className="flex items-center gap-1 text-xs text-[#6e7681] shrink-0">
                          <Calendar size={11} />
                          {e.period}
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 text-xs text-[#58a6ff] mb-3">
                        <MapPin size={11} />
                        {e.org} · {e.location}
                      </div>

                      <ul className="space-y-1.5 mb-3">
                        {e.highlights.map((h, j) => (
                          <li key={j} className="text-xs text-[#8b949e] flex gap-2">
                            <span className="text-[#58a6ff] mt-0.5 shrink-0">▸</span>
                            {h}
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap gap-1.5">
                        {e.tags.map((t) => (
                          <span
                            key={t}
                            className="px-2 py-0.5 text-xs rounded font-mono"
                            style={{
                              background: '#3fb95011',
                              border: '1px solid #3fb95033',
                              color: '#3fb950',
                            }}
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Education */}
          <div>
            <h3 className="text-lg font-semibold text-[#c9d1d9] mb-8 flex items-center gap-3">
              <span
                className="px-3 py-1 text-xs rounded-full font-mono"
                style={{ background: '#bc8cff22', color: '#bc8cff', border: '1px solid #bc8cff44' }}
              >
                EDU
              </span>
              Education
            </h3>

            <div className="space-y-5">
              {education.map((e, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.12 }}
                  className="card p-5"
                >
                  <div className="flex justify-between items-start gap-3 mb-1">
                    <h4 className="font-bold text-[#e6edf3] text-sm">{e.degree}</h4>
                    <span className="text-xs text-[#6e7681] shrink-0 font-mono">{e.period}</span>
                  </div>
                  <p className="text-[#58a6ff] text-xs mb-1">{e.school}</p>
                  <p className="text-[#6e7681] text-xs mb-2">{e.location}</p>
                  <p className="text-[#8b949e] text-xs">{e.detail}</p>
                </motion.div>
              ))}
            </div>

            {/* Teaching side box */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="card p-5 mt-6"
              style={{ borderColor: '#bc8cff33' }}
            >
              <h4 className="font-bold text-[#e6edf3] text-sm mb-3">Academic Tutoring (2013–2020)</h4>
              <div className="grid grid-cols-2 gap-2">
                {[
                  'Machine Learning Lab',
                  'Statistical Pattern Recognition',
                  'Quantum Computing Lab',
                  'Data Structures (C++)',
                  'Semantic Web Lab',
                  'Automata Theory',
                ].map((c) => (
                  <span key={c} className="text-xs text-[#8b949e] flex items-center gap-1.5">
                    <span style={{ color: '#bc8cff' }}>▸</span> {c}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
