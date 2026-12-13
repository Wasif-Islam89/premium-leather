import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function MegaMenu({ item, onClose }) {
  if (!item || !item.hasDropdown) return null;

  return (
    <div
      className="absolute left-0 right-0 top-full z-40 overflow-hidden border-t border-white/10 bg-[#0B0B0B] text-[#F7F5F0] shadow-2xl"
      onMouseLeave={onClose}
    >
      <div className="relative z-10 mx-auto max-w-7xl px-6 py-8 lg:px-10">
        {/* Categories grid */}
        <div>
          <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-3">
            <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#E6D7C3]">
              {item.label} Categories
            </span>
            <Link
              to={item.basePath}
              onClick={onClose}
              className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#A8A29E] transition-colors hover:text-white"
            >
              View All {item.label} <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div
            className={
              item.categories.length <= 4
                ? 'grid grid-cols-2 gap-x-8 gap-y-4'
                : 'grid grid-cols-3 gap-x-6 gap-y-3.5'
            }
          >
            {item.categories.slice(0, 6).map((cat) => (
              <Link
                key={cat.slug}
                to={`${item.basePath}/${cat.slug}`}
                onClick={onClose}
                className="group/item block py-1"
              >
                <div className="text-[13px] font-medium tracking-wide text-[#F7F5F0] transition-colors group-hover/item:text-[#E6D7C3]">
                  {cat.label}
                </div>
                <div className="mt-0.5 text-[11px] leading-snug text-[#8C857E] transition-colors group-hover/item:text-[#A8A29E]">
                  {cat.description}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
