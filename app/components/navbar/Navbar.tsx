import { useState } from "react";
import { NavLink } from "react-router";
import {
  Menu,
  X,
} from "lucide-react";
import { navigation } from "./navigation";



export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);


  return (
    <header
      className={`sticky top-0 z-50 border-b transition-all duration-300`}
    >
      <div className="mx-auto hidden h-18 max-w-7xl items-center justify-center px-4 sm:px-6 lg:px-8 sm:flex">
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-1 rounded-full border border-slate-200/80 bg-white/70 p-1 shadow-sm backdrop-blur sm:flex"
        >
          {navigation.map(({ label, to, end }) => (
            <NavLink
              key={label}
              to={to}
              end={end}
              className={({ isActive }) =>
                `rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 ${isActive
                  ? "bg-slate-900 text-white shadow-sm"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-950"
                }`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>
      </div>

      <button
        type="button"
        aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={isMenuOpen}
        aria-controls="mobile-navigation"
        onClick={() => setIsMenuOpen((open) => !open)}
        className="inline-flex size-10 items-center justify-center rounded-xl text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 sm:hidden"
      >
        {isMenuOpen ? (
          <X aria-hidden="true" size={21} />
        ) : (
          <Menu aria-hidden="true" size={21} />
        )}
      </button>

      <div
        id="mobile-navigation"
        className={`grid overflow-hidden transition-[grid-template-rows,opacity] duration-300 ease-out sm:hidden ${isMenuOpen
          ? "grid-rows-[1fr] border-t border-slate-200/80 opacity-100"
          : "grid-rows-[0fr] opacity-0"
          }`}
        aria-hidden={!isMenuOpen}
      >
        <nav
          aria-label="Mobile navigation"
          className="min-h-0 overflow-hidden bg-white/95 px-4 backdrop-blur-md"
        >
          <div className="mx-auto max-w-7xl space-y-1 py-3">
            {navigation.map(({ label, to, icon: Icon, end }) => (
              <NavLink
                key={label}
                to={to}
                end={end}
                tabIndex={isMenuOpen ? undefined : -1}
                onClick={() => setIsMenuOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 ${isActive
                    ? "bg-indigo-50 text-indigo-700"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-950"
                  }`
                }
              >
                <Icon aria-hidden="true" size={18} />
                {label}
              </NavLink>
            ))}
          </div>
        </nav>
      </div>
    </header>
  );
}
