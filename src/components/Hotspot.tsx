'use client';

import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';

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

interface HotspotProps {
  position: [number, number, number];
  oeuvre: Oeuvre;
  onClick: () => void;
}

const Hotspot: React.FC<HotspotProps> = ({ position, oeuvre, onClick }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  const [showLabel, setShowLabel] = useState(false);

  // Animation de pulsation
  useFrame((state) => {
    if (meshRef.current) {
      const time = state.clock.getElapsedTime();
      meshRef.current.scale.setScalar(1 + Math.sin(time * 2) * 0.2);
      meshRef.current.rotation.y = time * 0.3;
    }
  });

  return (
    <group position={position}>
      {/* Point d'interaction 3D moderne */}
      <mesh
        ref={meshRef}
        onClick={(event) => {
          event.stopPropagation();
          console.log('🎯 Hotspot cliqué:', oeuvre.titres.fr);
          onClick();
        }}
        onPointerOver={(event) => {
          event.stopPropagation();
          console.log('🎯 Hotspot survolé:', oeuvre.titres.fr);
          setHovered(true);
          setShowLabel(true);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={(event) => {
          event.stopPropagation();
          setHovered(false);
          setShowLabel(false);
          document.body.style.cursor = 'auto';
        }}
      >
        <sphereGeometry args={[0.8, 32, 32]} />
        <meshBasicMaterial
          color={hovered ? '#8B5CF6' : '#EF4444'}
          transparent
          opacity={hovered ? 1.0 : 0.8}
        />
      </mesh>

      {/* Anneaux de pulsation modernes */}
      <mesh>
        <ringGeometry args={[1.0, 1.4, 32]} />
        <meshBasicMaterial
          color={hovered ? '#8B5CF6' : '#F59E0B'}
          transparent
          opacity={hovered ? 0.8 : 0.4}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Deuxième anneau pour effet de profondeur */}
      <mesh>
        <ringGeometry args={[1.4, 1.8, 32]} />
        <meshBasicMaterial
          color="#FFD700"
          transparent
          opacity={hovered ? 0.6 : 0.2}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Troisième anneau externe avec effet de vague */}
      <mesh>
        <ringGeometry args={[1.8, 2.2, 32]} />
        <meshBasicMaterial
          color="#FF6B6B"
          transparent
          opacity={hovered ? 0.4 : 0.1}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Quatrième anneau pour effet de halo */}
      <mesh>
        <ringGeometry args={[2.2, 2.6, 32]} />
        <meshBasicMaterial
          color="#8B5CF6"
          transparent
          opacity={hovered ? 0.2 : 0.05}
          side={THREE.DoubleSide}
        />
      </mesh>


      {/* Label flottant moderne */}
      {showLabel && (
        <Html
          position={[0, 1.5, 0]}
          center
          distanceFactor={6}
          occlude
        >
          <div className="bg-black/80 backdrop-blur-2xl rounded-2xl p-4 shadow-2xl border border-white/20 max-w-sm">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 rounded-xl overflow-hidden bg-gradient-to-br from-purple-500 to-pink-500 p-1">
                <img
                  src={oeuvre.image}
                  alt={oeuvre.titres.fr}
                  className="w-full h-full object-cover rounded-lg"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-bold text-white text-sm truncate">
                  {oeuvre.titres.fr}
                </h4>
                <p className="text-xs text-white/70 truncate">
                  {oeuvre.metadata.culture}
                </p>
                <div className="flex items-center space-x-2 mt-2">
                  <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
                  <span className="text-xs text-purple-300 font-medium">
                    Cliquez pour découvrir
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Html>
      )}

      {/* Particules d'effet */}
      {hovered && (
        <group>
          {[...Array(8)].map((_, i) => (
            <mesh
              key={i}
              position={[
                Math.cos((i / 8) * Math.PI * 2) * 1.5,
                Math.sin((i / 8) * Math.PI * 2) * 0.5,
                Math.sin((i / 8) * Math.PI * 2) * 1.5
              ]}
            >
              <sphereGeometry args={[0.05, 8, 8]} />
              <meshBasicMaterial
                color="#F59E0B"
                transparent
                opacity={0.6}
              />
            </mesh>
          ))}
        </group>
      )}
    </group>
  );
};

export default Hotspot;
