import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { publications } from '../data/profile';

const typeColors: Record<string, { bg: string; border: string; text: string }> = {
  Journal:    { bg: '#58a6ff11', border: '#58a6ff44', text: '#58a6ff' },
  Conference: { bg: '#3fb95011', border: '#3fb95044', text: '#3fb950' },
  Preprint:   { bg: '#818cf811', border: '#818cf844', text: '#818cf8' },
};

export default function Publications() {
  return (
    <section id="publications" className="relative py-28 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <span className="section-label">Research Output</span>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold text-[#e6edf3]">
            Selected{' '}
            <span style={{ color: '#58a6ff' }}>Publications</span>
          </h2>
          <p className="text-[#6e7681] mt-3 text-sm">
            <a
              href="https://scholar.google.com/citations?hl=en&user=FjVpZqQAAAAJ&view_op=list_works&sortby=pubdate"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:text-[#58a6ff] transition-colors underline decoration-cyan-400/30"
            >
              View all on Google Scholar <ExternalLink size={12} />
            </a>
          </p>
        </motion.div>

        <div className="space-y-5">
          {publications.map((p, i) => {
            const colors = typeColors[p.type] ?? typeColors.Journal;
            return (
              <motion.article
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="card p-6 group"
              >
                <div className="flex flex-wrap gap-3 items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <span
                      className="text-2xl font-bold font-mono"
                      style={{ color: '#58a6ff33' }}
                    >
                      {p.year}
                    </span>
                    <span
                      className="px-2 py-0.5 text-xs rounded font-mono"
                      style={{
                        background: colors.bg,
                        border: `1px solid ${colors.border}`,
                        color: colors.text,
                      }}
                    >
                      {p.type}
                    </span>
                  </div>
                  <span
                    className="text-xs text-[#6e7681] italic truncate max-w-xs"
                    title={p.venue}
                  >
                    {p.venue}
                  </span>
                </div>

                <h3 className="text-slate-200 font-semibold text-sm leading-relaxed mb-2 group-hover:text-[#e6edf3] transition-colors">
                  {p.title}
                </h3>
                <p className="text-[#6e7681] text-xs">{p.authors}</p>
              </motion.article>
            );
          })}
        </div>

        {/* Scholar CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-10 text-center"
        >
          <a
            href="https://scholar.google.com/citations?hl=en&user=FjVpZqQAAAAJ&view_op=list_works&sortby=pubdate"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-medium border transition-all duration-300"
            style={{
              borderColor: '#58a6ff44',
              color: '#58a6ff',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.background = '#58a6ff11';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.background = 'transparent';
            }}
          >
            Full Publication List on Google Scholar
            <ExternalLink size={14} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
