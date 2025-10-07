'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLanguage } from '@/contexts/LanguageContext';
import LanguageSwitcher from './LanguageSwitcher';

const Header: React.FC = () => {
  const { t } = useLanguage();
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { 
      href: '/', 
      label: { fr: 'Accueil', en: 'Home', wo: 'Kër' }, 
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
      )
    },
    { 
      href: '/collections', 
      label: { fr: 'Collections', en: 'Collections', wo: 'Collection' }, 
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
      )
    },
    { 
      href: '/recherche', 
      label: { fr: 'Recherche', en: 'Search', wo: 'Seet' }, 
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      )
    },
    /* { 
      href: '/virtual-tour', 
      label: { fr: 'Visite Virtuelle', en: 'Virtual Tour', wo: 'Seetu Virtual' }, 
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
        </svg>
      )
    }, */
    { 
      href: '/about', 
      label: { fr: 'À propos', en: 'About', wo: 'Ci mbir' }, 
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    },
  ];

  const isActive = (href: string) => pathname === href;

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      isScrolled 
        ? 'bg-white/98 backdrop-blur-xl shadow-2xl border-b border-gray-200/60' 
        : 'bg-white/98 backdrop-blur-xl shadow-2xl border-b border-gray-200/60'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-4 group">
            <div className="relative">
              <div className="w-12 h-12 bg-gradient-to-br from-amber-500 via-orange-500 to-red-600 rounded-2xl flex items-center justify-center shadow-xl group-hover:scale-110 group-hover:rotate-3 transition-all duration-500">
                <span className="text-white font-bold text-xl">M</span>
              </div>
              <div className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full animate-pulse shadow-lg"></div>
              <div className="absolute -bottom-1 -left-1 w-3 h-3 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full animate-bounce"></div>
            </div>
            <div className="hidden lg:block">
              <span className={`text-2xl font-bold transition-all duration-500 ${
                isScrolled 
                  ? 'text-gray-900' 
                  : 'text-gray-900 drop-shadow-2xl'
              }`}>
                {t({ fr: 'Musée des Civilisations Noires', en: 'Museum of Black Civilizations', wo: 'Musée Dundu Afrig' })}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center space-x-2">
            {menuItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`relative px-4 py-3 rounded-xl font-semibold transition-all duration-300 group ${
                  isActive(item.href)
                    ? isScrolled
                      ? 'text-amber-600 bg-amber-50 shadow-lg'
                      : 'text-amber-300 bg-white/20 shadow-lg'
                    : isScrolled
                      ? 'text-gray-700 hover:text-amber-600 hover:bg-amber-50'
                      : 'text-gray-700 hover:text-amber-300 hover:bg-white/20 shadow-lg'
                }`}
              >
                <span className="flex items-center space-x-3">
                  <span className={`transition-transform duration-300 group-hover:scale-110 ${
                    isActive(item.href) ? 'text-amber-600' : ''
                  }`}>
                    {item.icon}
                  </span>
                  <span className="text-sm">{t(item.label)}</span>
                </span>
                {isActive(item.href) && (
                  <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-8 h-1 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full"></div>
                )}
                <div className={`absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-1 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full group-hover:w-8 transition-all duration-300 ${
                  isActive(item.href) ? 'hidden' : ''
                }`}></div>
              </Link>
            ))}
            <div className="ml-6 pl-6 border-l border-gray-300/40">
              <LanguageSwitcher />
            </div>
          </nav>

          {/* Tablet Navigation */}
          <nav className="hidden lg:flex xl:hidden items-center space-x-1">
            {menuItems.slice(0, 3).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`relative px-3 py-2 rounded-lg font-medium transition-all duration-300 group ${
                  isActive(item.href)
                    ? isScrolled
                      ? 'text-amber-600 bg-amber-50'
                      : 'text-amber-300 bg-white/20'
                    : isScrolled
                      ? 'text-gray-700 hover:text-amber-600 hover:bg-amber-50'
                      : 'text-white hover:text-amber-300 hover:bg-white/20 shadow-lg'
                }`}
              >
                <span className="flex items-center space-x-2">
                  <span className="text-sm">{item.icon}</span>
                  <span className="text-xs">{t(item.label)}</span>
                </span>
              </Link>
            ))}
            <div className="ml-3 pl-3 border-l border-gray-300/30">
              <LanguageSwitcher />
            </div>
          </nav>

          {/* Mobile menu button */}
          <div className="lg:hidden flex items-center space-x-4">
            <LanguageSwitcher />
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`relative p-3 rounded-xl transition-all duration-300 bg-gray-100 hover:bg-gray-200 border border-gray-300 shadow-md ${
                isScrolled 
                  ? 'text-gray-800 hover:text-amber-600 hover:bg-amber-50' 
                  : 'text-gray-800 hover:text-amber-600 hover:bg-amber-50'
              }`}
              aria-label="Toggle menu"
            >
              <div className="w-6 h-6 flex flex-col justify-center items-center">
                <span className={`block h-0.5 bg-current transition-all duration-300 ${
                  isMenuOpen ? 'rotate-45 translate-y-0 w-3' : '-translate-y-1 w-4'
                }`}></span>
                <span className={`block w-6 h-0.5 bg-current transition-all duration-300 ${
                  isMenuOpen ? 'opacity-0' : 'opacity-100'
                }`}></span>
                <span className={`block h-0.5 bg-current transition-all duration-300 ${
                  isMenuOpen ? '-rotate-45 translate-y-0 w-3' : 'translate-y-1 w-4'
                }`}></span>
              </div>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className={`lg:hidden transition-all duration-500 overflow-hidden ${
          isMenuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
        }`}>
          <div className="py-6 border-t border-gray-200/30 bg-white/95 backdrop-blur-xl rounded-b-2xl mx-4 mb-4 shadow-xl">
            <nav className="flex flex-col space-y-2">
              {menuItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center space-x-4 px-6 py-4 rounded-xl font-semibold transition-all duration-300 ${
                    isActive(item.href)
                      ? 'text-amber-600 bg-amber-50 shadow-lg'
                      : isScrolled
                        ? 'text-gray-700 hover:text-amber-600 hover:bg-amber-50'
                        : 'text-gray-700 hover:text-amber-600 hover:bg-amber-50'
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  <span className={`transition-transform duration-300 ${
                    isActive(item.href) ? 'text-amber-600 scale-110' : ''
                  }`}>
                    {item.icon}
                  </span>
                  <span className="text-base">{t(item.label)}</span>
                  {isActive(item.href) && (
                    <div className="ml-auto w-2 h-2 bg-amber-500 rounded-full"></div>
                  )}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
