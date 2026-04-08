import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Mail, GitFork, ArrowDown } from 'lucide-react';
import { profile } from '../data/profile';

const TYPED_STRINGS = [
  'Multimodal Behavior Analysis',
  'Human-Robot Interaction',
  'LLM Fine-tuning & RAG',
  'Statistical Pattern Recognition',
  'ROS & Franka Research 3',
];

function useTypingEffect(strings: string[], speed = 60, pause = 1800) {
  const [text, setText] = useState('');
  const [idx, setIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = strings[idx % strings.length];
    const timeout = setTimeout(() => {
      if (!deleting) {
        setText(current.slice(0, charIdx + 1));
        if (charIdx + 1 === current.length) {
          setTimeout(() => setDeleting(true), pause);
        } else {
          setCharIdx((c) => c + 1);
        }
      } else {
        setText(current.slice(0, charIdx - 1));
        if (charIdx - 1 === 0) {
          setDeleting(false);
          setIdx((i) => i + 1);
          setCharIdx(0);
        } else {
          setCharIdx((c) => c - 1);
        }
      }
    }, deleting ? speed / 2 : speed);
    return () => clearTimeout(timeout);
  }, [strings, idx, charIdx, deleting, speed, pause]);

  return text;
}

export default function Hero() {
  const typed = useTypingEffect(TYPED_STRINGS);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* GitHub-style dot grid background */}
      <div className="absolute inset-0 grid-bg opacity-30" />

      {/* Very subtle top gradient */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: '#30363d' }}
      />

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        {/* Status badge */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full mb-8"
          style={{
            background: '#161b22',
            border: '1px solid #30363d',
            color: '#8b949e',
            fontSize: '0.75rem',
            fontFamily: 'SFMono-Regular, Consolas, monospace',
          }}
        >
          <span className="w-2 h-2 rounded-full bg-[#3fb950] animate-pulse" />
          PhD Candidate · University of Greifswald
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl md:text-7xl font-bold mb-4"
          style={{ color: '#e6edf3' }}
        >
          Mostafa{' '}
          <span style={{ color: '#58a6ff' }}>Razavi Ghods</span>
        </motion.h1>

        {/* Typed role */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35 }}
          className="h-10 flex items-center justify-center mb-6"
        >
          <span
            className="text-xl md:text-2xl"
            style={{
              color: '#8b949e',
              fontFamily: 'SFMono-Regular, Consolas, monospace',
            }}
          >
            {typed}
            <span className="cursor ml-0.5" style={{ color: '#58a6ff' }}>|</span>
          </span>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-lg max-w-2xl mx-auto mb-10 leading-relaxed"
          style={{ color: '#8b949e' }}
        >
          Building adaptive AI systems that understand and interact with human behavior —
          from statistical pattern recognition to multimodal LLMs and robotic systems.
        </motion.p>

        {/* CTA buttons — GitHub-style */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65 }}
          className="flex flex-wrap items-center justify-center gap-3 mb-12"
        >
          <a
            href={profile.scholar}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 px-5 py-2 rounded-md font-medium text-sm transition-all"
            style={{
              background: '#238636',
              border: '1px solid #2ea043',
              color: '#ffffff',
            }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.background = '#2ea043')}
            onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.background = '#238636')}
          >
            <BookOpen size={15} />
            Google Scholar
          </a>
          <a
            href={`https://github.com/${profile.github}`}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 px-5 py-2 rounded-md font-medium text-sm transition-all"
            style={{
              background: '#21262d',
              border: '1px solid #30363d',
              color: '#c9d1d9',
            }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.borderColor = '#58a6ff')}
            onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.borderColor = '#30363d')}
          >
            <GitFork size={15} />
            GitHub
          </a>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="flex items-center gap-2 px-5 py-2 rounded-md font-medium text-sm transition-all"
            style={{
              background: '#21262d',
              border: '1px solid #30363d',
              color: '#c9d1d9',
            }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.borderColor = '#58a6ff')}
            onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.borderColor = '#30363d')}
          >
            <Mail size={15} />
            Contact
          </a>
        </motion.div>

        {/* Topic tags — GitHub label style */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="flex flex-wrap justify-center gap-2"
        >
          {['Franka Research 3', 'ROS', 'PyTorch', 'LangChain', 'RAG', 'Transformers'].map((t) => (
            <span
              key={t}
              className="px-3 py-0.5 text-xs rounded-full font-mono"
              style={{
                background: '#161b22',
                border: '1px solid #30363d',
                color: '#58a6ff',
              }}
            >
              {t}
            </span>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        style={{ color: '#6e7681' }}
      >
        <span className="text-xs tracking-widest" style={{ fontFamily: 'SFMono-Regular, Consolas, monospace' }}>SCROLL</span>
        <motion.div animate={{ y: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 1.6 }}>
          <ArrowDown size={15} />
        </motion.div>
      </motion.div>
    </section>
  );
}
