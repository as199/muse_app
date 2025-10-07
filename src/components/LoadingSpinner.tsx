'use client';

import React from 'react';

const LoadingSpinner: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center space-y-6">
      {/* Spinner animé */}
      <div className="relative">
        <div className="w-16 h-16 border-4 border-amber-200 rounded-full animate-spin border-t-amber-500"></div>
        <div className="absolute inset-0 w-16 h-16 border-4 border-transparent rounded-full animate-spin border-t-orange-500" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }}></div>
      </div>
      
      {/* Texte de chargement */}
      <div className="text-center">
        <h3 className="text-xl font-semibold text-gray-800 mb-2">
          Chargement de la visite virtuelle...
        </h3>
        <p className="text-gray-600 text-sm">
          Préparation de votre expérience immersive
        </p>
      </div>
      
      {/* Barre de progression */}
      <div className="w-64 bg-gray-200 rounded-full h-2 overflow-hidden">
        <div className="h-full bg-gradient-to-r from-amber-500 to-orange-500 rounded-full animate-pulse"></div>
      </div>
    </div>
  );
};

export default LoadingSpinner;
