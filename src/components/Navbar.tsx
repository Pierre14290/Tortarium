import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Menu,
  X,
  Calculator,
  Atom,
  Wrench,
  BookOpen,
  User,
  Home,
  Sparkles,
  Book,
} from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Accueil', icon: Home },
    { path: '/mathematics', label: 'Mathématiques', icon: Calculator },
    { path: '/physics', label: 'Physique', icon: Atom },
    { path: '/engineering', label: 'Ingénierie', icon: Wrench },
    { path: '/tools', label: 'Outils', icon: BookOpen },
    { path: '/stories', label: 'Histoires', icon: Book },
    { path: '/about', label: 'À propos', icon: User },
  ];

  return (
    <nav className="bg-gradient-to-r from-slate-800 to-slate-900 shadow-2xl sticky top-0 z-50 border-b border-slate-700/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link
              to="/"
              className="flex items-center space-x-2 text-xl font-bold text-slate-50 hover:text-cyan-400 transition-colors"
            >
              <img
                src="https://res.cloudinary.com/dgsvjcdfk/image/upload/v1760684451/Logo_V3_dffwow.png"
                alt="Logo"
                className="h-10 w-auto object-contain transition-all duration-300 hover:scale-105 hover:drop-shadow-[0_0_6px_rgba(34,211,238,0.4)]"
              />
              <span className="text-xl font-bold tracking-wide text-cyan-300 transition-all duration-300 hover:text-cyan-400 hover:drop-shadow-[0_0_8px_rgba(34,211,238,0.6)]">
                Tortarium
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                    isActive
                      ? 'text-cyan-400 bg-slate-700/50 shadow-lg shadow-cyan-500/20'
                      : 'text-slate-300 hover:text-cyan-400 hover:bg-slate-700/30'
                  }`}
                >
                  <Icon size={18} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-300 hover:text-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2 focus:ring-offset-slate-800 p-2 rounded-lg"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-slate-800/80 backdrop-blur-sm border-t border-slate-700/50 rounded-b-lg">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setIsOpen(false)}
                    className={`flex items-center space-x-3 px-3 py-2 rounded-lg text-base font-medium transition-all duration-300 ${
                      isActive
                        ? 'text-cyan-400 bg-slate-700/50'
                        : 'text-slate-300 hover:text-cyan-400 hover:bg-slate-700/30'
                    }`}
                  >
                    <Icon size={20} />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
