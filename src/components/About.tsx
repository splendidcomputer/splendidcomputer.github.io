import { motion } from 'framer-motion';
import { Brain, Bot, Cpu, Activity, Layers, Settings, BrainCircuit } from 'lucide-react';
import { TbRobot } from 'react-icons/tb';
import { SiRos } from 'react-icons/si';
import type { ReactNode } from 'react';
import { profile, researchInterests } from '../data/profile';

const ICON_MAP: Record<string, ReactNode> = {
  brain: <Brain size={22} />,
  bot: <Bot size={22} />,
  cpu: <Cpu size={22} />,
  activity: <Activity size={22} />,
  layers: <Layers size={22} />,
  settings: <Settings size={22} />,
};

// Cyan SVG icon box component
function CyanIconBox({ children }: { children: ReactNode }) {
  return (
    <div
      className="w-14 h-14 rounded-xl flex items-center justify-center mb-4"
      style={{
        background: 'linear-gradient(135deg, #58a6ff18, #3fb9500a)',
        border: '1px solid #58a6ff44',
        color: '#58a6ff',
        boxShadow: '0 0 20px #58a6ff18',
      }}
    >
      {children}
    </div>
  );
}

const robotCards = [
  {
    title: 'Franka Research 3',
    desc: 'High-precision 7-DOF robotic arm used for real-world HRI experiments and multimodal data collection.',
    iconEl: <TbRobot size={30} strokeWidth={1.4} />,
    tags: ['7-DOF', 'Real-time Control', 'Force Sensing'],
  },
  {
    title: 'ROS / ROS2',
    desc: 'Robot Operating System for sensor integration, communication pipelines, and autonomous behavior orchestration.',
    iconEl: <SiRos size={28} />,
    tags: ['Sensor Fusion', 'Topic Pub/Sub', 'URDF'],
  },
  {
    title: 'Multimodal AI Agents',
    desc: 'Context-aware AI systems integrating vision, audio, text, and sensor data with LLMs for adaptive robot behavior.',
    iconEl: <BrainCircuit size={28} strokeWidth={1.4} />,
    tags: ['RAG', 'LLM Fine-tuning', 'Context Awareness'],
  },
];

export default function About() {
  return (
    <section id="about" className="relative py-28 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="section-label">About Me</span>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold text-[#e6edf3]">
            Bridging AI & Robotics for{' '}
            <span style={{ color: '#58a6ff' }}>Human Understanding</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start mb-20">
          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-[#c9d1d9] leading-relaxed text-lg mb-6">
              {profile.bio}
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm">
                <span style={{ color: '#58a6ff' }}>▸</span>
                <span className="text-[#8b949e]">
                  <strong className="text-slate-200">Institution:</strong>{' '}
                  <a
                    href={profile.universityProfile}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#58a6ff] transition-colors underline decoration-cyan-400/30"
                  >
                    {profile.institution}
                  </a>
                </span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <span style={{ color: '#58a6ff' }}>▸</span>
                <span className="text-[#8b949e]">
                  <strong className="text-slate-200">Location:</strong>{' '}
                  {profile.location}
                </span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <span style={{ color: '#58a6ff' }}>▸</span>
                <span className="text-[#8b949e]">
                  <strong className="text-slate-200">Email:</strong>{' '}
                  <a
                    href={`mailto:${profile.email}`}
                    className="hover:text-[#58a6ff] transition-colors"
                  >
                    {profile.email}
                  </a>
                </span>
              </div>
            </div>
          </motion.div>

          {/* Research Interests */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-4"
          >
            <h3 className="text-lg font-semibold text-[#e6edf3] mb-6">Research Interests</h3>
            {researchInterests.map((r, i) => (
              <motion.div
                key={r.label}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="flex items-center gap-4"
              >
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                  style={{
                    background: 'linear-gradient(135deg, #58a6ff22, #3fb95011)',
                    border: '1px solid #58a6ff33',
                    color: '#58a6ff',
                  }}
                >
                  {ICON_MAP[r.icon]}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-[#c9d1d9] font-medium truncate">{r.label}</span>
                    <span className="text-[#6e7681] ml-2 shrink-0">{r.level}%</span>
                  </div>
                  <div className="skill-bar">
                    <motion.div
                      className="skill-fill"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${r.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: i * 0.1, ease: 'easeOut' }}
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Robotics cards */}
        <div id="research" className="grid md:grid-cols-3 gap-6">
          {robotCards.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="card p-6"
            >
              <CyanIconBox>{c.iconEl}</CyanIconBox>
              <h3 className="text-lg font-bold text-[#e6edf3] mb-2">{c.title}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed mb-4">{c.desc}</p>
              <div className="flex flex-wrap gap-2">
                {c.tags.map((t) => (
                  <span
                    key={t}
                    className="px-2 py-0.5 text-xs rounded-full font-mono"
                    style={{
                      background: '#58a6ff11',
                      border: '1px solid #58a6ff33',
                      color: '#58a6ff',
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
