'use client';

import React, { useState, useRef, useEffect } from 'react';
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

interface VirtualTourModalProps {
  oeuvre: Oeuvre;
  onClose: () => void;
}

const VirtualTourModal: React.FC<VirtualTourModalProps> = ({ oeuvre, onClose }) => {
  const { t, language } = useLanguage();
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentAudio, setCurrentAudio] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    // Empêcher le scroll du body quand le modal est ouvert
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  const handlePlayAudio = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        const audioUrl = oeuvre.audio[language] || oeuvre.audio.fr;
        if (currentAudio !== audioUrl) {
          audioRef.current.src = audioUrl;
          setCurrentAudio(audioUrl);
        }
        audioRef.current.play();
        setIsPlaying(true);
      }
    }
  };

  const handleAudioEnded = () => {
    setIsPlaying(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
        {/* Header du modal */}
        <div className="bg-gradient-to-r from-amber-500 to-orange-500 p-6 text-white">
          <div className="flex justify-between items-start">
            <div className="flex-1">
              <h2 className="text-2xl font-bold mb-2">
                {t(oeuvre.titres)}
              </h2>
              <p className="text-amber-100 text-sm">
                {oeuvre.metadata.culture} • {oeuvre.metadata.periode}
              </p>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full bg-white/20 hover:bg-white/30 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Contenu du modal */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Image et audio */}
            <div className="space-y-6">
              <div className="relative">
                <img
                  src={oeuvre.image}
                  alt={t(oeuvre.titres)}
                  className="w-full h-80 object-cover rounded-xl shadow-lg"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-xl"></div>
              </div>

              {/* Lecteur audio */}
              <div className="bg-amber-50 rounded-xl p-4 border border-amber-200">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-gray-900">
                    {t({ fr: 'Description audio', en: 'Audio description', wo: 'Wax ci audio' })}
                  </h3>
                  <button
                    onClick={handlePlayAudio}
                    className={`p-3 rounded-full transition-all duration-300 ${
                      isPlaying
                        ? 'bg-red-500 hover:bg-red-600 text-white'
                        : 'bg-amber-500 hover:bg-amber-600 text-white'
                    }`}
                  >
                    {isPlaying ? (
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z"/>
                      </svg>
                    ) : (
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z"/>
                      </svg>
                    )}
                  </button>
                </div>
                
                <audio
                  ref={audioRef}
                  onEnded={handleAudioEnded}
                  className="w-full"
                  controls
                >
                  <source src={oeuvre.audio[language] || oeuvre.audio.fr} type="audio/mpeg" />
                  {t({ fr: 'Votre navigateur ne supporte pas l\'audio', en: 'Your browser does not support audio', wo: 'Navigateur bii du ko audio' })}
                </audio>

                {/* Transcript */}
                {oeuvre.transcript && (
                  <div className="mt-4 p-3 bg-white rounded-lg border border-amber-200">
                    <p className="text-sm text-gray-700">
                      {t(oeuvre.transcript)}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Description et métadonnées */}
            <div className="space-y-6">
              {/* Description */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  {t({ fr: 'Description', en: 'Description', wo: 'Wax' })}
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  {t(oeuvre.descriptions)}
                </p>
              </div>

              {/* Métadonnées */}
              <div className="bg-gray-50 rounded-xl p-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  {t({ fr: 'Informations', en: 'Information', wo: 'Xamal' })}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <span className="text-sm font-medium text-gray-600">
                      {t({ fr: 'Culture', en: 'Culture', wo: 'Dundu' })}
                    </span>
                    <p className="text-gray-900 font-medium">{oeuvre.metadata.culture}</p>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-gray-600">
                      {t({ fr: 'Période', en: 'Period', wo: 'Jamono' })}
                    </span>
                    <p className="text-gray-900 font-medium">{oeuvre.metadata.periode}</p>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-gray-600">
                      {t({ fr: 'Matériau', en: 'Material', wo: 'Kër' })}
                    </span>
                    <p className="text-gray-900 font-medium">{oeuvre.metadata.materiau}</p>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-gray-600">
                      {t({ fr: 'Dimensions', en: 'Dimensions', wo: 'Jëmm' })}
                    </span>
                    <p className="text-gray-900 font-medium">{oeuvre.metadata.dimensions}</p>
                  </div>
                  <div className="sm:col-span-2">
                    <span className="text-sm font-medium text-gray-600">
                      {t({ fr: 'Provenance', en: 'Origin', wo: 'Jog' })}
                    </span>
                    <p className="text-gray-900 font-medium">{oeuvre.metadata.provenance}</p>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => window.open(`/o/${oeuvre.short_code}`, '_blank')}
                  className="flex-1 bg-amber-500 hover:bg-amber-600 text-white px-6 py-3 rounded-xl font-semibold transition-colors flex items-center justify-center space-x-2"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                  <span>{t({ fr: 'Voir la fiche complète', en: 'View full details', wo: 'Seet fiche bu mag' })}</span>
                </button>
                <button
                  onClick={onClose}
                  className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 px-6 py-3 rounded-xl font-semibold transition-colors"
                >
                  {t({ fr: 'Fermer', en: 'Close', wo: 'Ubb' })}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VirtualTourModal;
