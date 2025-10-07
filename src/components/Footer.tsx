'use client';

import React from 'react';
import Link from 'next/link';
import { useLanguage } from '@/contexts/LanguageContext';

const Footer: React.FC = () => {
  const { t } = useLanguage();

  const footerSections = [
    {
      title: { fr: 'Musée', en: 'Museum', wo: 'Musée' },
      links: [
        { href: '/about', label: { fr: 'À propos', en: 'About', wo: 'Ci mbir' } },
        { href: '/collections', label: { fr: 'Collections', en: 'Collections', wo: 'Collection' } },
        { href: '/contact', label: { fr: 'Contact', en: 'Contact', wo: 'Jëkkal' } },
      ]
    },
    {
      title: { fr: 'Visite', en: 'Visit', wo: 'Dégg' },
      links: [
        { href: '/o/MASK001', label: { fr: 'Masque Dan', en: 'Dan Mask', wo: 'Maska Dan' } },
        { href: '/o/STAT002', label: { fr: 'Statue Ashanti', en: 'Ashanti Statue', wo: 'Statue Ashanti' } },
        { href: '/o/TEXT003', label: { fr: 'Tissu Kente', en: 'Kente Cloth', wo: 'Tissu Kente' } },
      ]
    },
    {
      title: { fr: 'Ressources', en: 'Resources', wo: 'Jëfandikukat' },
      links: [
        { href: '/recherche', label: { fr: 'Recherche', en: 'Search', wo: 'Seet' } },
        { href: '/audio', label: { fr: 'Audio', en: 'Audio', wo: 'Audio' } },
        { href: '/accessibility', label: { fr: 'Accessibilité', en: 'Accessibility', wo: 'Jëm' } },
      ]
    }
  ];

  const socialLinks = [
    { name: 'Facebook', href: '#', icon: 'M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z' },
    { name: 'Twitter', href: '#', icon: 'M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z' },
    { name: 'Instagram', href: '#', icon: 'M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.62 5.367 11.987 11.988 11.987s11.987-5.367 11.987-11.987C24.014 5.367 18.647.001 12.017.001zM8.449 16.988c-1.297 0-2.448-.49-3.323-1.297C4.198 14.816 3.708 13.665 3.708 12.368s.49-2.448 1.297-3.323c.875-.807 2.026-1.297 3.323-1.297s2.448.49 3.323 1.297c.807.875 1.297 2.026 1.297 3.323s-.49 2.448-1.297 3.323c-.875.807-2.026 1.297-3.323 1.297zm7.718-1.297c-.875.807-2.026 1.297-3.323 1.297s-2.448-.49-3.323-1.297c-.807-.875-1.297-2.026-1.297-3.323s.49-2.448 1.297-3.323c.875-.807 2.026-1.297 3.323-1.297s2.448.49 3.323 1.297c.807.875 1.297 2.026 1.297 3.323s-.49 2.448-1.297 3.323z' },
  ];

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-slate-900 to-black text-white relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-50" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Ccircle cx='30' cy='30' r='1.5'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
      }}></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12">
          {/* Logo et description */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-3 mb-6">
              <div className="relative">
                <div className="w-12 h-12 bg-gradient-to-br from-amber-500 via-orange-500 to-red-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <span className="text-white font-bold text-xl">M</span>
                </div>
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full animate-pulse"></div>
              </div>
              <div>
                <span className="text-xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                  {t({ fr: 'Musée des Civilisations Noires', en: 'Museum of Black Civilizations', wo: 'Musée Dundu Afrig' })}
                </span>
              </div>
            </div>
            <p className="text-gray-300 leading-relaxed mb-6">
              {t({ 
                fr: 'Découvrez la richesse et la diversité des civilisations africaines à travers notre collection exceptionnelle d\'œuvres d\'art et d\'objets historiques.',
                en: 'Discover the richness and diversity of African civilizations through our exceptional collection of artworks and historical objects.',
                wo: 'Seet alal ak fara-fara ci dundu Afrig ci collection bu mag ci jëf yu rafet ak ay jëf yu yàgg.'
              })}
            </p>
            
            {/* Social links */}
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="group w-10 h-10 bg-gray-800 rounded-xl flex items-center justify-center hover:bg-gradient-to-r hover:from-amber-500 hover:to-orange-500 transition-all duration-300 hover:scale-110"
                  aria-label={social.name}
                >
                  <svg className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors duration-300" fill="currentColor" viewBox="0 0 24 24">
                    <path d={social.icon} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Sections de liens */}
          {footerSections.map((section, index) => (
            <div key={index}>
              <h3 className="text-lg font-bold mb-6 bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent">
                {t(section.title)}
              </h3>
              <ul className="space-y-3">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <Link
                      href={link.href}
                      className="group flex items-center text-gray-300 hover:text-amber-400 transition-all duration-300 text-sm hover:translate-x-1"
                    >
                      <div className="w-1 h-1 bg-amber-400 rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      {t(link.label)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter section */}
        <div className="mt-12 sm:mt-16 p-6 sm:p-8 bg-gradient-to-r from-amber-500/10 to-orange-500/10 rounded-2xl border border-amber-500/20">
          <div className="text-center max-w-2xl mx-auto">
            <h3 className="text-xl sm:text-2xl font-bold mb-4 bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent">
              {t({ fr: 'Restez informé', en: 'Stay informed', wo: 'Xamal ci mbir' })}
            </h3>
            <p className="text-gray-300 mb-6 text-sm sm:text-base">
              {t({ 
                fr: 'Recevez nos dernières actualités et découvrez de nouvelles œuvres', 
                en: 'Get our latest news and discover new works', 
                wo: 'Jël xibaar yu bees ak seet jëf yu bees' 
              })}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder={t({ fr: 'Votre email', en: 'Your email', wo: 'Email bi' })}
                className="flex-1 px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent text-sm"
              />
              <button className="px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-semibold rounded-xl hover:from-amber-600 hover:to-orange-600 transition-all duration-300 hover:scale-105 shadow-lg text-sm">
                {t({ fr: 'S\'abonner', en: 'Subscribe', wo: 'Jëkkal' })}
              </button>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 text-sm mb-4 md:mb-0">
              © 2024 {t({ fr: 'Musée des Civilisations Noires', en: 'Museum of Black Civilizations', wo: 'Musée Dundu Afrig' })}. 
              {t({ fr: ' Tous droits réservés.', en: ' All rights reserved.', wo: ' Yépp ci sañ-sañ.' })}
            </div>

            <div className="flex items-center space-x-6 text-sm text-gray-400">
              <Link href="/privacy" className="hover:text-amber-400 transition-colors duration-300">
                {t({ fr: 'Confidentialité', en: 'Privacy', wo: 'Sutura' })}
              </Link>
              <Link href="/terms" className="hover:text-amber-400 transition-colors duration-300">
                {t({ fr: 'Conditions', en: 'Terms', wo: 'Jëfandikukat' })}
              </Link>
              <Link href="/accessibility" className="hover:text-amber-400 transition-colors duration-300">
                {t({ fr: 'Accessibilité', en: 'Accessibility', wo: 'Jëm' })}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
