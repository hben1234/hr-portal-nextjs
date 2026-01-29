# FSJES Professor Management Portal 

![Status](https://img.shields.io/badge/Status-Functional_MVP-green) ![Stack](https://img.shields.io/badge/Tech-Next.js_14_%2B_Firebase-black) ![Security](https://img.shields.io/badge/Security-Hybrid_Auth-blue)

Une plateforme de gestion RH complète développée pour la **Faculté des Sciences Juridiques, Économiques et Sociales (FSJES)**. 
Ce projet dépasse le simple CRUD en implémentant une architecture "Serverless" avec **Firebase**, une gestion sécurisée des sessions, et des fonctionnalités avancées de préservation des données.

##  Fonctionnalités Clés (Engineering Highlights)

### 1. Gestion de Données Avancée (Soft Delete)
Contrairement à une suppression classique, ce système implémente un **"Soft Delete"** (Suppression Logique) :
* **Sécurité des données :** Les professeurs supprimés ne sont pas effacés mais marqués comme `isDeleted: true`.
* **Corbeille fonctionnelle :** Une interface dédiée permet de visualiser et de **restaurer** instantanément les données supprimées par erreur.

### 2. Analytics en Temps Réel 📊
* Tableau de bord analytique connecté directement aux flux Firestore (`onSnapshot`).
* Calcul automatique des indicateurs clés (KPIs) : Répartition par catégorie (A, B, C) et effectifs totaux.
* Mise à jour instantanée sans rechargement de page (WebSockets).

### 3. Architecture Sécurisée
* **Authentification Hybride :** Connexion via Firebase SDK (Client) couplée à un **Cookie HTTP-Only** (Serveur) pour protéger les routes via le Middleware Next.js.
* **Middleware :** Protection des routes `/dashboard` et `/analytics` contre les accès non autorisés.

## 🛠️ Stack Technique

| Domaine | Technologie | Usage |
| :--- | :--- | :--- |
| **Frontend** | Next.js 14 (App Router) | Architecture Server Components & Client Components |
| **Backend** | Firebase Firestore (NoSQL) | Base de données temps réel |
| **Auth** | Firebase Auth + Cookies | Gestion de session sécurisée |
| **Styling** | Tailwind CSS + Radix UI | Interface responsive et accessible |
| **Validation** | Zod | Validation robuste des formulaires |

## Structure du Projet

```bash
src/
├── actions/          # Server Actions (Gestion des cookies)
├── app/              # Routes Next.js (Dashboard, Analytics, Delete...)
├── components/       # Composants UI Réutilisables
│   ├── Dashboard/    # Tableaux, Sidebar, KPI Cards
│   └── ui/           # Primitives Radix UI
├── lib/              # Configuration Firebase & Utilitaires
└── middleware.ts     # Gatekeeper de sécurité