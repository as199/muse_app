# 🏛️ Musée des Civilisations Noires - Application Web

Une application web moderne et responsive pour découvrir les collections du Musée des Civilisations Noires, développée avec Next.js 15, TypeScript et TailwindCSS.

## ✨ Fonctionnalités

### 🌍 Multilingue
- **3 langues** : Français, Anglais, Wolof
- **Changement de langue** en temps réel
- **Persistance** des préférences utilisateur

### 🎨 Interface Utilisateur
- **Design responsive** mobile-first
- **Navigation intuitive** avec Header et Footer
- **Cartes d'œuvres** interactives
- **Recherche avancée** avec filtres

### 🔊 Audio
- **Lecteur audio** intégré par langue
- **Transcription** des descriptions audio
- **Contrôles** play/pause et barre de progression

### 📱 Fonctionnalités Avancées
- **QR Codes** pour partager les œuvres
- **Recherche** par titre, description, culture, provenance
- **Filtres** par culture et période
- **Collections thématiques**

## 🚀 Installation et Lancement

### Prérequis
- Node.js 18+ 
- npm ou yarn

### Installation
```bash
# Cloner le projet
git clone <repository-url>
cd muse_app

# Installer les dépendances
npm install

# Lancer l'application en mode développement
npm run dev
```

### Commandes Disponibles
```bash
# Développement
npm run dev

# Build de production
npm run build

# Lancement en production
npm start

# Linting
npm run lint
```

## 📁 Structure du Projet

```
src/
├── app/                    # Pages Next.js (App Router)
│   ├── layout.tsx         # Layout principal
│   ├── page.tsx           # Page d'accueil
│   ├── o/[code]/          # Fiche œuvre (QR code)
│   ├── collections/        # Pages collections
│   └── recherche/          # Page de recherche
├── components/             # Composants React
│   ├── Header.tsx         # En-tête avec navigation
│   ├── Footer.tsx         # Pied de page
│   ├── CardOeuvre.tsx     # Carte d'œuvre
│   ├── AudioPlayer.tsx    # Lecteur audio
│   └── LanguageSwitcher.tsx # Sélecteur de langue
├── contexts/               # Contextes React
│   └── LanguageContext.tsx # Gestion multilingue
└── data/                   # Données statiques
    ├── oeuvres.json       # 10 œuvres d'art
    └── collections.json   # 5 collections thématiques

public/
├── images/                # Images des œuvres
└── audio/                 # Fichiers audio multilingues
```

## 🎯 Pages Disponibles

### 🏠 Accueil (`/`)
- Hero section avec CTA
- Œuvres à la une (3 cartes)
- Navigation rapide vers collections et recherche

### 🖼️ Fiche Œuvre (`/o/[code]`)
- Affichage complet d'une œuvre
- Image, titre, description, métadonnées
- Lecteur audio multilingue
- QR Code de partage
- Œuvres liées

### 📚 Collections (`/collections`)
- Liste des collections thématiques
- Cartes avec aperçu et nombre d'œuvres
- Navigation vers le détail de chaque collection

### 🔍 Recherche (`/recherche`)
- Recherche textuelle avancée
- Filtres par culture et période
- Résultats en temps réel
- Interface de filtrage intuitive

## 🌐 Multilingue

L'application supporte 3 langues :

| Langue | Code | Drapeau |
|--------|------|---------|
| Français | `fr` | 🇫🇷 |
| Anglais | `en` | 🇬🇧 |
| Wolof | `wo` | 🇸🇳 |

### Utilisation
```typescript
const { t, language, setLanguage } = useLanguage();

// Traduction
const title = t({ fr: 'Titre', en: 'Title', wo: 'Titre' });

// Changement de langue
setLanguage('en');
```

## 🎨 Personnalisation

### Couleurs
L'application utilise une palette de couleurs moderne :
- **Primaire** : Bleu (#2563eb)
- **Secondaire** : Violet (#7c3aed)
- **Accent** : Vert (#059669)
- **Neutre** : Gris (#6b7280)

### Typographie
- **Police principale** : Geist Sans
- **Police monospace** : Geist Mono
- **Tailles** : Responsive (sm, md, lg, xl)

## 📱 Responsive Design

L'application est optimisée pour tous les écrans :
- **Mobile** : < 768px
- **Tablet** : 768px - 1024px
- **Desktop** : > 1024px

## 🔧 Configuration

### Variables d'Environnement
Créer un fichier `.env.local` :
```env
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_MUSEUM_NAME="Musée des Civilisations Noires"
```

### TypeScript
Configuration stricte dans `tsconfig.json` :
- Strict mode activé
- Alias `@/*` vers `./src/*`
- Support des modules JSON

## 🚀 Déploiement

### Vercel (Recommandé)
```bash
# Installation de Vercel CLI
npm i -g vercel

# Déploiement
vercel
```

### Autres Plateformes
L'application est compatible avec :
- Netlify
- AWS Amplify
- Docker
- Serveur Node.js

## 📊 Données

### Œuvres (`oeuvres.json`)
Chaque œuvre contient :
- `id` : Identifiant unique
- `short_code` : Code pour QR (ex: MASK001)
- `titres` : Titre en 3 langues
- `descriptions` : Description en 3 langues
- `image` : Chemin vers l'image
- `audio` : Fichiers audio en 3 langues
- `transcript` : Transcription audio
- `metadata` : Culture, période, matériau, etc.
- `related_works` : IDs des œuvres liées

### Collections (`collections.json`)
Chaque collection contient :
- `id` : Identifiant unique
- `titre` : Titre en 3 langues
- `description` : Description en 3 langues
- `image` : Image de la collection
- `oeuvres` : IDs des œuvres de la collection

## 🎯 Fonctionnalités Futures

- [ ] Mode hors ligne (PWA)
- [ ] Favoris utilisateur
- [ ] Géolocalisation des œuvres
- [ ] Réalité augmentée
- [ ] Chatbot multilingue
- [ ] Système de commentaires
- [ ] Visites virtuelles 360°

## 🤝 Contribution

1. Fork le projet
2. Créer une branche feature (`git checkout -b feature/nouvelle-fonctionnalite`)
3. Commit les changements (`git commit -m 'Ajouter nouvelle fonctionnalité'`)
4. Push vers la branche (`git push origin feature/nouvelle-fonctionnalite`)
5. Ouvrir une Pull Request

## 📄 Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

## 👥 Équipe

- **Développement** : Assistant IA Claude
- **Design** : TailwindCSS + Composants personnalisés
- **Données** : Collections du Musée des Civilisations Noires

## 📞 Support

Pour toute question ou problème :
- Ouvrir une issue sur GitHub
- Contacter l'équipe de développement
- Consulter la documentation

---

**Musée des Civilisations Noires** - Découvrez la richesse des civilisations africaines 🌍