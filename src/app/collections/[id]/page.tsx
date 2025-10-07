'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useLanguage } from '@/contexts/LanguageContext';
import CardOeuvre from '@/components/CardOeuvre';
import collectionsData from '@/data/collections.json';
import oeuvresData from '@/data/oeuvres.json';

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

export default function CollectionDetailPage() {
  const params = useParams();
  const { t } = useLanguage();
  const collectionId = params.id as string;
  
  const collections = collectionsData as Collection[];
  const oeuvres = oeuvresData as Oeuvre[];
  
  const collection = collections.find(c => c.id === collectionId);
  
  if (!collection) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center pt-20">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            {t({ fr: 'Collection non trouvée', en: 'Collection not found', wo: 'Collection lañu seetul' })}
          </h1>
          <p className="text-lg text-gray-600 mb-8">
            {t({ 
              fr: 'La collection que vous recherchez n\'existe pas ou a été déplacée.', 
              en: 'The collection you are looking for does not exist or has been moved.', 
              wo: 'Collection bi nga seet amul walla ñu yóbbu ko.' 
            })}
          </p>
          <Link
            href="/collections"
            className="inline-block bg-blue-600 text-white font-semibold px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors duration-300"
          >
            {t({ fr: 'Retour aux collections', en: 'Back to collections', wo: 'Dégg ci collection' })}
          </Link>
        </div>
      </div>
    );
  }

  const collectionOeuvres = oeuvres.filter(o => collection.oeuvres.includes(o.id));

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <nav className="mb-8">
          <ol className="flex items-center space-x-2 text-sm text-gray-600">
            <li>
              <Link href="/" className="hover:text-blue-600">
                {t({ fr: 'Accueil', en: 'Home', wo: 'Kër' })}
              </Link>
            </li>
            <li>/</li>
            <li>
              <Link href="/collections" className="hover:text-blue-600">
                {t({ fr: 'Collections', en: 'Collections', wo: 'Collection' })}
              </Link>
            </li>
            <li>/</li>
            <li className="text-gray-900 font-medium">{t(collection.titre)}</li>
          </ol>
        </nav>

        {/* Collection Header */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden mb-8">
          <div className="relative h-64 md:h-80">
            <Image
              src={collection.image}
              alt={t(collection.titre)}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 100vw, 80vw"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
              <h1 className="text-3xl md:text-4xl font-bold mb-4">
                {t(collection.titre)}
              </h1>
              <p className="text-lg opacity-90 max-w-3xl">
                {t(collection.description)}
              </p>
            </div>
          </div>
        </div>

        {/* Collection Stats */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">
                {t({ fr: 'À propos de cette collection', en: 'About this collection', wo: 'Ci mbir collection bi' })}
              </h2>
              <p className="text-gray-600">
                {t({ 
                  fr: `Cette collection contient ${collectionOeuvres.length} œuvres d'art exceptionnelles.`, 
                  en: `This collection contains ${collectionOeuvres.length} exceptional artworks.`, 
                  wo: `Collection bii am na ${collectionOeuvres.length} jëf yu rafet yu mag.` 
                })}
              </p>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold text-blue-600">
                {collectionOeuvres.length}
              </div>
              <div className="text-sm text-gray-600">
                {t({ fr: 'œuvres', en: 'works', wo: 'jëf' })}
              </div>
            </div>
          </div>
        </div>

        {/* Œuvres de la collection */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            {t({ fr: 'Œuvres de la collection', en: 'Collection works', wo: 'Jëf ci collection bi' })}
          </h2>
          
          {collectionOeuvres.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {collectionOeuvres.map((oeuvre) => (
                <CardOeuvre
                  key={oeuvre.id}
                  oeuvre={oeuvre}
                  showDescription={true}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="text-gray-400 mb-4">
                <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                {t({ fr: 'Aucune œuvre trouvée', en: 'No works found', wo: 'Jëf lañu seetul' })}
              </h3>
              <p className="text-gray-600">
                {t({ 
                  fr: 'Cette collection ne contient actuellement aucune œuvre.', 
                  en: 'This collection currently contains no works.', 
                  wo: 'Collection bii tay amul jëf.' 
                })}
              </p>
            </div>
          )}
        </div>

        {/* Navigation */}
        <div className="mt-12 flex justify-between items-center">
          <Link
            href="/collections"
            className="inline-flex items-center px-4 py-2 text-gray-600 hover:text-blue-600 transition-colors duration-200"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            {t({ fr: 'Retour aux collections', en: 'Back to collections', wo: 'Dégg ci collection' })}
          </Link>
          
          <Link
            href="/recherche"
            className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors duration-300"
          >
            {t({ fr: 'Rechercher d\'autres œuvres', en: 'Search other works', wo: 'Seet jëf yu dénk' })}
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
}
