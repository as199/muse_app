'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import CardOeuvre from '@/components/CardOeuvre';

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

export default function RecherchePage() {
  const { t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCulture, setSelectedCulture] = useState('');
  const [selectedPeriod, setSelectedPeriod] = useState('');
  const [oeuvres, setOeuvres] = useState<Oeuvre[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  useEffect(() => {
    const loadData = async () => {
      try {
        const oeuvresResponse = await fetch('/data/oeuvres.json');
        const oeuvresData = await oeuvresResponse.json();
        setOeuvres(oeuvresData);
        setIsLoading(false);
      } catch (error) {
        console.error('Erreur lors du chargement des données:', error);
        setIsLoading(false);
      }
    };

    loadData();
  }, []);

  // Obtenir les cultures et périodes uniques pour les filtres
  const cultures = useMemo(() => {
    const uniqueCultures = [...new Set(oeuvres.map(o => o.metadata.culture))];
    return uniqueCultures.sort();
  }, [oeuvres]);

  const periods = useMemo(() => {
    const uniquePeriods = [...new Set(oeuvres.map(o => o.metadata.periode))];
    return uniquePeriods.sort();
  }, [oeuvres]);

  // Filtrer les œuvres
  const filteredOeuvres = useMemo(() => {
    return oeuvres.filter(oeuvre => {
      const matchesSearch = searchTerm === '' || 
        t(oeuvre.titres).toLowerCase().includes(searchTerm.toLowerCase()) ||
        t(oeuvre.descriptions).toLowerCase().includes(searchTerm.toLowerCase()) ||
        oeuvre.metadata.culture.toLowerCase().includes(searchTerm.toLowerCase()) ||
        oeuvre.metadata.provenance.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesCulture = selectedCulture === '' || oeuvre.metadata.culture === selectedCulture;
      const matchesPeriod = selectedPeriod === '' || oeuvre.metadata.periode === selectedPeriod;
      
      return matchesSearch && matchesCulture && matchesPeriod;
    });
  }, [oeuvres, searchTerm, selectedCulture, selectedPeriod, t]);

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedCulture('');
    setSelectedPeriod('');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 pt-20 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">
            {t({ fr: 'Chargement...', en: 'Loading...', wo: 'Jëfandikukat...' })}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            {t({ fr: 'Recherche', en: 'Search', wo: 'Seet' })}
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t({ 
              fr: 'Trouvez les œuvres qui vous intéressent en utilisant notre moteur de recherche avancé.', 
              en: 'Find the works that interest you using our advanced search engine.', 
              wo: 'Seet jëf yi nga bëgg ci jëfandikukat seet bu mag.' 
            })}
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="space-y-6">
            {/* Search Bar */}
            <div>
              <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-2">
                {t({ fr: 'Rechercher', en: 'Search', wo: 'Seet' })}
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <input
                  type="text"
                  id="search"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder={t({ 
                    fr: 'Titre, description, culture, provenance...', 
                    en: 'Title, description, culture, origin...', 
                    wo: 'Titre, xamal, dundu, jóge...' 
                  })}
                  className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* Filters */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="culture" className="block text-sm font-medium text-gray-700 mb-2">
                  {t({ fr: 'Culture', en: 'Culture', wo: 'Dundu' })}
                </label>
                <select
                  id="culture"
                  value={selectedCulture}
                  onChange={(e) => setSelectedCulture(e.target.value)}
                  className="block w-full px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">
                    {t({ fr: 'Toutes les cultures', en: 'All cultures', wo: 'Dundu yépp' })}
                  </option>
                  {cultures.map((culture) => (
                    <option key={culture} value={culture}>
                      {culture}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="period" className="block text-sm font-medium text-gray-700 mb-2">
                  {t({ fr: 'Période', en: 'Period', wo: 'Jamono' })}
                </label>
                <select
                  id="period"
                  value={selectedPeriod}
                  onChange={(e) => setSelectedPeriod(e.target.value)}
                  className="block w-full px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">
                    {t({ fr: 'Toutes les périodes', en: 'All periods', wo: 'Jamono yépp' })}
                  </option>
                  {periods.map((period) => (
                    <option key={period} value={period}>
                      {period}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Clear Filters */}
            {(searchTerm || selectedCulture || selectedPeriod) && (
              <div className="flex justify-end">
                <button
                  onClick={clearFilters}
                  className="text-blue-600 hover:text-blue-800 font-medium text-sm"
                >
                  {t({ fr: 'Effacer les filtres', en: 'Clear filters', wo: 'Fay filtres' })}
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Results */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">
              {t({ fr: 'Résultats', en: 'Results', wo: 'Natlu' })}
            </h2>
            <span className="text-gray-600">
              {filteredOeuvres.length} {t({ 
                fr: filteredOeuvres.length <= 1 ? 'œuvre trouvée' : 'œuvres trouvées', 
                en: filteredOeuvres.length <= 1 ? 'work found' : 'works found', 
                wo: filteredOeuvres.length <= 1 ? 'jëf lañu seet' : 'jëf lañu seet' 
              })}
            </span>
          </div>

          {filteredOeuvres.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredOeuvres.map((oeuvre) => (
                <CardOeuvre
                  key={oeuvre.id}
                  oeuvre={oeuvre}
                  showDescription={true}
                  showMetadata={true}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="text-gray-400 mb-4">
                <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                {t({ fr: 'Aucun résultat trouvé', en: 'No results found', wo: 'Natlu lañu seetul' })}
              </h3>
              <p className="text-gray-600 mb-4">
                {t({ 
                  fr: 'Essayez de modifier vos critères de recherche ou d\'effacer les filtres.', 
                  en: 'Try modifying your search criteria or clearing the filters.', 
                  wo: 'Jëfandikukat seet bi nga def walla fay filtres.' 
                })}
              </p>
              <button
                onClick={clearFilters}
                className="inline-block bg-blue-600 text-white font-semibold px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors duration-300"
              >
                {t({ fr: 'Effacer les filtres', en: 'Clear filters', wo: 'Fay filtres' })}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
