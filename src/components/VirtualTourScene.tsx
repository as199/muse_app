'use client';

import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sphere, Html } from '@react-three/drei';
import * as THREE from 'three';
import Hotspot from './Hotspot';
import GyroscopeControls from './GyroscopeControls';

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

interface VirtualTourSceneProps {
  hotspots: Hotspot[];
  onHotspotClick: (oeuvre: Oeuvre) => void;
  enableGyroscope?: boolean;
}

const VirtualTourScene: React.FC<VirtualTourSceneProps> = ({ hotspots, onHotspotClick, enableGyroscope = false }) => {
  const sphereRef = useRef<THREE.Mesh>(null);
  const [panoramaTexture, setPanoramaTexture] = React.useState<THREE.Texture | null>(null);
  const [showInstructions, setShowInstructions] = React.useState(true);

  // Faire disparaître les instructions après 3 secondes
  React.useEffect(() => {
    const timer = setTimeout(() => {
      setShowInstructions(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  // Charger la texture panoramique
  React.useEffect(() => {
    // Générer directement une texture programmatiquement (plus fiable)
    const canvas = document.createElement('canvas');
    canvas.width = 2048;
    canvas.height = 1024;
    const ctx = canvas.getContext('2d')!;
    
    // Créer un environnement de musée réaliste
    // Ciel
    const skyGradient = ctx.createLinearGradient(0, 0, 0, canvas.height * 0.3);
    skyGradient.addColorStop(0, '#87CEEB');
    skyGradient.addColorStop(0.5, '#B0E0E6');
    skyGradient.addColorStop(1, '#F5DEB3');
    
    ctx.fillStyle = skyGradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height * 0.3);
    
    // Murs du musée
    const wallGradient = ctx.createLinearGradient(0, canvas.height * 0.2, 0, canvas.height * 0.7);
    wallGradient.addColorStop(0, '#D2B48C');
    wallGradient.addColorStop(0.5, '#DEB887');
    wallGradient.addColorStop(1, '#CD853F');
    
    ctx.fillStyle = wallGradient;
    ctx.fillRect(0, canvas.height * 0.2, canvas.width, canvas.height * 0.5);
    
    // Sol (parquet)
    const floorGradient = ctx.createLinearGradient(0, canvas.height * 0.7, 0, canvas.height);
    floorGradient.addColorStop(0, '#8B4513');
    floorGradient.addColorStop(0.3, '#A0522D');
    floorGradient.addColorStop(1, '#654321');
    
    ctx.fillStyle = floorGradient;
    ctx.fillRect(0, canvas.height * 0.7, canvas.width, canvas.height * 0.3);
    
    // Colonnes architecturales
    ctx.strokeStyle = '#8B4513';
    ctx.lineWidth = 4;
    for (let i = 0; i < 8; i++) {
      const x = (i + 1) * canvas.width / 9;
      ctx.beginPath();
      ctx.moveTo(x, canvas.height * 0.2);
      ctx.lineTo(x, canvas.height * 0.7);
      ctx.stroke();
    }
    
    // Éclairage musée
    ctx.fillStyle = '#FFD700';
    ctx.globalAlpha = 0.6;
    for (let i = 0; i < 6; i++) {
      const x = (i + 1.5) * canvas.width / 7;
      const y = canvas.height * 0.15;
      const radius = 25;
      
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    
    // Fenêtres
    ctx.fillStyle = '#87CEEB';
    ctx.globalAlpha = 0.7;
    for (let i = 0; i < 4; i++) {
      const x = (i + 1) * canvas.width / 5 - 40;
      const y = canvas.height * 0.1;
      ctx.fillRect(x, y, 80, 100);
    }
    ctx.globalAlpha = 1;
    
    // Texte subtil
    ctx.fillStyle = '#8B4513';
    ctx.globalAlpha = 0.3;
    ctx.font = 'bold 48px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Musée des Civilisations Noires', canvas.width / 2, canvas.height / 2 - 20);
    
    ctx.font = '24px Arial';
    ctx.fillText('Visite Virtuelle 360°', canvas.width / 2, canvas.height / 2 + 20);
    ctx.globalAlpha = 1;
    
    const texture = new THREE.CanvasTexture(canvas);
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    setPanoramaTexture(texture);
    console.log('✅ Texture panoramique générée programmatiquement');
  }, []);

  // Animation de rotation lente
  useFrame((state, delta) => {
    if (sphereRef.current) {
      sphereRef.current.rotation.y += delta * 0.01;
    }
  });

  const material = useMemo(() => {
    if (!panoramaTexture) return null;
    return new THREE.MeshBasicMaterial({
      map: panoramaTexture,
      side: THREE.BackSide, // Intérieur de la sphère
    });
  }, [panoramaTexture]);

  return (
    <>
      {/* Sphère panoramique */}
      {material && (
        <Sphere ref={sphereRef} args={[50, 64, 32]} material={material} />
      )}
      
      {/* Éclairage musée sophistiqué */}
      <ambientLight intensity={0.4} color="#FFE4B5" />
      <directionalLight position={[10, 10, 5]} intensity={0.8} color="#FFD700" />
      <directionalLight position={[-10, 5, -5]} intensity={0.4} color="#87CEEB" />
      <pointLight position={[0, 10, 0]} intensity={0.5} color="#FFD700" />
      
      {/* Spots d'éclairage musée */}
      <pointLight position={[8, 8, 8]} intensity={0.3} color="#FFD700" />
      <pointLight position={[-8, 8, 8]} intensity={0.3} color="#FFD700" />
      <pointLight position={[8, 8, -8]} intensity={0.3} color="#FFD700" />
      <pointLight position={[-8, 8, -8]} intensity={0.3} color="#FFD700" />
      
      {/* Éclairage d'ambiance */}
      <hemisphereLight 
        args={["#87CEEB", "#8B4513", 0.3]} 
      />
      
      {/* Contrôles gyroscope pour mobile */}
      <GyroscopeControls enabled={enableGyroscope} />
      
      {/* Éléments décoratifs du musée */}
      {/* Colonnes architecturales */}
      {[...Array(8)].map((_, i) => {
        const angle = (i / 8) * Math.PI * 2;
        const radius = 15;
        return (
          <group key={`column-${i}`} position={[
            Math.cos(angle) * radius,
            -5,
            Math.sin(angle) * radius
          ]}>
            <mesh>
              <cylinderGeometry args={[0.3, 0.3, 10, 8]} />
              <meshBasicMaterial color="#8B4513" />
            </mesh>
            {/* Chapiteau */}
            <mesh position={[0, 5, 0]}>
              <cylinderGeometry args={[0.5, 0.3, 1, 8]} />
              <meshBasicMaterial color="#D2B48C" />
            </mesh>
          </group>
        );
      })}
      
      {/* Sol du musée avec motifs */}
      <mesh position={[0, -5, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[100, 100]} />
        <meshBasicMaterial color="#8B4513" />
      </mesh>
      
      {/* Motifs de sol */}
      {[...Array(5)].map((_, i) => (
        <mesh key={`floor-pattern-${i}`} position={[0, -4.9, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[i * 3, (i + 1) * 3, 16]} />
          <meshBasicMaterial color="#654321" transparent opacity={0.3} />
        </mesh>
      ))}
      
      {/* Particules flottantes pour l'ambiance */}
      {[...Array(20)].map((_, i) => {
        const angle = (i / 20) * Math.PI * 2;
        const radius = 20 + Math.random() * 10;
        const height = Math.random() * 8 - 4;
        return (
          <mesh 
            key={`particle-${i}`} 
            position={[
              Math.cos(angle) * radius,
              height,
              Math.sin(angle) * radius
            ]}
          >
            <sphereGeometry args={[0.1, 8, 8]} />
            <meshBasicMaterial 
              color="#FFD700" 
              transparent 
              opacity={0.6}
            />
          </mesh>
        );
      })}
      
      {/* Effets de lumière ambiante */}
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[0.5, 16, 16]} />
        <meshBasicMaterial 
          color="#FFD700" 
          transparent 
          opacity={0.1}
        />
      </mesh>

      {/* Hotspots pour les œuvres */}
      {hotspots.map((hotspot, index) => {
        console.log(`🎯 Rendu hotspot ${index + 1}:`, {
          id: hotspot.id,
          position: hotspot.position,
          oeuvre: hotspot.oeuvre.titres.fr
        });
        
        return (
          <Hotspot
            key={hotspot.id}
            position={hotspot.position}
            oeuvre={hotspot.oeuvre}
            onClick={() => onHotspotClick(hotspot.oeuvre)}
          />
        );
      })}
      
      {/* Instructions flottantes enrichies */}
      {showInstructions && (
        <Html
          position={[0, 0, -15]}
          center
          distanceFactor={8}
          occlude
        >
        <div className="bg-black/80 backdrop-blur-2xl rounded-3xl p-8 shadow-2xl border border-white/20 max-w-md">
          <div className="text-center">
            <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-white mb-3">
              Bienvenue dans la visite virtuelle
            </h3>
            <p className="text-white/80 mb-6">
              Explorez le musée en 360° et découvrez nos collections exceptionnelles
            </p>
            
            {/* Statistiques du musée */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-white/10 rounded-xl p-3">
                <div className="text-2xl font-bold text-white">10</div>
                <div className="text-xs text-white/60">Œuvres exposées</div>
              </div>
              <div className="bg-white/10 rounded-xl p-3">
                <div className="text-2xl font-bold text-white">3</div>
                <div className="text-xs text-white/60">Langues disponibles</div>
              </div>
            </div>
            
            {/* Indicateurs d'interaction */}
            <div className="flex items-center justify-center space-x-6 text-sm">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                <span className="text-white/80">Œuvres interactives</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-purple-500 rounded-full animate-pulse"></div>
                <span className="text-white/80">Audio multilingue</span>
              </div>
            </div>
          </div>
        </div>
        </Html>
      )}
    </>
  );
};

export default VirtualTourScene;
