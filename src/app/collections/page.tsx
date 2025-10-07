'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useLanguage } from '@/contexts/LanguageContext';

interface Collection {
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
  image: string;
  oeuvres: string[];
}

export default function CollectionsPage() {
  const { t } = useLanguage();
  const [collections, setCollections] = useState<Collection[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadCollections = async () => {
      try {
        const response = await fetch('/data/collections.json');
        const data = await response.json();
        setCollections(data);
        setIsLoading(false);
      } catch (error) {
        console.error('Erreur lors du chargement des collections:', error);
        setIsLoading(false);
      }
    };

    loadCollections();
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 pt-20 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-amber-200 rounded-full animate-spin border-t-amber-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Chargement des collections...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            {t({ fr: 'Collections', en: 'Collections', wo: 'Collection' })}
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t({ 
              fr: 'Explorez nos collections thématiques et découvrez la richesse des civilisations africaines à travers des œuvres d\'art exceptionnelles.', 
              en: 'Explore our thematic collections and discover the richness of African civilizations through exceptional artworks.', 
              wo: 'Seet collection yu fara-fara ak seet alal ci dundu Afrig ci jëf yu rafet yu mag.' 
            })}
          </p>
        </div>

        {/* Collections Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {collections.map((collection) => (
            <Link
              key={collection.id}
              href={`/collections/${collection.id}`}
              className="group bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="relative h-48 w-full">
                <Image
                  src={collection.image}
                  alt={t(collection.titre)}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors duration-200">
                  {t(collection.titre)}
                </h3>
                
                <p className="text-gray-600 mb-4 line-clamp-3">
                  {t(collection.description)}
                </p>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-blue-600 font-medium">
                    {collection.oeuvres.length} {t({ 
                      fr: 'œuvres', 
                      en: 'works', 
                      wo: 'jëf' 
                    })}
                  </span>
                  <svg
                    className="w-5 h-5 text-gray-400 group-hover:text-blue-600 transition-colors duration-200"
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
            </Link>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-8 text-white">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              {t({ 
                fr: 'Prêt à explorer ?', 
                en: 'Ready to explore?', 
                wo: 'Dégg ngir seet?' 
              })}
            </h2>
            <p className="text-lg mb-6 opacity-90">
              {t({ 
                fr: 'Commencez votre visite virtuelle et découvrez les trésors de notre musée.', 
                en: 'Start your virtual visit and discover the treasures of our museum.', 
                wo: 'Déggal déggal bi nga def ci internet ak seet alal ci musée bi.' 
              })}
            </p>
            <Link
              href="/recherche"
              className="inline-block bg-white text-blue-600 font-semibold px-8 py-3 rounded-lg hover:bg-gray-100 transition-colors duration-300"
            >
              {t({ fr: 'Commencer la recherche', en: 'Start searching', wo: 'Déggal seet' })}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
