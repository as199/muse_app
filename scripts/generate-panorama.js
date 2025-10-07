const fs = require('fs');
const path = require('path');

// Créer une image panoramique 360° de placeholder
function generatePanoramaImage() {
  const width = 2048;
  const height = 1024;
  
  // Créer un canvas virtuel pour générer l'image
  const canvas = {
    width,
    height,
    getContext: () => ({
      createLinearGradient: (x1, y1, x2, y2) => ({
        addColorStop: () => {},
        fillStyle: null
      }),
      fillRect: () => {},
      fillStyle: null
    })
  };

  // Générer le contenu SVG pour l'image panoramique
  const svgContent = `
<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="skyGradient" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color:#87CEEB;stop-opacity:1" />
      <stop offset="30%" style="stop-color:#B0E0E6;stop-opacity:1" />
      <stop offset="70%" style="stop-color:#F5DEB3;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#8B4513;stop-opacity:1" />
    </linearGradient>
    <linearGradient id="floorGradient" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" style="stop-color:#8B4513;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#654321;stop-opacity:1" />
    </linearGradient>
  </defs>
  
  <!-- Ciel et environnement -->
  <rect width="100%" height="100%" fill="url(#skyGradient)"/>
  
  <!-- Sol du musée -->
  <rect x="0" y="${height * 0.7}" width="${width}" height="${height * 0.3}" fill="url(#floorGradient)"/>
  
  <!-- Murs du musée -->
  <rect x="0" y="${height * 0.2}" width="${width}" height="${height * 0.5}" fill="#D2B48C" opacity="0.8"/>
  
  <!-- Colonnes architecturales -->
  <g stroke="#8B4513" stroke-width="3" fill="none">
    ${Array.from({length: 8}, (_, i) => 
      `<line x1="${(i + 1) * width / 9}" y1="${height * 0.2}" x2="${(i + 1) * width / 9}" y2="${height * 0.7}"/>`
    ).join('')}
  </g>
  
  <!-- Éclairage du musée -->
  <g fill="#FFD700" opacity="0.6">
    ${Array.from({length: 6}, (_, i) => 
      `<circle cx="${(i + 1.5) * width / 7}" cy="${height * 0.15}" r="20"/>`
    ).join('')}
  </g>
  
  <!-- Fenêtres -->
  <g fill="#87CEEB" opacity="0.7">
    ${Array.from({length: 4}, (_, i) => 
      `<rect x="${(i + 1) * width / 5 - 30}" y="${height * 0.1}" width="60" height="80"/>`
    ).join('')}
  </g>
  
  <!-- Texte de placeholder -->
  <text x="${width/2}" y="${height/2}" text-anchor="middle" font-family="Arial, sans-serif" font-size="48" fill="#8B4513" opacity="0.3">
    Musée des Civilisations Noires
  </text>
  <text x="${width/2}" y="${height/2 + 60}" text-anchor="middle" font-family="Arial, sans-serif" font-size="24" fill="#8B4513" opacity="0.5">
    Visite Virtuelle 360°
  </text>
</svg>`;

  // Créer le dossier s'il n'existe pas
  const panoramaDir = path.join(__dirname, '..', 'public', 'images', 'panorama');
  if (!fs.existsSync(panoramaDir)) {
    fs.mkdirSync(panoramaDir, { recursive: true });
  }

  // Sauvegarder l'image SVG
  const svgPath = path.join(panoramaDir, 'museum_360.svg');
  fs.writeFileSync(svgPath, svgContent);
  
  console.log('✅ Image panoramique SVG générée:', svgPath);
  
  // Créer aussi une version JPG simple
  const jpgContent = `
# Image panoramique 360° pour le Musée des Civilisations Noires
# Cette image représente l'intérieur d'une salle de musée
# Format: Équirectangulaire 360°
# Dimensions: 2048x1024 pixels
# Usage: Texture pour la visite virtuelle 3D

# Pour remplacer par une vraie photo 360°:
# 1. Prendre une photo panoramique avec un appareil 360°
# 2. Utiliser un logiciel de stitching (PTGui, Autopano, etc.)
# 3. Exporter en format équirectangulaire
# 4. Remplacer ce fichier par l'image finale
`;

  const jpgPath = path.join(panoramaDir, 'museum_360.jpg');
  fs.writeFileSync(jpgPath, jpgContent);
  
  console.log('✅ Placeholder JPG créé:', jpgPath);
}

// Exécuter la génération
generatePanoramaImage();
