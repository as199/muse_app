'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';

interface AudioPlayerProps {
  audioFiles: {
    fr: string;
    en: string;
    wo: string;
  };
  transcript?: {
    fr: string;
    en: string;
    wo: string;
  };
  className?: string;
}

const AudioPlayer: React.FC<AudioPlayerProps> = ({ 
  audioFiles, 
  transcript, 
  className = '' 
}) => {
  const { language, t } = useLanguage();
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentAudioFile = audioFiles[language];

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateTime = () => setCurrentTime(audio.currentTime);
    const updateDuration = () => setDuration(audio.duration);
    const handleEnded = () => setIsPlaying(false);

    audio.addEventListener('timeupdate', updateTime);
    audio.addEventListener('loadedmetadata', updateDuration);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('timeupdate', updateTime);
      audio.removeEventListener('loadedmetadata', updateDuration);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [currentAudioFile]);

  const togglePlayPause = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.play();
      setIsPlaying(true);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const audio = audioRef.current;
    if (!audio) return;

    const newTime = parseFloat(e.target.value);
    audio.currentTime = newTime;
    setCurrentTime(newTime);
  };

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <div className={`bg-gradient-to-br from-white to-gray-50 rounded-2xl shadow-xl border border-gray-200 p-6 ${className}`}>
      <audio
        ref={audioRef}
        src={currentAudioFile}
        preload="metadata"
      />
      
      <div className="flex items-center space-x-6 mb-6">
        <button
          onClick={togglePlayPause}
          className="group relative flex items-center justify-center w-16 h-16 bg-gradient-to-br from-amber-500 to-orange-600 text-white rounded-2xl hover:from-amber-600 hover:to-orange-700 focus:outline-none focus:ring-4 focus:ring-amber-200 focus:ring-offset-2 transition-all duration-300 hover:scale-105 shadow-lg"
          aria-label={isPlaying ? 'Pause' : 'Play'}
        >
          {isPlaying ? (
            <svg className="w-7 h-7 group-hover:scale-110 transition-transform duration-200" fill="currentColor" viewBox="0 0 24 24">
              <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z"/>
            </svg>
          ) : (
            <svg className="w-7 h-7 ml-1 group-hover:scale-110 transition-transform duration-200" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z"/>
            </svg>
          )}
          <div className="absolute inset-0 bg-white/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </button>

        <div className="flex-1">
          <div className="flex items-center space-x-3 text-sm">
            <span className="text-gray-500 font-mono min-w-[40px]">{formatTime(currentTime)}</span>
            <div className="flex-1 relative">
              <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-amber-400 to-orange-500 rounded-full transition-all duration-100 relative"
                  style={{ width: `${duration ? (currentTime / duration) * 100 : 0}%` }}
                >
                  <div className="absolute right-0 top-1/2 transform translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full shadow-lg border-2 border-amber-500"></div>
                </div>
              </div>
              <input
                type="range"
                min="0"
                max={duration || 0}
                value={currentTime}
                onChange={handleSeek}
                className="absolute inset-0 w-full h-3 opacity-0 cursor-pointer"
              />
            </div>
            <span className="text-gray-500 font-mono min-w-[40px]">{formatTime(duration)}</span>
          </div>
          
          <div className="mt-2 flex items-center justify-center">
            <div className="flex items-center space-x-2 text-xs text-gray-400">
              <div className="w-2 h-2 bg-amber-400 rounded-full animate-pulse"></div>
              <span>
                {language === 'fr' && 'Lecture en cours'}
                {language === 'en' && 'Playing'}
                {language === 'wo' && 'Déggal'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {transcript && (
        <div className="mt-6 p-4 bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl border border-amber-200">
          <div className="flex items-center space-x-2 mb-3">
            <div className="w-6 h-6 bg-gradient-to-r from-amber-400 to-orange-500 rounded-full flex items-center justify-center">
              <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
              </svg>
            </div>
            <h4 className="text-sm font-semibold text-amber-800">
              {language === 'fr' && 'Transcription'}
              {language === 'en' && 'Transcript'}
              {language === 'wo' && 'Xamal'}
            </h4>
          </div>
          <p className="text-sm text-amber-700 leading-relaxed">
            {t(transcript)}
          </p>
        </div>
      )}
    </div>
  );
};

export default AudioPlayer;
