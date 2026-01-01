# AgriTech Platform - Frontend

## 🌾 Vue d'ensemble

**AgriTech Platform** est une application web moderne pour la gestion agricole, construite avec les technologies les plus récentes du développement web. Cette plateforme permet de suivre, analyser et optimiser les opérations agricoles avec une interface utilisateur intuitive et performante.

## 🚀 Technologies Utilisées

- **React 18+** - Bibliothèque UI moderne
- **TypeScript** - Typage statique pour une meilleure maintenabilité
- **Vite** - Outil de build ultra-rapide
- **SWC** - Compilateur Rust pour des performances optimales
- **ESLint** - Linting avancé avec règles TypeScript
- **PNPM** - Gestionnaire de paquets rapide et efficace
- **CSS Modules/Tailwind** - Styles modulaires (selon configuration)

## 🎨 Design System & Branding

### Palette de Couleurs
- **Vert Primaire** (`#2E7D32`) - Représente la croissance et la nature
- **Vert Secondaire** (`#4CAF50`) - Accents et actions
- **Jaune Agri** (`#FFC107`) - Alertes et mises en garde
- **Brun Terre** (`#795548`) - Éléments naturels
- **Blanc/Naturel** (`#FAF9F6`) - Arrière-plan principal

### Logo
Le logo AgriTech combine :
- 🌱 Une feuille stylisée représentant la croissance
- 📊 Des graphiques intégrés pour l'analytique
- 🔗 Des connexions pour la chaîne d'approvisionnement

### Icônes
- **Pack d'icônes Material Design** pour une cohérence visuelle
- **Icônes personnalisées** pour les fonctionnalités agricoles spécifiques
- **Système d'icônes responsive** adapté à tous les écrans

## 📁 Structure du Projet

```
agri-frontend/
├── public/
│   ├── logo.svg              # Logo principal
│   ├── favicon.ico           # Favicon
│   └── icons/                # Icônes statiques
├── src/
│   ├── assets/
│   │   ├── images/           # Images et illustrations
│   │   ├── icons/            # Icônes SVG
│   │   └── fonts/            # Polices personnalisées
│   ├── components/
│   │   ├── common/           # Composants réutilisables
│   │   ├── layout/           # Composants de mise en page
│   │   ├── ui/               # Éléments d'interface
│   │   └── features/         # Composants spécifiques aux fonctionnalités
│   ├── hooks/                # Hooks personnalisés React
│   ├── utils/                # Fonctions utilitaires
│   ├── types/                # Définitions TypeScript
│   ├── styles/               # Fichiers de style globaux
│   ├── App.tsx               # Composant racine
│   └── main.tsx              # Point d'entrée
├── .eslintrc.js              # Configuration ESLint
├── tsconfig.json             # Configuration TypeScript
├── vite.config.ts            # Configuration Vite
└── package.json              # Dépendances et scripts
```

## ⚙️ Installation et Configuration

### Prérequis
- Node.js 18+ 
- PNPM 8+ (recommandé) ou npm/yarn

### Installation

1. **Cloner le dépôt**
```bash
git clone [repository-url]
cd agri-frontend
```

2. **Installer les dépendances**
```bash
pnpm install
# ou
npm install
```

3. **Variables d'environnement**
```bash
cp .env.example .env.local
```
Configurer les variables :
```env
VITE_API_URL=http://localhost:3000/api
VITE_APP_NAME=AgriTech Platform
VITE_GOOGLE_MAPS_API_KEY=votre_cle_api
```

## 🛠️ Scripts Disponibles

```bash
# Développement
pnpm dev              # Lance le serveur de développement
pnpm dev:host         # Accessible sur le réseau local

# Build
pnpm build            # Build de production
pnpm build:analyze    # Analyse du bundle
pnpm preview          # Prévisualisation du build

# Qualité du code
pnpm lint             # Exécute ESLint
pnpm lint:fix         # Corrige automatiquement les problèmes
pnpm type-check       # Vérification TypeScript
pnpm format           # Formate le code avec Prettier

# Tests
pnpm test             # Exécute les tests
pnpm test:watch       # Mode watch pour les tests
pnpm test:coverage    # Génère un rapport de couverture
```

## 🧪 Configuration de Développement

### ESLint Configuration Avancée

