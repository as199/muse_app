'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useLanguage } from '@/contexts/LanguageContext';
import AudioPlayer from '@/components/AudioPlayer';
import CardOeuvre from '@/components/CardOeuvre';
import QRCode from 'react-qr-code';
// Les données seront chargées dynamiquement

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
  audio: {
    fr: string;
    en: string;
    wo: string;
  };
  transcript: {
    fr: string;
    en: string;
    wo: string;
  };
  metadata: {
    culture: string;
    periode: string;
    materiau: string;
    dimensions: string;
    provenance: string;
  };
  related_works: string[];
}

export default function OeuvrePage() {
  const params = useParams();
  const { t } = useLanguage();
  const code = params.code as string;
  const [oeuvres, setOeuvres] = useState<Oeuvre[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  useEffect(() => {
    const loadOeuvres = async () => {
      try {
        const response = await fetch('/data/oeuvres.json');
        const data = await response.json();
        setOeuvres(data);
        setIsLoading(false);
      } catch (error) {
        console.error('Erreur lors du chargement des œuvres:', error);
        setIsLoading(false);
      }
    };

    loadOeuvres();
  }, []);

  const oeuvre = oeuvres.find(o => o.short_code === code);
  
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center pt-20">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-amber-200 rounded-full animate-spin border-t-amber-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Chargement de l&apos;œuvre...</p>
        </div>
      </div>
    );
  }

  if (!oeuvre) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center pt-20">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            {t({ fr: 'Œuvre non trouvée', en: 'Work not found', wo: 'Jëf lañu seetul' })}
          </h1>
          <p className="text-lg text-gray-600 mb-8">
            {t({ 
              fr: 'L\'œuvre que vous recherchez n\'existe pas ou a été déplacée.', 
              en: 'The work you are looking for does not exist or has been moved.', 
              wo: 'Jëf bi nga seet amul walla ñu yóbbu ko.' 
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

  const relatedOeuvres = oeuvres.filter(o => oeuvre.related_works.includes(o.id));

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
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
            <li className="text-gray-900 font-medium">{t(oeuvre.titres)}</li>
          </ol>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Image principale */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="relative h-96 lg:h-[500px]">
                <Image
                  src={oeuvre.image}
                  alt={t(oeuvre.titres)}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 66vw, 50vw"
                  priority
                />
              </div>
            </div>
          </div>

          {/* Informations et contrôles */}
          <div className="space-y-6">
            {/* Titre et code */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">
                {t(oeuvre.titres)}
              </h1>
              <p className="text-blue-600 font-medium text-lg">
                {oeuvre.short_code}
              </p>
            </div>

            {/* Audio Player */}
            <AudioPlayer
              audioFiles={oeuvre.audio}
              transcript={oeuvre.transcript}
            />

            {/* QR Code */}
            <div className="bg-white rounded-lg shadow-md p-6 text-center">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                {t({ fr: 'Partager cette œuvre', en: 'Share this work', wo: 'Yóbbu jëf bi' })}
              </h3>
              <div className="flex justify-center mb-4">
                <QRCode
                  value={`${typeof window !== 'undefined' ? window.location.origin : 'http://localhost:3000'}/o/${oeuvre.short_code}`}
                  size={150}
                />
              </div>
              <p className="text-sm text-gray-600">
                {t({ 
                  fr: 'Scannez ce code pour partager cette œuvre', 
                  en: 'Scan this code to share this work', 
                  wo: 'Scan code bi ngir yóbbu jëf bi' 
                })}
              </p>
            </div>
          </div>
        </div>

        {/* Description et métadonnées */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Description */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              {t({ fr: 'Description', en: 'Description', wo: 'Xamal' })}
            </h2>
            <p className="text-gray-700 leading-relaxed">
              {t(oeuvre.descriptions)}
            </p>
          </div>

          {/* Métadonnées */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              {t({ fr: 'Informations', en: 'Information', wo: 'Xamal' })}
            </h2>
            <div className="space-y-3">
              <div className="flex justify-between py-2 border-b border-gray-200">
                <span className="font-medium text-gray-700">
                  {t({ fr: 'Culture', en: 'Culture', wo: 'Dundu' })}:
                </span>
                <span className="text-gray-900">{oeuvre.metadata.culture}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-200">
                <span className="font-medium text-gray-700">
                  {t({ fr: 'Période', en: 'Period', wo: 'Jamono' })}:
                </span>
                <span className="text-gray-900">{oeuvre.metadata.periode}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-200">
                <span className="font-medium text-gray-700">
                  {t({ fr: 'Matériau', en: 'Material', wo: 'Jëfandikukat' })}:
                </span>
                <span className="text-gray-900">{oeuvre.metadata.materiau}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-200">
                <span className="font-medium text-gray-700">
                  {t({ fr: 'Dimensions', en: 'Dimensions', wo: 'Jëm' })}:
                </span>
                <span className="text-gray-900">{oeuvre.metadata.dimensions}</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="font-medium text-gray-700">
                  {t({ fr: 'Provenance', en: 'Origin', wo: 'Jóge' })}:
                </span>
                <span className="text-gray-900">{oeuvre.metadata.provenance}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Œuvres liées */}
        {relatedOeuvres.length > 0 && (
          <div className="mt-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">
              {t({ fr: 'Œuvres liées', en: 'Related works', wo: 'Jëf yu yëng' })}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedOeuvres.slice(0, 3).map((relatedOeuvre) => (
                <CardOeuvre
                  key={relatedOeuvre.id}
                  oeuvre={relatedOeuvre}
                  showDescription={false}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
