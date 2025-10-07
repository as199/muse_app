'use client';

import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';

export default function About() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 pt-20">
      {/* Hero Section */}
      <section className="relative py-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-400 via-orange-500 to-red-600">
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
          {/* Floating geometric shapes */}
          <div className="absolute top-20 left-10 w-20 h-20 bg-white/10 rounded-full animate-pulse"></div>
          <div className="absolute top-40 right-20 w-16 h-16 bg-white/5 rounded-lg rotate-45 animate-bounce"></div>
          <div className="absolute bottom-40 left-1/4 w-12 h-12 bg-white/15 rounded-full animate-ping"></div>
        </div>
        
        <div className="relative z-10 max-w-6xl mx-auto text-center text-white">
          <div className="mb-8">
            <div className="inline-block px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium mb-6 animate-fade-in">
              🏛️ {t({ fr: 'Notre histoire', en: 'Our story', wo: 'Sunu taariix' })}
            </div>
          </div>
          
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 sm:mb-8 leading-tight">
            <span className="block bg-gradient-to-r from-white via-amber-100 to-orange-200 bg-clip-text text-transparent animate-slide-up">
              {t({ 
                fr: 'À propos du musée', 
                en: 'About the museum', 
                wo: 'Ci mbir musée bi' 
              })}
            </span>
          </h1>
          
          <p className="text-lg sm:text-xl md:text-2xl mb-8 sm:mb-10 lg:mb-12 text-white/90 max-w-4xl mx-auto leading-relaxed animate-fade-in-delay px-4">
            {t({ 
              fr: 'Découvrez l\'histoire, la mission et les valeurs du Musée des Civilisations Noires', 
              en: 'Discover the history, mission and values of the Museum of Black Civilizations', 
              wo: 'Seet taariix, yoon ak jëf yu musée Dundu Afrig' 
            })}
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 px-4 relative">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div>
                <div className="inline-block px-4 py-2 bg-gradient-to-r from-amber-100 to-orange-100 rounded-full text-amber-800 font-medium mb-6">
                  🎯 {t({ fr: 'Notre mission', en: 'Our mission', wo: 'Sunu yoon' })}
                </div>
                <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-900 via-amber-800 to-orange-700 bg-clip-text text-transparent mb-6">
                  {t({ 
                    fr: 'Préserver et partager', 
                    en: 'Preserve and share', 
                    wo: 'Ànd ak jëfandikoo' 
                  })}
                </h2>
                <p className="text-xl text-gray-600 leading-relaxed mb-8">
                  {t({ 
                    fr: 'Le Musée des Civilisations Noires a pour mission de préserver, valoriser et partager le patrimoine culturel africain à travers des collections exceptionnelles et des expériences immersives.', 
                    en: 'The Museum of Black Civilizations mission is to preserve, enhance and share African cultural heritage through exceptional collections and immersive experiences.', 
                    wo: 'Musée Dundu Afrig dañu koy jëfandikoo ngir ànd, yëkkati ak jëfandikoo koom-koom bu dundu Afrig ci collection yu mag ak xam-xam yu rafet.' 
                  })}
                </p>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center mb-4">
                    <span className="text-2xl">🎨</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {t({ fr: 'Collections', en: 'Collections', wo: 'Collection' })}
                  </h3>
                  <p className="text-gray-600">
                    {t({ 
                      fr: 'Plus de 1000 œuvres d\'art exceptionnelles', 
                      en: 'Over 1000 exceptional artworks', 
                      wo: 'Lu ëpp ci 1000 jëf yu rafet yu mag' 
                    })}
                  </p>
                </div>
                
                <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center mb-4">
                    <span className="text-2xl">🌍</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {t({ fr: 'Accessibilité', en: 'Accessibility', wo: 'Déggal' })}
                  </h3>
                  <p className="text-gray-600">
                    {t({ 
                      fr: 'Technologies innovantes pour tous', 
                      en: 'Innovative technologies for everyone', 
                      wo: 'Xaritu yu bees ngir képp' 
                    })}
                  </p>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="bg-gradient-to-br from-amber-100 to-orange-100 rounded-3xl p-8 shadow-2xl">
                <div className="bg-white rounded-2xl p-6 shadow-lg">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    {t({ fr: 'Nos valeurs', en: 'Our values', wo: 'Sunu jëf' })}
                  </h3>
                  <ul className="space-y-4">
                    <li className="flex items-start space-x-3">
                      <div className="w-6 h-6 bg-amber-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-white text-sm">✓</span>
                      </div>
                      <span className="text-gray-700">
                        {t({ 
                          fr: 'Respect de la diversité culturelle', 
                          en: 'Respect for cultural diversity', 
                          wo: 'Sàmm fara-fara bu dundu' 
                        })}
                      </span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <div className="w-6 h-6 bg-amber-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-white text-sm">✓</span>
                      </div>
                      <span className="text-gray-700">
                        {t({ 
                          fr: 'Innovation technologique', 
                          en: 'Technological innovation', 
                          wo: 'Xaritu bu bees' 
                        })}
                      </span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <div className="w-6 h-6 bg-amber-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-white text-sm">✓</span>
                      </div>
                      <span className="text-gray-700">
                        {t({ 
                          fr: 'Éducation et transmission', 
                          en: 'Education and transmission', 
                          wo: 'Jàng ak jëfandikoo' 
                        })}
                      </span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <div className="w-6 h-6 bg-amber-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-white text-sm">✓</span>
                      </div>
                      <span className="text-gray-700">
                        {t({ 
                          fr: 'Accessibilité universelle', 
                          en: 'Universal accessibility', 
                          wo: 'Déggal bu àdduna' 
                        })}
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* History Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 via-white to-blue-50 relative overflow-hidden">
        <div className="absolute inset-0 opacity-30" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23f3f4f6' fill-opacity='0.4'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}></div>
        
        <div className="max-w-6xl mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <div className="inline-block px-4 py-2 bg-gradient-to-r from-blue-100 to-indigo-100 rounded-full text-blue-800 font-medium mb-6">
              📚 {t({ fr: 'Notre histoire', en: 'Our history', wo: 'Sunu taariix' })}
            </div>
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-900 via-blue-800 to-indigo-700 bg-clip-text text-transparent mb-6">
              {t({ fr: 'Un voyage à travers le temps', en: 'A journey through time', wo: 'Téere ci jamono' })}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center group">
              <div className="w-20 h-20 bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg">
                <span className="text-3xl">🏛️</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                {t({ fr: '2018', en: '2018', wo: '2018' })}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {t({ 
                  fr: 'Inauguration du musée avec une vision de préservation du patrimoine africain', 
                  en: 'Museum inauguration with a vision of preserving African heritage', 
                  wo: 'Ubbu musée bi ak xel bu ànd koom-koom bu Afrig' 
                })}
              </p>
            </div>

            <div className="text-center group">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg">
                <span className="text-3xl">📱</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                {t({ fr: '2020', en: '2020', wo: '2020' })}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {t({ 
                  fr: 'Lancement de l\'application mobile et des technologies QR', 
                  en: 'Launch of mobile app and QR technologies', 
                  wo: 'Déggal app bu mobile ak xaritu QR' 
                })}
              </p>
            </div>

            <div className="text-center group">
              <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg">
                <span className="text-3xl">🌍</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                {t({ fr: '2024', en: '2024', wo: '2024' })}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {t({ 
                  fr: 'Expansion internationale et partenariats culturels', 
                  en: 'International expansion and cultural partnerships', 
                  wo: 'Yëkkati àdduna ak jëfandikoo bu dundu' 
                })}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 px-4 relative">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-block px-4 py-2 bg-gradient-to-r from-purple-100 to-pink-100 rounded-full text-purple-800 font-medium mb-6">
              👥 {t({ fr: 'Notre équipe', en: 'Our team', wo: 'Sunu mbooloo' })}
            </div>
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-900 via-purple-800 to-pink-700 bg-clip-text text-transparent mb-6">
              {t({ fr: 'Des experts passionnés', en: 'Passionate experts', wo: 'Xam-xam yu bëgg' })}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t({ 
                fr: 'Une équipe dédiée à la préservation et à la transmission de la culture africaine', 
                en: 'A team dedicated to preserving and transmitting African culture', 
                wo: 'Mbooloo mu jëfandikoo ngir ànd ak jëfandikoo dundu Afrig' 
              })}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100">
              <div className="w-20 h-20 bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl">👨‍💼</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2 text-center">
                {t({ fr: 'Dr. Aminata Diallo', en: 'Dr. Aminata Diallo', wo: 'Dr. Aminata Diallo' })}
              </h3>
              <p className="text-amber-600 font-semibold text-center mb-4">
                {t({ fr: 'Directrice générale', en: 'General Director', wo: 'Bokk bu mag' })}
              </p>
              <p className="text-gray-600 text-center">
                {t({ 
                  fr: 'Spécialiste en histoire de l\'art africain avec plus de 20 ans d\'expérience', 
                  en: 'Specialist in African art history with over 20 years of experience', 
                  wo: 'Xam-xam ci taariix jëf yu Afrig ak lu ëpp ci 20 at' 
                })}
              </p>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl">👨‍💻</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2 text-center">
                {t({ fr: 'Moussa Traoré', en: 'Moussa Traoré', wo: 'Moussa Traoré' })}
              </h3>
              <p className="text-blue-600 font-semibold text-center mb-4">
                {t({ fr: 'Directeur technique', en: 'Technical Director', wo: 'Bokk bu xaritu' })}
              </p>
              <p className="text-gray-600 text-center">
                {t({ 
                  fr: 'Expert en technologies numériques et innovation muséale', 
                  en: 'Expert in digital technologies and museum innovation', 
                  wo: 'Xam-xam ci xaritu bu digital ak musée bu bees' 
                })}
              </p>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100">
              <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl">👩‍🎓</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2 text-center">
                {t({ fr: 'Fatou Sarr', en: 'Fatou Sarr', wo: 'Fatou Sarr' })}
              </h3>
              <p className="text-green-600 font-semibold text-center mb-4">
                {t({ fr: 'Conservatrice', en: 'Curator', wo: 'Sàmm' })}
              </p>
              <p className="text-gray-600 text-center">
                {t({ 
                  fr: 'Conservatrice des collections et spécialiste en patrimoine culturel', 
                  en: 'Collections curator and cultural heritage specialist', 
                  wo: 'Sàmm collection ak xam-xam ci koom-koom bu dundu' 
                })}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-gradient-to-br from-gray-900 via-blue-900 to-indigo-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
        <div className="max-w-6xl mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <div className="inline-block px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-white font-medium mb-6">
              📞 {t({ fr: 'Contactez-nous', en: 'Contact us', wo: 'Jëfandikoo ak nun' })}
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              {t({ fr: 'Restons en contact', en: 'Stay in touch', wo: 'Ànd ak nun' })}
            </h2>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              {t({ 
                fr: 'Une question ? Une suggestion ? N\'hésitez pas à nous contacter', 
                en: 'A question? A suggestion? Don\'t hesitate to contact us', 
                wo: 'Lëndëm? Tànni? Bul xelal jëfandikoo ak nun' 
              })}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center group">
              <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-all duration-300">
                <span className="text-2xl">📍</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">
                {t({ fr: 'Adresse', en: 'Address', wo: 'Bii' })}
              </h3>
              <p className="text-white/80">
                {t({ 
                  fr: 'Avenue Cheikh Anta Diop, Dakar, Sénégal', 
                  en: 'Avenue Cheikh Anta Diop, Dakar, Senegal', 
                  wo: 'Avenue Cheikh Anta Diop, Dakar, Senegal' 
                })}
              </p>
            </div>

            <div className="text-center group">
              <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-all duration-300">
                <span className="text-2xl">📧</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">
                {t({ fr: 'Email', en: 'Email', wo: 'Email' })}
              </h3>
              <p className="text-white/80">
                info@museecivilisationsnoires.sn
              </p>
            </div>

            <div className="text-center group">
              <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-all duration-300">
                <span className="text-2xl">📱</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">
                {t({ fr: 'Téléphone', en: 'Phone', wo: 'Telefon' })}
              </h3>
              <p className="text-white/80">
                +221 33 825 98 90
              </p>
            </div>

            <div className="text-center group">
              <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-all duration-300">
                <span className="text-2xl">🕒</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">
                {t({ fr: 'Horaires', en: 'Hours', wo: 'Wàllu' })}
              </h3>
              <p className="text-white/80">
                {t({ 
                  fr: '9h - 18h (Mar-Dim)', 
                  en: '9am - 6pm (Tue-Sun)', 
                  wo: '9h - 18h (Talaata-Dibéer)' 
                })}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
