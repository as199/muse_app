'use client';

import React, { Suspense, useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import Link from 'next/link';
import { useLanguage } from '@/contexts/LanguageContext';
import VirtualTourScene from '@/components/VirtualTourScene';
import VirtualTourModal from '@/components/VirtualTourModal';
import VirtualTourControls from '@/components/VirtualTourControls';
import VirtualTourFallback from '@/components/VirtualTourFallback';
import LoadingSpinner from '@/components/LoadingSpinner';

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

interface Hotspot {
  id: string;
  position: [number, number, number];
  oeuvre: Oeuvre;
}

const VirtualTourPage: React.FC = () => {
  const { t } = useLanguage();
  const [selectedOeuvre, setSelectedOeuvre] = useState<Oeuvre | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [hotspots, setHotspots] = useState<Hotspot[]>([]);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isWebGLSupported, setIsWebGLSupported] = useState(true);
  const [oeuvres, setOeuvres] = useState<Oeuvre[]>([]);
  const [isMobile, setIsMobile] = useState(false);
  const [gyroscopeEnabled, setGyroscopeEnabled] = useState(false);
  const [showNavigationGuide, setShowNavigationGuide] = useState(true);
  const [visibleHotspots, setVisibleHotspots] = useState<Hotspot[]>([]);

  // Détecter le support WebGL et mobile
  useEffect(() => {
    const checkWebGLSupport = () => {
      try {
        const canvas = document.createElement('canvas');
        const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
        return !!gl;
      } catch {
        return false;
      }
    };

    const checkMobile = () => {
      return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    };

    setIsWebGLSupported(checkWebGLSupport());
    setIsMobile(checkMobile());
  }, []);

  // Charger les œuvres et créer les hotspots
  useEffect(() => {
    const loadOeuvres = async () => {
      try {
        console.log('🔄 Chargement des œuvres...');
        const response = await fetch('/data/oeuvres.json');
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const oeuvresData: Oeuvre[] = await response.json();
        console.log('✅ Œuvres chargées:', oeuvresData.length);
        setOeuvres(oeuvresData);
        
        // Créer des hotspots avec des positions 3D stratégiques (plus d'œuvres)
        const newHotspots: Hotspot[] = oeuvresData.map((oeuvre, index) => {
          // Positions en spirale pour une meilleure répartition
          const angle = (index / oeuvresData.length) * Math.PI * 2;
          const radius = 8 + (index % 3) * 2; // Rayons variés : 8, 10, 12
          const height = Math.sin(index * 0.8) * 2 + Math.cos(index * 0.3) * 1; // Hauteurs encore plus réduites
          
          const position: [number, number, number] = [
            Math.cos(angle) * radius,
            height,
            Math.sin(angle) * radius
          ];
          
          console.log(`🎯 Hotspot ${index + 1} créé:`, {
            oeuvre: oeuvre.titres.fr,
            position: position,
            radius: radius
          });
          
          return {
            id: oeuvre.id,
            position,
            oeuvre
          };
        });
        
        setHotspots(newHotspots);
        // Afficher les premiers hotspots par défaut
        setVisibleHotspots(newHotspots.slice(0, 8));
        setIsLoading(false);
        console.log('✅ Visite virtuelle prête!');
      } catch (error) {
        console.error('❌ Erreur lors du chargement des œuvres:', error);
        // Créer des hotspots de test en cas d'erreur
        const testHotspots: Hotspot[] = [
          {
            id: 'test-1',
            position: [0, 0, -10] as [number, number, number],
            oeuvre: {
              id: 'test-1',
              short_code: 'TEST001',
              titres: { fr: 'Test', en: 'Test', wo: 'Test' },
              descriptions: { fr: 'Test', en: 'Test', wo: 'Test' },
              image: '/images/masque-dan.jpg',
              audio: { fr: '', en: '', wo: '' },
              transcript: { fr: '', en: '', wo: '' },
              metadata: { culture: 'Test', periode: 'Test', materiau: 'Test', dimensions: 'Test', provenance: 'Test' },
              related_works: []
            }
          }
        ];
        setHotspots(testHotspots);
        setVisibleHotspots(testHotspots);
        setIsLoading(false);
      }
    };

    loadOeuvres();
  }, []);

  // Système de détection de rotation et d'apparition aléatoire des hotspots
  useEffect(() => {
    const handleScroll = () => {
      // Déclencher l'apparition de hotspots lors du défilement
      if (Math.random() < 0.2) { // 20% de chance à chaque scroll
        setVisibleHotspots(prev => {
          // Filtrer les hotspots déjà visibles
          const availableHotspots = hotspots.filter(hotspot => 
            !prev.some(visible => visible.id === hotspot.id)
          );
          
          if (availableHotspots.length === 0) return prev;
          
          const randomHotspots = availableHotspots
            .sort(() => Math.random() - 0.5)
            .slice(0, Math.floor(Math.random() * 2) + 1);
          
          const newVisible = [...prev, ...randomHotspots];
          // Limiter à 8 hotspots visibles maximum
          return newVisible.slice(-8);
        });
      }
    };

    const handleMouseMove = () => {
      // Faire apparaître des hotspots aléatoirement basés sur le mouvement de la souris
      if (Math.random() < 0.3) { // 30% de chance à chaque mouvement
        setVisibleHotspots(prev => {
          // Filtrer les hotspots déjà visibles
          const availableHotspots = hotspots.filter(hotspot => 
            !prev.some(visible => visible.id === hotspot.id)
          );
          
          if (availableHotspots.length === 0) return prev;
          
          const randomHotspots = availableHotspots
            .sort(() => Math.random() - 0.5)
            .slice(0, Math.floor(Math.random() * 3) + 1); // 1 à 3 hotspots aléatoires
          
          const newVisible = [...prev, ...randomHotspots];
          // Limiter à 8 hotspots visibles maximum
          return newVisible.slice(-8);
        });
      }
    };

    const handleTouchMove = (event: TouchEvent) => {
      if (event.touches.length > 0) {
        // Faire apparaître des hotspots aléatoirement sur mobile
        if (Math.random() < 0.4) { // 40% de chance sur mobile
          setVisibleHotspots(prev => {
            // Filtrer les hotspots déjà visibles
            const availableHotspots = hotspots.filter(hotspot => 
              !prev.some(visible => visible.id === hotspot.id)
            );
            
            if (availableHotspots.length === 0) return prev;
            
            const randomHotspots = availableHotspots
              .sort(() => Math.random() - 0.5)
              .slice(0, Math.floor(Math.random() * 2) + 1); // 1 à 2 hotspots aléatoires
            
            const newVisible = [...prev, ...randomHotspots];
            // Limiter à 6 hotspots visibles maximum
            return newVisible.slice(-6);
          });
        }
      }
    };

    // Écouter les événements de mouvement
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchmove', handleTouchMove);

    // Nettoyer les événements
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
    };
  }, [hotspots]);

  // Système de disparition automatique des hotspots
  useEffect(() => {
    const interval = setInterval(() => {
      setVisibleHotspots(prev => {
        // Faire disparaître 1-2 hotspots aléatoirement toutes les 3 secondes
        if (prev.length > 2) {
          const toRemove = Math.floor(Math.random() * 2) + 1;
          const shuffled = [...prev].sort(() => Math.random() - 0.5);
          return shuffled.slice(toRemove);
        }
        return prev;
      });
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const handleHotspotClick = (oeuvre: Oeuvre) => {
    console.log('🎯 Œuvre sélectionnée:', oeuvre.titres.fr);
    setSelectedOeuvre(oeuvre);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedOeuvre(null);
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  const forceNewHotspots = () => {
    // Afficher tous les hotspots disponibles
    setVisibleHotspots(hotspots.slice(0, 10));
  };

  // Afficher le fallback si WebGL n'est pas supporté
  if (!isWebGLSupported) {
    return <VirtualTourFallback oeuvres={oeuvres} onOeuvreClick={handleHotspotClick} />;
  }

  // Afficher le spinner de chargement
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header moderne avec glassmorphism */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-black/20 backdrop-blur-2xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo et navigation */}
            <div className="flex items-center space-x-6">
              <Link 
                href="/" 
                className="group flex items-center space-x-3 text-white/80 hover:text-white transition-all duration-300"
              >
                <div className="p-2 rounded-xl bg-white/10 group-hover:bg-white/20 transition-all duration-300">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                  </svg>
                </div>
                <span className="font-medium text-sm">
                  {t({ fr: 'Retour', en: 'Back', wo: 'Dellu' })}
                </span>
              </Link>
              
              <div className="hidden md:flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-white/60 text-sm">
                  {t({ fr: 'En direct', en: 'Live', wo: 'Ci kanam' })}
                </span>
                <div className="ml-4 flex items-center space-x-2">
                  <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
                  <span className="text-white/60 text-sm">
                    {visibleHotspots.length} {t({ fr: 'œuvres', en: 'artworks', wo: 'œuvres' })}
                  </span>
                </div>
              </div>
            </div>

            {/* Titre et contrôles */}
            <div className="flex items-center space-x-4">
              <div className="text-center">
                <h1 className="text-2xl font-bold text-white">
                  {t({ fr: 'Visite Virtuelle', en: 'Virtual Tour', wo: 'Seetu Virtual' })}
                </h1>
                <p className="text-white/60 text-sm">
                  {t({ fr: 'Musée des Civilisations Noires', en: 'Museum of Black Civilizations', wo: 'Musée Dundu Afrig' })}
                </p>
              </div>

              <div className="flex items-center space-x-2">
                <button
                  onClick={forceNewHotspots}
                  className="group relative p-3 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-all duration-300"
                  title={t({ fr: 'Afficher toutes les œuvres', en: 'Show all artworks', wo: 'Won toutes œuvres' })}
                >
                  <svg className="relative w-5 h-5 group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                </button>
                <button
                  onClick={toggleFullscreen}
                  className="group relative p-3 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-all duration-300"
                  title={t({ fr: 'Plein écran', en: 'Fullscreen', wo: 'Ekraan bu mag' })}
                >
                  <svg className="relative w-5 h-5 group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    {isFullscreen ? (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 9V4.5M9 9H4.5M9 9L3.5 3.5M15 9h4.5M15 9V4.5M15 9l5.5-5.5M9 15v4.5M9 15H4.5M9 15l-5.5 5.5M15 15h4.5M15 15v4.5m0-4.5l5.5 5.5" />
                    ) : (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                    )}
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scène 3D avec overlay moderne */}
      <div className="relative pt-20 h-screen overflow-hidden">
        {/* Overlay de chargement élégant */}
        {isLoading && (
          <div className="absolute inset-0 z-40 bg-black/50 backdrop-blur-sm flex items-center justify-center">
            <div className="text-center">
              <div className="relative">
                <div className="w-20 h-20 border-4 border-white/20 rounded-full animate-spin border-t-white"></div>
                <div className="absolute inset-0 w-20 h-20 border-4 border-transparent rounded-full animate-spin border-t-purple-400" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }}></div>
              </div>
              <h3 className="text-xl font-semibold text-white mt-6 mb-2">
                {t({ fr: 'Chargement de la visite...', en: 'Loading tour...', wo: 'Jëfandikukat seetu...' })}
              </h3>
              <p className="text-white/60 text-sm">
                {t({ fr: 'Préparation de votre expérience immersive', en: 'Preparing your immersive experience', wo: 'Jëfandikukat seen xamal' })}
              </p>
            </div>
          </div>
        )}

        <Canvas
          camera={{ position: [0, 0, 0], fov: 90 }}
          className="w-full h-full"
        >
          <Suspense fallback={null}>
            <VirtualTourScene
              hotspots={visibleHotspots}
              onHotspotClick={handleHotspotClick}
              enableGyroscope={gyroscopeEnabled && isMobile}
            />
            <OrbitControls
              enableZoom={true}
              enablePan={false}
              enableRotate={true}
              autoRotate={false}
              autoRotateSpeed={0.5}
              minPolarAngle={Math.PI / 8}
              maxPolarAngle={Math.PI - Math.PI / 8}
              enableDamping={true}
              dampingFactor={0.05}
              mouseButtons={{
                LEFT: THREE.MOUSE.ROTATE,
                MIDDLE: THREE.MOUSE.DOLLY,
                RIGHT: THREE.MOUSE.ROTATE
              }}
            />
          </Suspense>
        </Canvas>

        {/* Overlay de gradient pour l'immersion */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-black/20 to-transparent"></div>
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/20 to-transparent"></div>
        </div>
      </div>

      {/* Contrôles flottants */}
      <VirtualTourControls
        onToggleFullscreen={toggleFullscreen}
        isFullscreen={isFullscreen}
        isMobile={isMobile}
        gyroscopeEnabled={gyroscopeEnabled}
        onToggleGyroscope={() => setGyroscopeEnabled(!gyroscopeEnabled)}
      />

      {/* Instructions enrichies avec plus de détails */}
      {showNavigationGuide && (
        <div className="fixed bottom-4 left-4 right-4 z-40">
          <div className="bg-black/30 backdrop-blur-3xl rounded-2xl p-6 shadow-2xl border border-white/20 max-w-4xl mx-auto">
            <div className="flex items-start space-x-6">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-white">
                    {t({ fr: 'Guide de navigation complet', en: 'Complete navigation guide', wo: 'Jëfandikukat ngañu bu mat' })}
                  </h3>
                  <button
                    onClick={() => setShowNavigationGuide(false)}
                    className="group p-2 rounded-xl bg-white/10 hover:bg-white/20 transition-all duration-300"
                    title={t({ fr: 'Fermer le guide', en: 'Close guide', wo: 'Ubbil jëfandikukat' })}
                  >
                    <svg className="w-5 h-5 text-white group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                  <div className="flex items-start space-x-3 p-4 rounded-xl bg-white/10 border border-white/20">
                    <div className="w-10 h-10 bg-blue-500/30 rounded-xl flex items-center justify-center">
                      <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-bold text-white text-sm mb-1">
                        {t({ fr: 'Desktop', en: 'Desktop', wo: 'Ordinateur' })}
                      </p>
                      <p className="text-white/70 text-xs mb-2">
                        {t({ fr: 'Souris + clic', en: 'Mouse + click', wo: 'Souris + click' })}
                      </p>
                      <p className="text-white/50 text-xs">
                        {t({ fr: 'Rotation libre', en: 'Free rotation', wo: 'Rotation libre' })}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3 p-4 rounded-xl bg-white/10 border border-white/20">
                    <div className="w-10 h-10 bg-green-500/30 rounded-xl flex items-center justify-center">
                      <svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-bold text-white text-sm mb-1">
                        {t({ fr: 'Mobile', en: 'Mobile', wo: 'Telefon' })}
                      </p>
                      <p className="text-white/70 text-xs mb-2">
                        {t({ fr: 'Touch + gyro', en: 'Touch + gyro', wo: 'Touch + gyro' })}
                      </p>
                      <p className="text-white/50 text-xs">
                        {t({ fr: 'Mouvement naturel', en: 'Natural movement', wo: 'Mouvement naturel' })}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3 p-4 rounded-xl bg-white/10 border border-white/20">
                    <div className="w-10 h-10 bg-purple-500/30 rounded-xl flex items-center justify-center">
                      <svg className="w-5 h-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-bold text-white text-sm mb-1">
                        {t({ fr: 'Audio', en: 'Audio', wo: 'Audio' })}
                      </p>
                      <p className="text-white/70 text-xs mb-2">
                        {t({ fr: 'Clic pour écouter', en: 'Click to listen', wo: 'Click ngir dégg' })}
                      </p>
                      <p className="text-white/50 text-xs">
                        {t({ fr: '3 langues', en: '3 languages', wo: '3 langues' })}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3 p-4 rounded-xl bg-white/10 border border-white/20">
                    <div className="w-10 h-10 bg-orange-500/30 rounded-xl flex items-center justify-center">
                      <svg className="w-5 h-5 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-bold text-white text-sm mb-1">
                        {t({ fr: 'Hotspots', en: 'Hotspots', wo: 'Hotspots' })}
                      </p>
                      <p className="text-white/70 text-xs mb-2">
                        {t({ fr: 'Points rouges', en: 'Red points', wo: 'Points rouges' })}
                      </p>
                      <p className="text-white/50 text-xs">
                        {t({ fr: 'Apparition aléatoire', en: 'Random appearance', wo: 'Apparition aléatoire' })}
                      </p>
                    </div>
                  </div>
                </div>
                
                {/* Conseils supplémentaires */}
                <div className="mt-6 p-4 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-xl border border-purple-500/30">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-purple-500/30 rounded-lg flex items-center justify-center">
                      <svg className="w-4 h-4 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-white font-medium text-sm">
                        {t({ fr: '💡 Conseil :', en: '💡 Tip:', wo: '💡 Conseil :' })}
                      </p>
                      <p className="text-white/80 text-xs">
                        {t({ fr: 'Utilisez la molette pour zoomer et explorez tous les angles de vue', en: 'Use the scroll wheel to zoom and explore all viewing angles', wo: 'Jëfandikukat molette ngir zoom ak explore tous angles' })}
                      </p>
                    </div>
                  </div>
                </div>
                
                {/* Système d'apparition aléatoire */}
                <div className="mt-4 p-4 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-xl border border-blue-500/30">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-blue-500/30 rounded-lg flex items-center justify-center">
                      <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-white font-medium text-sm">
                        {t({ fr: '🎲 Système aléatoire :', en: '🎲 Random system:', wo: '🎲 Système aléatoire :' })}
                      </p>
                      <p className="text-white/80 text-xs">
                        {t({ fr: 'Les œuvres apparaissent aléatoirement lors du défilement et du mouvement de la souris', en: 'Artworks appear randomly during scrolling and mouse movement', wo: 'Œuvres apparaissent aléatoirement lors défilement ak mouvement souris' })}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      
      {/* Bouton pour rouvrir le guide */}
      {!showNavigationGuide && (
        <div className="fixed bottom-4 right-4 z-40">
          <button
            onClick={() => setShowNavigationGuide(true)}
            className="group p-4 bg-black/30 backdrop-blur-2xl rounded-2xl border border-white/20 hover:bg-white/10 transition-all duration-300"
            title={t({ fr: 'Afficher le guide', en: 'Show guide', wo: 'Won jëfandikukat' })}
          >
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="text-left">
                <p className="text-white font-medium text-sm">
                  {t({ fr: 'Guide', en: 'Guide', wo: 'Jëfandikukat' })}
                </p>
                <p className="text-white/60 text-xs">
                  {t({ fr: 'Cliquez pour afficher', en: 'Click to show', wo: 'Click ngir won' })}
                </p>
              </div>
            </div>
          </button>
        </div>
      )}

      {/* Modal pour afficher les détails de l'œuvre */}
      {isModalOpen && selectedOeuvre && (
        <VirtualTourModal
          oeuvre={selectedOeuvre}
          onClose={handleCloseModal}
        />
      )}
    </div>
  );
};

export default VirtualTourPage;