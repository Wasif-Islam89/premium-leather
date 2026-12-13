import { Link } from 'react-router-dom';
import { FOOTER_COLUMNS, SOCIAL_LINKS } from '../../data/siteConfig';

const CURRENT_YEAR = new Date().getFullYear();

function SocialIcon({ id }) {
  const props = {
    className: 'h-4 w-4',
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: '1.6',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
  };

  switch (id) {
    case 'instagram':
      return (
        <svg {...props}>
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      );
    case 'facebook':
      return (
        <svg {...props}>
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
      );
    case 'pinterest':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="10" />
          <path d="M8 20l4-9" />
          <path d="M10.7 14c.437 1.263 1.43 2 2.55 2c2.071 0 3.75-1.554 3.75-4a5 5 0 1 0-9.7 1.7" />
        </svg>
      );
    case 'youtube':
      return (
        <svg {...props}>
          <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
          <path d="m10 15 5-3-5-3v6Z" />
        </svg>
      );
    case 'tiktok':
      return (
        <svg {...props}>
          <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
        </svg>
      );
    default:
      return null;
  }
}

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0A0A0A] text-[#F7F5F0]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-10 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link
              to="/"
              className="font-serif text-lg uppercase tracking-[0.22em] text-[#F7F5F0]"
            >
              PREMIUM LEATHER
            </Link>
            <p className="mt-4 max-w-xs text-xs leading-relaxed text-[#8C857E]">
              Full-grain leather outerwear crafted with Pakistani tannery heritage and
              tailored for contemporary wardrobes in the United States and worldwide.
            </p>

            {/* Social Icons (Configurable Placeholder Links) */}
            <div className="mt-6 flex items-center gap-3">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  onClick={(e) => {
                    if (social.isPlaceholder) e.preventDefault();
                  }}
                  aria-label={`${social.label} (placeholder link)`}
                  title={`${social.label} — configure official URL in siteConfig.js`}
                  className="flex h-9 w-9 items-center justify-center border border-white/15 bg-[#121212] text-[#C7C1B8] transition-colors hover:border-[#E6D7C3] hover:text-[#E6D7C3]"
                >
                  <SocialIcon id={social.id} />
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title}>
                <h4 className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#E6D7C3]">
                  {col.title}
                </h4>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        to={link.to}
                        className="text-xs text-[#9C958E] transition-colors hover:text-[#F7F5F0]"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-7 text-[11px] text-[#78716C] sm:flex-row sm:items-center">
          <p>© {CURRENT_YEAR} PREMIUM LEATHER. All rights reserved.</p>
          <p className="uppercase tracking-[0.16em]">
            Pakistani Tannery Craft · Designed for the United States
          </p>
        </div>
      </div>
    </footer>
  );
}
