'use client';

import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';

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

interface CardEvenementProps {
  evenement: Evenement;
}

export default function CardEvenement({ evenement }: CardEvenementProps) {
  const { t } = useLanguage();

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  const formatDateRange = (dateDebut: string, dateFin?: string) => {
    if (!dateFin) return formatDate(dateDebut);
    
    const debut = new Date(dateDebut);
    const fin = new Date(dateFin);
    
    if (debut.getMonth() === fin.getMonth()) {
      return `${debut.getDate()}-${fin.getDate()} ${debut.toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' })}`;
    }
    
    return `${formatDate(dateDebut)} - ${formatDate(dateFin)}`;
  };

  return (
    <div className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 overflow-hidden w-[350px] h-[500px] flex flex-col">
      {/* Image de fond avec overlay */}
      <div className={`relative h-48 ${evenement.couleur} flex items-center justify-center`}>
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative z-10 text-center text-white p-4">
          <h3 className="text-lg font-bold mb-2 leading-tight">
            {t(evenement.titre)}
          </h3>
          {evenement.broadcast && (
            <div className="text-sm opacity-90">
              {t(evenement.broadcast)}
            </div>
          )}
        </div>
      </div>

      {/* Contenu de la carte */}
      <div className="p-6 flex-1 flex flex-col">
        {/* Date et lieu */}
        <div className="mb-4">
          <div className="flex items-center text-sm text-gray-600 mb-2">
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span className="font-medium">
              {formatDateRange(evenement.date, evenement.date_fin)}
              {evenement.heure && ` à ${evenement.heure}`}
            </span>
          </div>
          
          <div className="flex items-start text-sm text-gray-600">
            <svg className="w-4 h-4 mr-2 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span>{evenement.lieu}</span>
          </div>
        </div>

        {/* Description */}
        <p className="text-gray-700 text-sm leading-relaxed mb-4 line-clamp-3 flex-1">
          {t(evenement.description)}
        </p>

        {/* Langue si disponible */}
        {evenement.langue && (
          <div className="mb-4">
            <div className="inline-flex items-center px-3 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full">
              <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.83 2.816a3 3 0 01-1.83 1.816M7 9H5a2 2 0 00-2 2v6a2 2 0 002 2h14a2 2 0 002-2v-6a2 2 0 00-2-2h-2" />
              </svg>
              {t(evenement.langue)}
            </div>
          </div>
        )}

        {/* Partenaires si disponibles */}
        {evenement.partenaires && evenement.partenaires.length > 0 && (
          <div className="mb-4">
            <div className="flex flex-wrap gap-2">
              {evenement.partenaires.slice(0, 3).map((partenaire, index) => (
                <span key={index} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                  {partenaire}
                </span>
              ))}
              {evenement.partenaires.length > 3 && (
                <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                  +{evenement.partenaires.length - 3}
                </span>
              )}
            </div>
          </div>
        )}

        {/* Contact si disponible */}
        {evenement.contact && (
          <div className="text-xs text-gray-500 mb-4">
            {evenement.contact}
          </div>
        )}

        {/* Bouton d'action */}
        <div className="flex justify-between items-center mt-auto">
          <button className="text-sm font-medium text-blue-600 hover:text-blue-800 transition-colors duration-200">
            {t({ fr: 'En savoir plus', en: 'Learn more', wo: 'Xamal bu mag' })}
          </button>
          
          <div className="flex space-x-2">
            <button className="p-2 text-gray-400 hover:text-red-500 transition-colors duration-200">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
              </svg>
            </button>
            <button className="p-2 text-gray-400 hover:text-blue-500 transition-colors duration-200">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
