import { HiOutlineMenuAlt2, HiOutlineBell } from 'react-icons/hi';
import { useAuth } from '../hooks/useAuth';

export default function Navbar({ onMenuToggle, title }) {
  const { user } = useAuth();

  return (
    <header className="sticky top-0 z-30 bg-slate-900/80 backdrop-blur-xl border-b border-slate-700/50">
      <div className="flex items-center justify-between px-4 sm:px-6 lg:px-8 h-16">
        {/* Left side */}
        <div className="flex items-center gap-4">
          <button
            onClick={onMenuToggle}
            className="lg:hidden p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-700/50 transition-all duration-300"
          >
            <HiOutlineMenuAlt2 className="w-6 h-6" />
          </button>
          {title && (
            <h2 className="text-lg font-semibold text-slate-50 hidden sm:block">
              {title}
            </h2>
          )}
        </div>

        {/* Right side */}
        <div className="flex items-center gap-3">
          {/* Notification bell */}
          <button className="relative p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-700/50 transition-all duration-300">
            <HiOutlineBell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-indigo-500 rounded-full"></span>
          </button>

          {/* Admin avatar */}
          <div className="flex items-center gap-3 pl-3 border-l border-slate-700/50">
            <div className="hidden sm:block text-right">
              <p className="text-sm font-medium text-slate-200">
                {user?.name || 'Admin'}
              </p>
              <p className="text-xs text-slate-500">Administrator</p>
            </div>
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center text-white font-semibold text-sm">
              {user?.name?.charAt(0)?.toUpperCase() || 'A'}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
