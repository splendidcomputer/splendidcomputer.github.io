import { motion } from 'framer-motion';
import { Mail, MapPin, ExternalLink, BookOpen } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { profile } from '../data/profile';

const contactItems = [
  {
    icon: <Mail size={20} />,
    label: 'University Email',
    value: profile.email,
    href: `mailto:${profile.email}`,
  },
  {
    icon: <Mail size={20} />,
    label: 'IEEE Email',
    value: profile.emailAlt,
    href: `mailto:${profile.emailAlt}`,
  },
  {
    icon: <MapPin size={20} />,
    label: 'Location',
    value: 'Felix-Hausdorff-Straße 18, 17489 Greifswald, Germany',
    href: 'https://www.openstreetmap.org/?mlat=54.0913&mlon=13.3847#map=16/54.0913/13.3847',
  },
];

const socialLinks = [
  {
    icon: <FaGithub size={22} />,
    label: 'GitHub',
    href: `https://github.com/${profile.github}`,
    desc: 'splendidcomputer',
  },
  {
    icon: <BookOpen size={22} />,
    label: 'Google Scholar',
    href: profile.scholar,
    desc: 'Research papers & citations',
  },
  {
    icon: <ExternalLink size={22} />,
    label: 'University Profile',
    href: profile.universityProfile,
    desc: 'datascience.uni-greifswald.de',
  },
];

export default function Contact() {
  return (
    <section id="contact" className="relative py-28 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <span className="section-label">Get in Touch</span>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold text-[#e6edf3]">
            Let's{' '}
            <span style={{ color: '#58a6ff' }}>Connect</span>
          </h2>
          <p className="text-[#8b949e] mt-4 max-w-xl mx-auto">
            Interested in collaboration, PhD research discussions, or AI & robotics projects?
            Feel free to reach out.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            {contactItems.map((item, i) => (
              <motion.a
                key={i}
                href={item.href}
                target={item.href.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="card flex items-start gap-4 p-5 group no-underline"
              >
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0 transition-all duration-300"
                  style={{
                    background: '#58a6ff11',
                    border: '1px solid #58a6ff33',
                    color: '#58a6ff',
                  }}
                >
                  {item.icon}
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-[#6e7681] mb-1">{item.label}</p>
                  <p className="text-[#c9d1d9] text-sm group-hover:text-[#58a6ff] transition-colors truncate">
                    {item.value}
                  </p>
                </div>
              </motion.a>
            ))}

            {/* Terminal-style info block */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.35 }}
              className="card p-5 font-mono text-xs"
              style={{ borderColor: '#58a6ff22' }}
            >
              <div className="flex items-center gap-2 mb-3">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
                <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
                <span className="ml-2 text-slate-600 text-xs">terminal</span>
              </div>
              <div className="space-y-1.5">
                <p><span style={{ color: '#58a6ff' }}>$</span> <span className="text-[#8b949e]">whoami</span></p>
                <p className="text-[#c9d1d9] pl-2">Mostafa Razavi Ghods</p>
                <p><span style={{ color: '#58a6ff' }}>$</span> <span className="text-[#8b949e]">cat research_focus.txt</span></p>
                <p className="text-[#c9d1d9] pl-2">Multimodal Behavior Analysis</p>
                <p className="text-[#c9d1d9] pl-2">Human-Robot Interaction</p>
                <p className="text-[#c9d1d9] pl-2">LLM Fine-tuning &amp; RAG</p>
                <p><span style={{ color: '#58a6ff' }}>$</span> <span className="text-[#8b949e]">echo $ROBOT</span></p>
                <p className="text-[#c9d1d9] pl-2">Franka Research 3 + ROS2</p>
                <p><span style={{ color: '#58a6ff' }}>$</span> <span className="cursor text-[#6e7681]">_</span></p>
              </div>
            </motion.div>
          </motion.div>

          {/* Social links */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-4"
          >
            {socialLinks.map((s, i) => (
              <motion.a
                key={i}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                className="card flex items-center gap-4 p-5 group no-underline"
                style={{ textDecoration: 'none' }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300 group-hover:scale-110"
                  style={{
                    background: 'linear-gradient(135deg, #58a6ff22, #3fb95011)',
                    border: '1px solid #58a6ff44',
                    color: '#58a6ff',
                  }}
                >
                  {s.icon}
                </div>
                <div>
                  <p className="font-semibold text-[#e6edf3] text-sm group-hover:text-[#58a6ff] transition-colors">
                    {s.label}
                  </p>
                  <p className="text-[#6e7681] text-xs mt-0.5">{s.desc}</p>
                </div>
                <ExternalLink
                  size={14}
                  className="ml-auto text-slate-600 group-hover:text-[#58a6ff] transition-colors shrink-0"
                />
              </motion.a>
            ))}

            {/* References teaser */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="card p-6 mt-2"
            >
              <h4 className="font-bold text-[#e6edf3] text-sm mb-4">Academic References</h4>
              <div className="space-y-4">
                {[
                  { name: 'Prof. Kristina Yordanova', title: 'Head of Data Science, Uni Greifswald', email: 'kristina.yordanova@uni-greifswald.de' },
                  { name: 'Prof. Dr.-Ing. Dagmar Waltemath', title: 'Head of DIZ, University Medicine Greifswald', email: 'dagmar.waltemath@med.uni-greifswald.de' },
                ].map((r) => (
                  <div key={r.name} className="border-l-2 pl-3" style={{ borderColor: '#58a6ff44' }}>
                    <p className="text-[#e6edf3] text-xs font-semibold">{r.name}</p>
                    <p className="text-[#6e7681] text-xs">{r.title}</p>
                    <a
                      href={`mailto:${r.email}`}
                      className="text-[#58a6ff]/70 text-xs hover:text-[#58a6ff] transition-colors"
                    >
                      {r.email}
                    </a>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
