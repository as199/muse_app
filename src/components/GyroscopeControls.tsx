'use client';

import React, { useEffect, useRef } from 'react';
import { useThree } from '@react-three/fiber';

interface GyroscopeControlsProps {
  enabled: boolean;
}

const GyroscopeControls: React.FC<GyroscopeControlsProps> = ({ enabled }) => {
  const { camera } = useThree();
  const permissionRef = useRef<boolean>(false);

  useEffect(() => {
    if (!enabled) return;

    let alpha = 0;
    let beta = 0;
    let gamma = 0;

    const handleOrientationChange = (event: DeviceOrientationEvent) => {
      if (event.alpha !== null) alpha = event.alpha;
      if (event.beta !== null) beta = event.beta;
      if (event.gamma !== null) gamma = event.gamma;

      // Convertir les angles du gyroscope en rotation de caméra
      const alphaRad = (alpha * Math.PI) / 180;
      const betaRad = (beta * Math.PI) / 180;
      const gammaRad = (gamma * Math.PI) / 180;

      // Appliquer la rotation à la caméra
      camera.rotation.order = 'YXZ';
      camera.rotation.y = -alphaRad;
      camera.rotation.x = -betaRad;
      camera.rotation.z = gammaRad;
    };

    const requestPermission = async () => {
      try {
        // Demander la permission pour l'orientation
        const deviceOrientationEvent = DeviceOrientationEvent as typeof DeviceOrientationEvent & {
          requestPermission?: () => Promise<string>;
        };
        if (typeof deviceOrientationEvent.requestPermission === 'function') {
          const permission = await deviceOrientationEvent.requestPermission();
          permissionRef.current = permission === 'granted';
        } else {
          permissionRef.current = true;
        }
      } catch (error) {
        console.warn('Permission pour le gyroscope refusée:', error);
        permissionRef.current = false;
      }
    };

    const setupGyroscope = async () => {
      await requestPermission();
      
      if (permissionRef.current) {
        window.addEventListener('deviceorientation', handleOrientationChange, true);
      }
    };

    setupGyroscope();

    return () => {
      window.removeEventListener('deviceorientation', handleOrientationChange, true);
    };
  }, [enabled, camera]);

  return null;
};

export default GyroscopeControls;
