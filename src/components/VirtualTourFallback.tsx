'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/contexts/LanguageContext';

interface Oeuvre {
  id: string;
  short_code: string;
  titres: { fr: string; en: string; wo: string };
  descriptions: { fr: string; en: string; wo: string };
  image: string;
  audio: { fr: string; en: string; wo: string };
  transcript: { fr: string; en: string; wo: string };
  metadata: {
    culture: string;
    periode: string;
    materiau: string;
    dimensions: string;
    provenance: string;
  };
  related_works: string[];
}

interface VirtualTourFallbackProps {
  oeuvres: Oeuvre[];
  onOeuvreClick: (oeuvre: Oeuvre) => void;
}

const VirtualTourFallback: React.FC<VirtualTourFallbackProps> = ({ oeuvres, onOeuvreClick }) => {
  const { t } = useLanguage();
  const [currentOeuvreIndex, setCurrentOeuvreIndex] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(false);

  // Auto-play des œuvres
  useEffect(() => {
    if (isAutoPlay) {
      const interval = setInterval(() => {
        setCurrentOeuvreIndex((prev) => (prev + 1) % oeuvres.length);
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [isAutoPlay, oeuvres.length]);


  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50">
      {/* Header */}
      <div className="bg-white/95 backdrop-blur-xl shadow-lg border-b border-amber-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Link 
                href="/" 
                className="flex items-center space-x-3 text-amber-600 hover:text-amber-700 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                <span className="font-semibold">
                  {t({ fr: 'Retour aux collections', en: 'Back to collections', wo: 'Dellu ci collection' })}
                </span>
              </Link>
            </div>
            
            <div className="flex items-center space-x-4">
              <h1 className="text-xl font-bold text-gray-900">
                {t({ fr: 'Visite Virtuelle', en: 'Virtual Tour', wo: 'Seetu Virtual' })}
              </h1>
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>Mode compatibilité</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Contenu principal */}
      <div className="pt-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Avertissement de compatibilité */}
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-8">
            <div className="flex items-start space-x-3">
              <svg className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div>
                <h3 className="font-semibold text-blue-900 mb-1">
                  {t({ fr: 'Mode de compatibilité activé', en: 'Compatibility mode enabled', wo: 'Mode compatibilité mu am' })}
                </h3>
                <p className="text-blue-700 text-sm">
                  {t({ 
                    fr: 'Votre navigateur ne supporte pas la visite 3D. Voici une version alternative avec les mêmes œuvres.', 
                    en: 'Your browser does not support 3D tour. Here is an alternative version with the same artworks.', 
                    wo: 'Navigateur bii du ko 3D. Nii la version alternative ci ay jëf yoo xam.' 
                  })}
                </p>
              </div>
            </div>
          </div>

          {/* Galerie des œuvres */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {oeuvres.map((oeuvre, index) => (
              <div
                key={oeuvre.id}
                className={`bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl ${
                  index === currentOeuvreIndex ? 'ring-2 ring-amber-500' : ''
                }`}
                onClick={() => onOeuvreClick(oeuvre)}
              >
                <div className="relative">
                  <img
                    src={oeuvre.image}
                    alt={t(oeuvre.titres)}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                  <div className="absolute top-4 right-4">
                    <div className="w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center">
                      <svg className="w-4 h-4 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    </div>
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {t(oeuvre.titres)}
                  </h3>
                  <p className="text-sm text-gray-600 mb-3">
                    {oeuvre.metadata.culture} • {oeuvre.metadata.periode}
                  </p>
                  <p className="text-sm text-gray-700 line-clamp-2">
                    {t(oeuvre.descriptions)}
                  </p>
                  
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-xs text-amber-600 font-medium">
                      {t({ fr: 'Cliquez pour découvrir', en: 'Click to discover', wo: 'Click ngir seet' })}
                    </span>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-amber-500 rounded-full animate-pulse"></div>
                      <span className="text-xs text-gray-500">Audio disponible</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Contrôles */}
          <div className="mt-8 flex justify-center">
            <div className="bg-white rounded-2xl shadow-lg p-4 flex items-center space-x-4">
              <button
                onClick={() => setIsAutoPlay(!isAutoPlay)}
                className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                  isAutoPlay
                    ? 'bg-red-500 hover:bg-red-600 text-white'
                    : 'bg-amber-500 hover:bg-amber-600 text-white'
                }`}
              >
                {isAutoPlay ? (
                  <>
                    <svg className="w-4 h-4 inline mr-2" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z"/>
                    </svg>
                    {t({ fr: 'Arrêter', en: 'Stop', wo: 'Dàq' })}
                  </>
                ) : (
                  <>
                    <svg className="w-4 h-4 inline mr-2" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z"/>
                    </svg>
                    {t({ fr: 'Lecture automatique', en: 'Auto play', wo: 'Tàng ci boppam' })}
                  </>
                )}
              </button>
              
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setCurrentOeuvreIndex((prev) => (prev - 1 + oeuvres.length) % oeuvres.length)}
                  className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                
                <span className="text-sm text-gray-600 px-3">
                  {currentOeuvreIndex + 1} / {oeuvres.length}
                </span>
                
                <button
                  onClick={() => setCurrentOeuvreIndex((prev) => (prev + 1) % oeuvres.length)}
                  className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VirtualTourFallback;
