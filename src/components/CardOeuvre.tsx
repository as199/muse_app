'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useLanguage } from '@/contexts/LanguageContext';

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

interface CardOeuvreProps {
  oeuvre: Oeuvre;
  className?: string;
  showDescription?: boolean;
  showMetadata?: boolean;
}

const CardOeuvre: React.FC<CardOeuvreProps> = ({ 
  oeuvre, 
  className = '',
  showDescription = true,
  showMetadata = false
}) => {
  const { t } = useLanguage();
  const [imageError, setImageError] = useState(false);

  return (
    <div className={`group relative bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100 ${className}`}>
      <Link href={`/o/${oeuvre.short_code}`} className="block">
        <div className="relative h-56 w-full overflow-hidden">
          {!imageError ? (
            <>
              <Image
                src={oeuvre.image}
                alt={t(oeuvre.titres)}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-700"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                onError={() => setImageError(true)}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="bg-white/90 backdrop-blur-sm rounded-full p-2 shadow-lg">
                  <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                </div>
              </div>
            </>
          ) : (
            <div className="h-full w-full bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 flex items-center justify-center">
              <div className="text-center text-gray-500">
                <div className="w-16 h-16 bg-gradient-to-br from-amber-200 to-orange-300 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-8 h-8 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <p className="text-sm font-semibold text-gray-700">{t(oeuvre.titres)}</p>
                <p className="text-xs text-gray-400">Image non disponible</p>
              </div>
            </div>
          )}
        </div>
        
        <div className="p-6">
          <div className="mb-4">
            <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-amber-600 transition-colors duration-300">
              {t(oeuvre.titres)}
            </h3>
            
            {showDescription && (
              <p className="text-gray-600 leading-relaxed line-clamp-3 mb-4">
                {t(oeuvre.descriptions)}
              </p>
            )}
          </div>
          
          {showMetadata && (
            <div className="space-y-2 text-sm text-gray-500 mb-4 p-3 bg-gray-50 rounded-xl">
              <div className="flex justify-between items-center">
                <span className="font-semibold text-gray-700">Culture:</span>
                <span className="px-2 py-1 bg-amber-100 text-amber-800 rounded-full text-xs font-medium">{oeuvre.metadata.culture}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-semibold text-gray-700">Période:</span>
                <span className="text-gray-600">{oeuvre.metadata.periode}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-semibold text-gray-700">Matériau:</span>
                <span className="text-gray-600">{oeuvre.metadata.materiau}</span>
              </div>
            </div>
          )}
          
          <div className="flex items-center justify-between pt-4 border-t border-gray-100">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-gradient-to-r from-amber-400 to-orange-500 rounded-full"></div>
              <span className="text-sm text-amber-600 font-semibold">
                {oeuvre.short_code}
              </span>
            </div>
            <div className="flex items-center text-gray-400 group-hover:text-amber-500 transition-colors duration-300">
              <span className="text-sm font-medium mr-2 group-hover:translate-x-1 transition-transform duration-300">
                {t({ fr: 'Découvrir', en: 'Discover', wo: 'Seet' })}
              </span>
              <svg
                className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default CardOeuvre;
