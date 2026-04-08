import { motion } from 'framer-motion';
import { skills, languages } from '../data/profile';

const categoryColors: Record<string, { accent: string; bg: string; border: string }> = {
  'AI & Data Science':   { accent: '#58a6ff', bg: '#58a6ff0d', border: '#58a6ff33' },
  'Robotics & Systems':  { accent: '#3fb950', bg: '#3fb9500d', border: '#3fb95033' },
  'Software Engineering':{ accent: '#bc8cff', bg: '#bc8cff0d', border: '#bc8cff33' },
  'Research Tools':      { accent: '#f78166', bg: '#f781660d', border: '#f7816633' },
};

export default function Skills() {
  return (
    <section id="skills" className="relative py-28 px-6">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 80% 60% at 50% 50%, #21262d12, transparent)',
        }}
      />

      <div className="max-w-6xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <span className="section-label">Expertise</span>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold text-[#e6edf3]">
            Skills &{' '}
            <span style={{ color: '#58a6ff' }}>Technologies</span>
          </h2>
        </motion.div>

        {/* Skills grid */}
        <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-16">
          {Object.entries(skills).map(([category, items], i) => {
            const c = categoryColors[category] ?? { accent: '#58a6ff', bg: '#58a6ff0d', border: '#58a6ff33' };
            return (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="card p-6"
              >
                <div
                  className="text-xs font-mono font-bold mb-5 pb-3"
                  style={{
                    color: c.accent,
                    borderBottom: `1px solid ${c.border}`,
                  }}
                >
                  {category.toUpperCase()}
                </div>
                <div className="flex flex-wrap gap-2">
                  {items.map((skill) => (
                    <motion.span
                      key={skill}
                      whileHover={{ scale: 1.05 }}
                      className="px-2.5 py-1 text-xs rounded-lg font-medium cursor-default"
                      style={{
                        background: c.bg,
                        border: `1px solid ${c.border}`,
                        color: c.accent,
                      }}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Language Skills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="card p-8"
        >
          <h3 className="text-lg font-bold text-[#e6edf3] mb-8">Language Proficiency</h3>
          <div className="grid sm:grid-cols-2 gap-6">
            {languages.map((l, i) => (
              <div key={l.lang}>
                <div className="flex justify-between text-sm mb-2">
                  <span className="font-semibold text-[#e6edf3]">{l.lang}</span>
                  <span className="text-[#8b949e] text-xs">{l.level}</span>
                </div>
                <div className="skill-bar">
                  <motion.div
                    className="skill-fill"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${l.pct}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, delay: i * 0.15, ease: 'easeOut' }}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
