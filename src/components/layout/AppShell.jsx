import { Moon, Sun, LogOut, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth.js';
import Logo from './Logo.jsx';

const navItems = [
  ['Dashboard', '/dashboard'],
  ['Courses', '/courses'],
  ['Playground', '/playground'],
  ['AI Mentor', '/mentor'],
  ['Roadmaps', '/roadmaps'],
  ['Quiz', '/quiz'],
  ['Admin', '/admin']
];

export default function AppShell() {
  const [open, setOpen] = useState(false);
  const [light, setLight] = useState(false);
  const { profile, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    document.documentElement.classList.toggle('light', light);
  }, [light]);

  async function handleLogout() {
    await logout();
    navigate('/');
  }

  return (
    <div className="neo-bg min-h-screen text-[#111111]">
      <div className="fixed inset-0 -z-10 neo-bg" />
      <header className="sticky top-0 z-40 border-b-2 border-[#111111] bg-[#bfe5df]">
        <div className="page-pad mx-auto flex h-16 max-w-7xl items-center justify-between">
          <Logo />
          <nav className="hidden items-center gap-1 lg:flex">
            {navItems.map(([label, href]) => (
              <NavLink
                key={href}
                to={href}
                className={({ isActive }) =>
                  `rounded-lg border-2 px-3 py-2 text-sm font-semibold transition ${
                    isActive
                      ? 'border-[#111111] bg-[#ffd86b] text-[#111111] shadow-[3px_3px_0_#111111]'
                      : 'border-transparent text-[#111111] hover:border-[#111111] hover:bg-[#fffdf6]'
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>
          <div className="hidden items-center gap-2 lg:flex">
            <button
              className="focus-ring grid h-10 w-10 place-items-center rounded-lg border-2 border-[#111111] bg-[#fffdf6] text-[#111111] shadow-[3px_3px_0_#111111]"
              onClick={() => setLight((value) => !value)}
              aria-label="Toggle theme"
            >
              {light ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            </button>
            <button
              className="focus-ring grid h-10 w-10 place-items-center rounded-lg border-2 border-[#111111] bg-[#fffdf6] text-[#111111] shadow-[3px_3px_0_#111111]"
              onClick={handleLogout}
              aria-label="Logout"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
          <button
            className="focus-ring grid h-10 w-10 place-items-center rounded-lg border-2 border-[#111111] bg-[#fffdf6] text-[#111111] shadow-[3px_3px_0_#111111] lg:hidden"
            onClick={() => setOpen((value) => !value)}
            aria-label="Open menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
        {open ? (
          <div className="page-pad border-t-2 border-[#111111] bg-[#bfe5df] pb-4 lg:hidden">
            <div className="mb-3 mt-4 rounded-lg border-2 border-[#111111] bg-[#fffdf6] p-3 text-sm text-white/70">
              Signed in as <span className="font-bold text-white">{profile?.name || 'Student'}</span>
            </div>
            <nav className="grid gap-2">
              {navItems.map(([label, href]) => (
                <NavLink
                  key={href}
                  to={href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg border-2 border-[#111111] bg-[#fffdf6] px-4 py-3 text-sm font-semibold text-[#111111] shadow-[3px_3px_0_#111111]"
                >
                  {label}
                </NavLink>
              ))}
            </nav>
          </div>
        ) : null}
      </header>
      <main className="page-pad mx-auto max-w-7xl py-6 sm:py-8">
        <Outlet />
      </main>
    </div>
  );
}
