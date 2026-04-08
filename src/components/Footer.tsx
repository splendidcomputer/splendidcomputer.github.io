import { FaGithub } from 'react-icons/fa';
import { BookOpen, ExternalLink } from 'lucide-react';
import { profile } from '../data/profile';

export default function Footer() {
  return (
    <footer
      className="border-t py-12 px-6"
      style={{ borderColor: '#58a6ff11', background: '#0d1117' }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Branding */}
          <div className="flex items-center gap-3">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm"
              style={{
                background: 'linear-gradient(135deg, #58a6ff, #3fb950)',
                color: '#0d1117',
              }}
            >
              MR
            </div>
            <div>
              <p className="text-[#e6edf3] font-semibold text-sm">{profile.name}</p>
              <p className="text-[#6e7681] text-xs">{profile.title}</p>
            </div>
          </div>

          {/* Links */}
          <div className="flex items-center gap-6">
            <a
              href={`https://github.com/${profile.github}`}
              target="_blank"
              rel="noreferrer"
              className="text-[#6e7681] hover:text-[#58a6ff] transition-colors"
              aria-label="GitHub"
            >
              <FaGithub size={20} />
            </a>
            <a
              href={profile.scholar}
              target="_blank"
              rel="noreferrer"
              className="text-[#6e7681] hover:text-[#58a6ff] transition-colors"
              aria-label="Google Scholar"
            >
              <BookOpen size={20} />
            </a>
            <a
              href={profile.universityProfile}
              target="_blank"
              rel="noreferrer"
              className="text-[#6e7681] hover:text-[#58a6ff] transition-colors"
              aria-label="University Profile"
            >
              <ExternalLink size={20} />
            </a>
          </div>

          {/* Copyright */}
          <p className="text-slate-600 text-xs font-mono">
            © {new Date().getFullYear()} {profile.name}
          </p>
        </div>

        {/* Bottom bar */}
        {/* <div className="mt-8 pt-6 border-t flex flex-wrap justify-center gap-4 text-xs text-slate-600 font-mono"
          style={{ borderColor: '#58a6ff0a' }}
        >
          <span>Built with React + TypeScript + Vite</span>
          <span>·</span>
          <span>Styled with Tailwind CSS v4</span>
          <span>·</span>
          <span>Animated with Framer Motion</span>
        </div> */}
      </div>
    </footer>
  );
}
