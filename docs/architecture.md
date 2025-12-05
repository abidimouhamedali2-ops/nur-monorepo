# Architecture Nūr – v1 (MVP)

## Vue d'ensemble

- **Frontend** : Next.js (TypeScript), Tailwind CSS, PWA, i18n (ar/fr/en)
- **Backend** : NestJS (Node.js), API REST modulaire
- **Bases de données** :
  - PostgreSQL : données utilisateurs, objectifs, historique, workflow savants
  - MongoDB : textes (Qur'an, traductions, hadiths, adhkars, duas)
- **Recherche** : Elasticsearch (arabe + fr + en)
- **Cache** : Redis (sessions, résultats, rate limiting)
- **Stockage objet** : MinIO (S3-compatible, dev) / S3 en prod
- **IA / RAG** : service NestJS appelant OpenAI API, avec contexte basé sur ES/Mongo

## Modules backend (NestJS)

- `AuthModule` : intégration Firebase Auth, guards JWT
- `UserModule` : profils, préférences
- `QuranModule` : exposition des sourates/versets depuis MongoDB
- `HadithModule` : collections et textes depuis MongoDB
- `SearchModule` : wrapper Elasticsearch (Qur'an + traductions + hadiths)
- `PrayerQiblaModule` : intégration Aladhan (prière + Qibla)
- `TasbihGoalsModule` : tasbih, objectifs spirituels
- `SpiritualHistoryModule` : historique lecture/habitudes
- `ScholarModule` : Ask a Scholar, gestion des réponses & signalements
- `AIModule` : RAG + appel OpenAI, charte IA (pas de fatwa, sources, score)

## Frontend (Next.js)

- App Router, segments par langue (`/(ar|fr|en)/...`)
- Pages MVP :
  - `/` : accueil
  - `/quran` : liste des sourates
  - `/quran/[surah]` : détails d'une sourate
  - `/ai` : interface de chat IA
  - `/profile` : profil utilisateur

## API externes

- Qur'an texte : Quran.com API / Tanzil
- Audio Qur'an : AlQuranCloud
- Hadiths : Sunnah.com API
- Prière & Qibla : Aladhan API
- IA : OpenAI API

## Sécurité & observabilité

- Auth via Firebase (ID tokens vérifiés côté backend)
- TLS (HTTPS) en environnement non local
- Rate limiting Redis
- Logging structuré, intégration future Sentry/Prometheus
