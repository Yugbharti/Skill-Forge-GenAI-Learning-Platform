import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { Pickaxe, Moon, Sun, Palette, User, LogOut } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';

export default function Navbar({ isDark, toggleTheme, cycleColorTheme, currentTheme }) {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav className="pixel-panel m-4 mt-6 p-4 flex items-center justify-between">
      <Link to="/" className="flex items-center gap-3 hover:translate-x-1 transition-transform">
        <Pickaxe className={`h-8 w-8 ${isDark ? 'text-mc-gold' : 'text-mc-dirt'}`} strokeWidth={2.5} />
        <span className="font-pixel text-xl tracking-tighter uppercase mt-1 text-black dark:text-white">PathPilot</span>
      </Link>
      
      <div className="flex items-center gap-4">
        {user ? (
          <>
            <Link to="/dashboard" className="px-4 py-3 bg-gray-200 dark:bg-gray-800 border-4 border-gray-900 shadow-pixel-light dark:shadow-pixel-dark hover:brightness-110 active:translate-y-1 active:translate-x-1 flex items-center gap-2">
              <User className="w-5 h-5 text-mc-blue" />
              <span className="font-pixel uppercase text-sm hidden sm:inline">Guild</span>
            </Link>
            <button onClick={logout} className="px-4 py-3 bg-red-400 dark:bg-red-800 border-4 border-black shadow-pixel-light dark:shadow-pixel-dark hover:brightness-110 active:translate-y-1 active:translate-x-1 flex items-center gap-2">
              <LogOut className="w-5 h-5 text-white" />
            </button>
          </>
        ) : (
          <Link to="/auth" className="px-4 py-3 bg-blue-400 dark:bg-mc-blue border-4 border-black shadow-pixel-light dark:shadow-pixel-dark hover:brightness-110 active:translate-y-1 active:translate-x-1 text-white font-pixel uppercase text-sm">
            Sign In
          </Link>
        )}
        <Link to="/create" className="px-4 py-3 pixel-btn-primary shrink-0 hidden sm:block">
          NEW GAME
        </Link>
        <button 
          onClick={cycleColorTheme}
          title={`Current Theme: ${currentTheme}`}
          className="p-3 bg-gray-200 dark:bg-gray-800 border-4 border-gray-900 shadow-pixel-light dark:shadow-pixel-dark hover:brightness-110 active:translate-y-1 active:translate-x-1 active:shadow-none transition-all flex items-center justify-center cursor-pointer group relative"
        >
          <Palette className="text-mc-green w-5 h-5" />
          <span className="absolute -bottom-8 bg-black text-white text-[10px] font-pixel px-2 py-1 opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-50">
            {currentTheme.toUpperCase()}
          </span>
        </button>
        <button 
          onClick={toggleTheme} 
          className="p-3 bg-gray-200 dark:bg-gray-800 border-4 border-gray-900 shadow-pixel-light dark:shadow-pixel-dark hover:brightness-110 active:translate-y-1 active:translate-x-1 active:shadow-none transition-all flex items-center justify-center cursor-pointer"
        >
          {isDark ? <Sun className="text-yellow-400 w-5 h-5" /> : <Moon className="text-blue-600 w-5 h-5" />}
        </button>
      </div>
    </nav>
  );
}
