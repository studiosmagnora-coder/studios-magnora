import React from 'react';
import { Home, Sparkles, Compass, LayoutGrid, Mail } from 'lucide-react';
import { PageRoute } from '../data/studioData';

interface BottomNavProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
}

const TABS: {
  route: PageRoute;
  label: string;
  Icon: React.FC<{ className?: string }>;
}[] = [
  { route: 'home', label: 'Home', Icon: Home },
  { route: 'about-us', label: 'About', Icon: Sparkles },
  { route: 'services', label: 'Services', Icon: Compass },
  { route: 'portfolio', label: 'Work', Icon: LayoutGrid },
  { route: 'contact-us', label: 'Contact', Icon: Mail },
];

export const BottomNav: React.FC<BottomNavProps> = ({ currentPage, onNavigate }) => {
  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="md:hidden fixed bottom-0 inset-x-0 z-50 pb-safe bg-[#fdf8ff]/92 backdrop-blur-xl border-t border-[#e5dff5]/80 shadow-[0_-2px_12px_rgba(28,26,41,0.04)]"
    >
      <div className="grid grid-cols-5 items-center h-16 px-1">
        {TABS.map(({ route, label, Icon }) => {
          const isActive = currentPage === route;
          return (
            <button
              key={route}
              type="button"
              onClick={() => onNavigate(route)}
              aria-current={isActive ? 'page' : undefined}
              className={`flex flex-col items-center justify-center gap-0.5 min-h-[44px] min-w-[44px] rounded-lg transition-colors focus-visible:outline-2 focus-visible:outline-[#4d3c8a] ${
                isActive
                  ? 'text-[#4d3c8a] font-semibold'
                  : 'text-[#484550] hover:text-[#1c1a29]'
              }`}
            >
              <Icon className="w-5 h-5" aria-hidden="true" />
              <span className="text-[10px] tracking-wider uppercase whitespace-nowrap">
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