```js
// eslint.config.js
import { defineConfig } from 'eslint/config';
import globals from 'globals';
import reactX from 'eslint-plugin-react-x';
import reactDom from 'eslint-plugin-react-dom';
import tseslint from 'typescript-eslint';

export default defineConfig([
  { ignores: ['dist', 'node_modules', 'coverage'] },
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      tseslint.configs.recommendedTypeChecked,
      tseslint.configs.stylisticTypeChecked,
      reactX.configs['recommended-typescript'],
      reactDom.configs.recommended,
    ],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: {
        ...globals.browser,
        ...globals.node,
      },
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      '@typescript-eslint/no-unused-vars': ['warn', { 
        argsIgnorePattern: '^_',
        varsIgnorePattern: '^_' 
      }],
      'react-x/no-unstable-context-value': 'off',
    },
  },
]);
```

### Configuration Vite Optimisée

```typescript
// vite.config.ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';
import { visualizer } from 'rollup-plugin-visualizer';

export default defineConfig({
  plugins: [
    react({
      tsDecorators: true,
      devTarget: 'es2022',
    }),
    visualizer({
      filename: 'dist/stats.html',
      open: true,
      gzipSize: true,
      brotliSize: true,
    }),
  ],
  resolve: {
    alias: {
      '@': '/src',
      '@components': '/src/components',
      '@assets': '/src/assets',
    },
  },
  build: {
    target: 'es2022',
    minify: 'terser',
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
          utils: ['lodash-es', 'date-fns', 'axios'],
        },
      },
    },
  },
  server: {
    port: 5173,
    host: true,
    open: true,
  },
});
```

## 🎯 Fonctionnalités Principales

### Module Agricole
- 📊 Tableau de bord agricole
- 🌱 Gestion des cultures
- 💧 Suivi de l'irrigation
- 🌤️ Intégration météo
- 📈 Analytics de rendement

### Chaîne d'Approvisionnement
- 🚚 Traçabilité des produits
- 📦 Gestion des stocks
- 🔄 Logistique
- 📋 Contrôle qualité

### Interface Utilisateur
- 🎨 Design System complet
- 📱 Responsive design
- 🌓 Mode sombre/clair
- 🔍 Recherche avancée
- 📊 Visualisations de données

## 🔧 Configuration de Build

### Optimisations de Performance
- **Code splitting** automatique
- **Lazy loading** des routes
- **Tree shaking** avancé
- **Compression** Gzip/Brotli
- **Cache** des assets statiques

### Analyse du Bundle
```bash
# Génère un rapport d'analyse visuelle
pnpm build:analyze

# Ouvre le rapport dans le navigateur
open dist/stats.html
```

## 📱 Compatibilité Navigateurs

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 🧪 Tests

### Structure des Tests
```
src/
├── components/
│   └── Button/
│       ├── Button.tsx
│       ├── Button.test.tsx
│       └── Button.module.css
└── __tests__/
    └── utils/
        └── formatters.test.ts
```

### Exécution des Tests
```bash
# Tous les tests
pnpm test

# Tests avec interface UI
pnpm test:ui

# Tests en mode watch
pnpm test:watch

# Couverture de code
pnpm test:coverage
```

## 🚀 Déploiement

### Build de Production
```bash
# Build optimisé
pnpm build

# Vérifier le build
pnpm preview
```

### Configuration CI/CD
Exemple de configuration GitHub Actions :
```yaml
name: Deploy
on:
  push:
    branches: [main]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: pnpm/action-setup@v2
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: pnpm install
      - run: pnpm lint
      - run: pnpm type-check
      - run: pnpm test
      - run: pnpm build
      - uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

## 📖 Guide de Contribution

1. **Fork** le projet
2. **Créer une branche** (`git checkout -b feature/AmazingFeature`)
3. **Commit** vos changements (`git commit -m 'Add AmazingFeature'`)
4. **Push** vers la branche (`git push origin feature/AmazingFeature`)
5. **Ouvrir une Pull Request**

### Convention de Commits
```
feat: nouvelle fonctionnalité
fix: correction de bug
docs: documentation
style: formatage
refactor: refactorisation
test: tests
chore: maintenance
```

## 🔒 Sécurité

- Validation des entrées utilisateur
- Protection contre les attaques XSS
- Headers de sécurité HTTP
- Gestion sécurisée des tokens
- Audit des dépendances (`pnpm audit`)

## 📞 Support

Pour les problèmes techniques :
1. Vérifier les logs de développement
2. Consulter la documentation
3. Ouvrir une issue sur GitHub
4. Contacter l'équipe technique

## 📄 Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

---

**Développé avec ❤️ pour l'agriculture moderne** 🌱

*Version 1.0.0 - Construit avec React + TypeScript + Vite*