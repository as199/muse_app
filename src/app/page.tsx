'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/contexts/LanguageContext';
import CardOeuvre from '@/components/CardOeuvre';
import CardEvenement from '@/components/CardEvenement';

interface Oeuvre {
  id: string;
  short_code: string;
  titres: {
    fr: string;
    en: string;
    wo: string;
  };
  descriptions: {
    fr: string;
    en: string;
    wo: string;
  };
  image: string;
  metadata: {
    culture: string;
    periode: string;
    materiau: string;
    dimensions: string;
    provenance: string;
  };
}

interface Evenement {
  id: string;
  titre: {
    fr: string;
    en: string;
    wo: string;
  };
  description: {
    fr: string;
    en: string;
    wo: string;
  };
  date: string;
  date_fin?: string;
  heure?: string;
  lieu: string;
  langue?: {
    fr: string;
    en: string;
    wo: string;
  };
  image: string;
  couleur: string;
  broadcast?: {
    fr: string;
    en: string;
    wo: string;
  };
  partenaires?: string[];
  contact?: string;
}

export default function Home() {
  const { t } = useLanguage();
  const [oeuvres, setOeuvres] = useState<Oeuvre[]>([]);
  const [evenements, setEvenements] = useState<Evenement[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [oeuvresResponse, evenementsResponse] = await Promise.all([
          fetch('/data/oeuvres.json'),
          fetch('/data/evenements.json')
        ]);
        
        const oeuvresData = await oeuvresResponse.json();
        const evenementsData = await evenementsResponse.json();
        
        setOeuvres(oeuvresData);
        setEvenements(evenementsData);
        setIsLoading(false);
      } catch (error) {
        console.error('Erreur lors du chargement des données:', error);
        setIsLoading(false);
      }
    };

    loadData();
  }, []);

  const featuredOeuvres = oeuvres.slice(0, 3);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-amber-200 rounded-full animate-spin border-t-amber-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Chargement...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Hero Section */}
      <section className="relative h-screen overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-amber-400 via-orange-500 to-red-600">
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
          {/* Floating geometric shapes */}
          <div className="absolute top-20 left-10 w-20 h-20 bg-white/10 rounded-full animate-pulse"></div>
          <div className="absolute top-40 right-20 w-16 h-16 bg-white/5 rounded-lg rotate-45 animate-bounce"></div>
          <div className="absolute bottom-40 left-1/4 w-12 h-12 bg-white/15 rounded-full animate-ping"></div>
          <div className="absolute top-1/2 right-1/3 w-8 h-8 bg-white/20 rounded-lg rotate-12 animate-pulse"></div>
        </div>
        
        <div className="relative z-10 h-full flex items-center justify-center pt-20">
          <div className="text-center text-white px-4 max-w-5xl mx-auto">
            <div className="mb-8">
              <div className="inline-block px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium mb-6 animate-fade-in">
                🎨 {t({ fr: 'Collection exceptionnelle', en: 'Exceptional collection', wo: 'Collection bu mag' })}
              </div>
            </div>
            
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-6 sm:mb-8 leading-tight">
              <span className="block bg-gradient-to-r from-white via-amber-100 to-orange-200 bg-clip-text text-transparent animate-slide-up">
                {t({ 
                  fr: 'Musée des Civilisations Noires', 
                  en: 'Museum of Black Civilizations', 
                  wo: 'Musée Dundu Afrig' 
                })}
              </span>
            </h1>
            
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl mb-8 sm:mb-10 lg:mb-12 text-white/90 max-w-2xl sm:max-w-3xl mx-auto leading-relaxed animate-fade-in-delay px-4">
              {t({ 
                fr: 'Découvrez la richesse et la diversité des civilisations africaines à travers des œuvres d\'art exceptionnelles', 
                en: 'Discover the richness and diversity of African civilizations through exceptional artworks', 
                wo: 'Seet alal ak fara-fara ci dundu Afrig ci jëf yu rafet yu mag' 
              })}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-slide-up-delay">
              <Link
                href="/collections"
                className="group relative inline-flex items-center justify-center px-8 py-4 bg-white text-amber-900 font-bold text-lg rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-105"
              >
                <span className="relative z-10 flex items-center space-x-2">
                  <span>🚀</span>
                  <span>{t({ fr: 'Commencer la visite', en: 'Start the visit', wo: 'Déggal' })}</span>
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-amber-400 to-orange-500 rounded-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
              </Link>
              
              <Link
                href="/recherche"
                className="group inline-flex items-center justify-center px-8 py-4 border-2 border-white/30 text-white font-semibold text-lg rounded-2xl backdrop-blur-sm hover:bg-white/10 transition-all duration-300 hover:scale-105"
              >
                <span className="flex items-center space-x-2">
                  <span>🔍</span>
                  <span>{t({ fr: 'Explorer', en: 'Explore', wo: 'Seet' })}</span>
                </span>
              </Link>
            </div>
          </div>
        </div>
        
        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Featured Works Section */}
      <section className="py-20 px-4 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/50 to-white"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <div className="inline-block px-4 py-2 bg-gradient-to-r from-amber-100 to-orange-100 rounded-full text-amber-800 font-medium mb-6">
              ✨ {t({ fr: 'Sélection spéciale', en: 'Special selection', wo: 'Tànni bu mag' })}
            </div>
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-900 via-amber-800 to-orange-700 bg-clip-text text-transparent mb-6">
              {t({ fr: 'Œuvres à la une', en: 'Featured works', wo: 'Jëf yu mag' })}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              {t({ 
                fr: 'Explorez notre sélection d\'œuvres exceptionnelles issues de différentes cultures africaines', 
                en: 'Explore our selection of exceptional works from different African cultures', 
                wo: 'Seet tànni ci jëf yu mag yu jóge ci dundu Afrig yu fara-fara' 
              })}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-16">
            {featuredOeuvres.map((oeuvre, index) => (
              <div 
                key={oeuvre.id} 
                className="group animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardOeuvre oeuvre={oeuvre} />
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/collections"
              className="group inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-bold text-lg rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
            >
              <span className="flex items-center space-x-2">
                <span>🎨</span>
                <span>{t({ fr: 'Voir toutes les œuvres', en: 'View all works', wo: 'Seet jëf yépp' })}</span>
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Événements à venir Section */}
      <section className="py-20 bg-gradient-to-br from-gray-900 via-slate-800 to-gray-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}></div>
        
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <div className="inline-block px-4 py-2 bg-gradient-to-r from-red-100 to-orange-100 rounded-full text-red-800 font-medium mb-6">
              📅 {t({ fr: 'Événements à venir', en: 'Upcoming events', wo: 'Jëf yu ñëw' })}
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              {t({ fr: 'Découvrez nos événements', en: 'Discover our events', wo: 'Seet jëf yi' })}
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              {t({ 
                fr: 'Participez à nos conférences, symposiums et événements culturels exceptionnels', 
                en: 'Join our conferences, symposiums and exceptional cultural events', 
                wo: 'Dégg ci waxaan, symposium ak jëf yu mag yu dundu' 
              })}
            </p>
          </div>

          {/* Carousel automatique des événements */}
          <div className="relative overflow-hidden">
            <div className="flex animate-scroll">
              <div className="flex space-x-6">
                {evenements.map((evenement, index) => (
                  <div 
                    key={`first-${evenement.id}`} 
                    className="flex-shrink-0 animate-fade-in-up"
                    style={{ 
                      animationDelay: `${index * 0.1}s`
                    }}
                  >
                    <CardEvenement evenement={evenement} />
                  </div>
                ))}
                {/* Duplication pour l'effet de boucle infinie */}
                {evenements.map((evenement) => (
                  <div 
                    key={`second-${evenement.id}`} 
                    className="flex-shrink-0"
                  >
                    <CardEvenement evenement={evenement} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Access Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 via-white to-blue-50 relative overflow-hidden">
        <div className="absolute inset-0 opacity-30" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23f3f4f6' fill-opacity='0.4'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}></div>
        
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <div className="inline-block px-4 py-2 bg-gradient-to-r from-blue-100 to-indigo-100 rounded-full text-blue-800 font-medium mb-6">
              🚀 {t({ fr: 'Navigation rapide', en: 'Quick navigation', wo: 'Déggal bu yàgg' })}
            </div>
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-900 via-blue-800 to-indigo-700 bg-clip-text text-transparent mb-6">
              {t({ fr: 'Explorez le musée', en: 'Explore the museum', wo: 'Seet musée bi' })}
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              {t({ 
                fr: 'Choisissez votre parcours de découverte', 
                en: 'Choose your discovery path', 
                wo: 'Tànnal sa yoonu seet' 
              })}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            <Link
              href="/collections"
              className="group relative bg-white rounded-3xl p-6 sm:p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-indigo-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative z-10">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg">
                  <span className="text-3xl">🎨</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors duration-300">
                  {t({ fr: 'Collections', en: 'Collections', wo: 'Collection' })}
                </h3>
                <p className="text-gray-600 leading-relaxed mb-6">
                  {t({ 
                    fr: 'Découvrez nos collections thématiques organisées par culture et période', 
                    en: 'Discover our thematic collections organized by culture and period', 
                    wo: 'Seet collection yu fara-fara yu ñu sàkk ci dundu ak jamono' 
                  })}
                </p>
                <div className="flex items-center text-blue-600 font-semibold group-hover:translate-x-2 transition-transform duration-300">
                  <span>{t({ fr: 'Explorer', en: 'Explore', wo: 'Seet' })}</span>
                  <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </Link>

            <Link
              href="/recherche"
              className="group relative bg-white rounded-3xl p-6 sm:p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-pink-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative z-10">
                <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg">
                  <span className="text-3xl">🔍</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-purple-600 transition-colors duration-300">
                  {t({ fr: 'Recherche', en: 'Search', wo: 'Seet' })}
                </h3>
                <p className="text-gray-600 leading-relaxed mb-6">
                  {t({ 
                    fr: 'Trouvez une œuvre spécifique grâce à notre moteur de recherche avancé', 
                    en: 'Find a specific work with our advanced search engine', 
                    wo: 'Seet jëf bu tàng ci moteur bu mag ci seet' 
                  })}
                </p>
                <div className="flex items-center text-purple-600 font-semibold group-hover:translate-x-2 transition-transform duration-300">
                  <span>{t({ fr: 'Rechercher', en: 'Search', wo: 'Seet' })}</span>
                  <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </Link>

            <Link
              href="/o/MASK001"
              className="group relative bg-white rounded-3xl p-6 sm:p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative z-10">
                <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg">
                  <span className="text-3xl">📱</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-green-600 transition-colors duration-300">
                  {t({ fr: 'QR Code', en: 'QR Code', wo: 'QR Code' })}
                </h3>
                <p className="text-gray-600 leading-relaxed mb-6">
                  {t({ 
                    fr: 'Scannez un QR code pour découvrir une œuvre directement', 
                    en: 'Scan a QR code to discover a work directly', 
                    wo: 'Scan QR code ngir seet jëf ci yoon bu dëgg' 
                  })}
                </p>
                <div className="flex items-center text-green-600 font-semibold group-hover:translate-x-2 transition-transform duration-300">
                  <span>{t({ fr: 'Scanner', en: 'Scan', wo: 'Scan' })}</span>
                  <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
