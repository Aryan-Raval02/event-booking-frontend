import { Link, NavLink, Outlet } from 'react-router-dom';
import { Calendar, LogOut, ShieldCheck, Ticket, TicketCheck } from 'lucide-react';
import { useAuth } from '../../features/auth/context/AuthContext';

export function MainLayout() {
  const { user, logout } = useAuth();

  const navClass = ({ isActive }: { isActive: boolean }) =>
    `inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-sm font-medium transition-colors ${
      isActive
        ? 'bg-indigo-600/20 text-indigo-300 border border-indigo-500/30'
        : 'text-slate-300 hover:text-white hover:bg-slate-800/70'
    }`;

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100">
      <header className="sticky top-0 z-30 border-b border-slate-800/80 bg-slate-950/85 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <Link to="/" className="flex items-center gap-2.5 text-white font-bold text-lg">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-md shadow-indigo-600/30">
                <Ticket className="h-5 w-5" />
              </span>
              <span>EventPulse</span>
            </Link>

            <nav className="hidden md:flex items-center gap-1.5">
              <NavLink to="/" end className={navClass}>
                <Calendar className="h-4 w-4" />
                Upcoming Events
              </NavLink>
              <NavLink to="/bookings" className={navClass}>
                <TicketCheck className="h-4 w-4" />
                My Bookings
              </NavLink>
              {user?.role === 'ADMIN' && (
                <NavLink to="/admin/events" className={navClass}>
                  <ShieldCheck className="h-4 w-4" />
                  Admin Manager
                </NavLink>
              )}
            </nav>
          </div>

          <div className="flex items-center gap-3">
            {user && (
              <div className="hidden sm:flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900 px-3 py-1.5 text-xs">
                <span className="font-medium text-slate-200">{user.name}</span>
                <span
                  className={`rounded-md px-1.5 py-0.5 font-semibold ${
                    user.role === 'ADMIN'
                      ? 'bg-amber-500/15 text-amber-300'
                      : 'bg-indigo-500/15 text-indigo-300'
                  }`}
                >
                  {user.role}
                </span>
              </div>
            )}
            <button
              type="button"
              onClick={logout}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-900 hover:bg-slate-800 px-3 py-2 text-xs font-semibold text-slate-300 hover:text-white transition-colors cursor-pointer"
            >
              <LogOut className="h-4 w-4" />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        </div>

        <nav className="md:hidden border-t border-slate-800/80 px-4 py-2 flex items-center gap-2 overflow-x-auto">
          <NavLink to="/" end className={navClass}>
            Events
          </NavLink>
          <NavLink to="/bookings" className={navClass}>
            My Bookings
          </NavLink>
          {user?.role === 'ADMIN' && (
            <NavLink to="/admin/events" className={navClass}>
              Admin
            </NavLink>
          )}
        </nav>
      </header>

      <main className="flex-1 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <Outlet />
      </main>
    </div>
  );
}
