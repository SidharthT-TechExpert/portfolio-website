import { PROFILE } from '../data/portfolio';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.07] bg-[#04060C] py-6" aria-label="Footer">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
        <p>
          &copy; {currentYear} {PROFILE.name} &middot; {PROFILE.role} &middot; Kannur, India
        </p>
        <div className="flex items-center gap-4">
          <a href={PROFILE.githubUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[#60A5FA] transition-colors">
            GitHub
          </a>
          <a href={PROFILE.linkedinUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[#60A5FA] transition-colors">
            LinkedIn
          </a>
          <a href={PROFILE.resumeUrl} download={PROFILE.resumeFileName} className="hover:text-[#60A5FA] transition-colors">
            Resume PDF
          </a>
        </div>
      </div>
    </footer>
  );
}
