import React from 'react';
import { Link } from 'react-router-dom';
import { Sun, Moon, BrainCircuit, Menu } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const Navbar = ({ onMenuClick, showMenu = false }) => {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="sticky top-0 z-30 w-full glass">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {showMenu && (
            <button onClick={onMenuClick} className="md:hidden p-2 rounded-md hover:bg-black/5 dark:hover:bg-white/5">
              <Menu size={20} />
            </button>
          )}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center text-white">
              <BrainCircuit size={20} />
            </div>
            <span className="font-bold text-lg hidden sm:block">PerfPredictor</span>
          </Link>
        </div>

        <div className="flex items-center gap-4">
          <button 
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
