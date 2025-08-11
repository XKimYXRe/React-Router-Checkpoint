# 🎬 Application Cinéma avec React Router

Une application de films moderne construite avec React et React Router, permettant de naviguer entre une page d'accueil avec une grille de films et des pages de détails individuelles.

## ✨ Fonctionnalités

- **Page d'accueil** : Affichage d'une grille de cartes de films avec informations de base
- **Pages de détails** : Description complète et bande-annonce pour chaque film
- **Navigation fluide** : Utilisation de React Router pour une expérience utilisateur optimale
- **Design responsive** : Interface adaptée aux différentes tailles d'écran
- **Animations** : Effets visuels pour améliorer l'expérience utilisateur

## 🚀 Installation et démarrage

1. **Installer les dépendances** :
   ```bash
   npm install
   ```

2. **Démarrer l'application** :
   ```bash
   npm start
   ```

3. **Ouvrir dans le navigateur** :
   L'application sera accessible à l'adresse `http://localhost:3000`

## 📁 Structure du projet

```
src/
├── components/
│   ├── MovieCard.js          # Composant carte de film
│   └── MovieCard.css         # Styles des cartes
├── pages/
│   ├── Home.js               # Page d'accueil
│   ├── Home.css              # Styles de la page d'accueil
│   ├── MovieDetail.js        # Page de détails du film
│   └── MovieDetail.css       # Styles de la page de détails
├── data/
│   └── movies.js             # Données des films
├── App.js                    # Composant principal avec routage
├── App.css                   # Styles globaux
└── index.js                  # Point d'entrée
```

## 🎯 Fonctionnalités implémentées

### Page d'accueil (`/`)
- Grille responsive de cartes de films
- Informations affichées : titre, année, genre, note, réalisateur
- Effet de survol avec overlay "Voir les détails"
- Navigation vers la page de détails au clic

### Page de détails (`/movie/:id`)
- Affichage complet des informations du film
- Synopsis détaillé
- Bande-annonce intégrée (YouTube)
- Bouton de retour vers l'accueil
- Gestion des erreurs pour les films inexistants

### Navigation
- Utilisation de React Router v6
- Routes paramétrées pour les détails des films
- Navigation programmatique avec `useNavigate`
- Gestion des paramètres d'URL avec `useParams`

## 🎨 Design

- **Palette de couleurs** : Dégradé violet-bleu moderne
- **Typographie** : Police système avec hiérarchie claire
- **Animations** : Transitions fluides et effets de survol
- **Responsive** : Adaptation mobile-first
- **Accessibilité** : Focus styles et navigation clavier

## 🔧 Technologies utilisées

- **React 18** : Framework principal
- **React Router v6** : Gestion du routage
- **CSS3** : Styles et animations
- **JavaScript ES6+** : Logique de l'application

## 📱 Compatibilité

- Navigateurs modernes (Chrome, Firefox, Safari, Edge)
- Responsive design pour mobile, tablette et desktop
- Support des fonctionnalités d'accessibilité

## 🚀 Déploiement

L'application peut être déployée sur n'importe quelle plateforme supportant les applications React :

```bash
npm run build
```

Les fichiers de production seront générés dans le dossier `build/`.
