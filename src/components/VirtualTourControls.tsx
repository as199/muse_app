'use client';

import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';

interface VirtualTourControlsProps {
  onToggleFullscreen: () => void;
  isFullscreen: boolean;
  isMobile?: boolean;
  gyroscopeEnabled?: boolean;
  onToggleGyroscope?: () => void;
}

const VirtualTourControls: React.FC<VirtualTourControlsProps> = ({
  onToggleFullscreen,
  isFullscreen,
  isMobile = false,
  gyroscopeEnabled = false,
  onToggleGyroscope
}) => {
  const { t } = useLanguage();

  return (
    <div className="fixed top-24 right-6 z-40 space-y-4">
      {/* Bouton plein écran moderne */}
      <button
        onClick={onToggleFullscreen}
        className="group relative p-4 bg-black/20 backdrop-blur-2xl rounded-2xl border border-white/10 hover:bg-white/10 transition-all duration-300"
        title={isFullscreen ? 'Sortir du plein écran' : 'Plein écran'}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        <svg className="relative w-6 h-6 text-white group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          {isFullscreen ? (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 9V4.5M9 9H4.5M9 9L3.5 3.5M15 9h4.5M15 9V4.5M15 9l5.5-5.5M9 15v4.5M9 15H4.5M9 15l-5.5 5.5M15 15h4.5M15 15v4.5m0-4.5l5.5 5.5" />
          ) : (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
          )}
        </svg>
      </button>

      {/* Bouton gyroscope pour mobile */}
      {isMobile && onToggleGyroscope && (
        <button
          onClick={onToggleGyroscope}
          className={`group relative p-4 backdrop-blur-2xl rounded-2xl border transition-all duration-300 ${
            gyroscopeEnabled
              ? 'bg-purple-500/20 hover:bg-purple-500/30 text-white border-purple-400/50'
              : 'bg-black/20 hover:bg-white/10 text-white border-white/10'
          }`}
          title={gyroscopeEnabled ? 'Désactiver le gyroscope' : 'Activer le gyroscope'}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          <svg className="relative w-6 h-6 transition-colors group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
          </svg>
        </button>
      )}

      {/* Bouton d'aide moderne */}
      <button
        className="group relative p-4 bg-black/20 backdrop-blur-2xl rounded-2xl border border-white/10 hover:bg-white/10 transition-all duration-300"
        title={t({ fr: 'Aide', en: 'Help', wo: 'Dimbali' })}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        <svg className="relative w-6 h-6 text-white group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      </button>

      {/* Bouton de réinitialisation moderne */}
      <button
        className="group relative p-4 bg-black/20 backdrop-blur-2xl rounded-2xl border border-white/10 hover:bg-white/10 transition-all duration-300"
        title={t({ fr: 'Réinitialiser la vue', en: 'Reset view', wo: 'Dellu seetu' })}
        onClick={() => {
          window.dispatchEvent(new CustomEvent('resetView'));
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        <svg className="relative w-6 h-6 text-white group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
        </svg>
      </button>
    </div>
  );
};

export default VirtualTourControls;
