import { PROFILE } from '../data/portfolio';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.09] bg-[#080B11] py-7" aria-label="Footer">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#707B8B]">
        <p>
          &copy; {currentYear} {PROFILE.name} &middot; {PROFILE.role} &middot; {PROFILE.location}
        </p>
        <div className="flex items-center gap-5">
          <a href={PROFILE.githubUrl} target="_blank" rel="noopener noreferrer" className="text-[#A1AAB7] hover:text-[#F2F4F7] transition-colors">
            GitHub
          </a>
          <a href={PROFILE.linkedinUrl} target="_blank" rel="noopener noreferrer" className="text-[#A1AAB7] hover:text-[#F2F4F7] transition-colors">
            LinkedIn
          </a>
          <a href={PROFILE.resumeUrl} download={PROFILE.resumeFileName} className="text-[#A1AAB7] hover:text-[#F2F4F7] transition-colors">
            Resume PDF
          </a>
        </div>
      </div>
    </footer>
  );
}
