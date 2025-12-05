# Roadmap Nūr – Sprint 0 → MVP90

## Sprint 0 – Skeleton & infra

- Monorepo `nur-frontend` / `nur-backend`
- Docker Compose : Postgres, MongoDB, Elasticsearch, Redis, MinIO
- Endpoints backend MVP :
  - `GET /health`
  - `GET /quran/surahs`
  - `GET /quran/surah/:id`
  - `POST /ai/ask` (mock RAG + structure de réponse)
  - `GET /prayer-times`
- Frontend MVP :
  - `/` (accueil minimal)
  - `/quran` (liste des sourates depuis backend)
  - `/quran/[surah]` (versets depuis backend)
  - `/ai` (chat UI minimal)
  - `/profile` (squelette)

## Sprint 1 – Données réelles & RAG

- Scripts de seed Qur'an (Tanzil) → MongoDB
- Scripts de seed hadiths (Sunnah.com, subset) → MongoDB
- Indexation Elasticsearch (Qur'an + traductions + hadiths)
- Implémentation RAG de base dans `AIModule` (recherche ES + OpenAI)
- Charte IA appliquée (sources, score de confiance, pas de fatwa)

## Sprint 2 – UX spirituelle

- Lecteur audio synchronisé (AlQuranCloud)
- Tasbih + objectifs (backend + UI)
- Historique spirituel (lecture, invocations)
- Pages "mode étude" (verset + tafsir + hadiths liés)

## Sprint 3 – Ask a Scholar & modération

- Workflow Ask a Scholar (question → réponse savant → validation)
- Interface backoffice minimal pour savants/modérateurs
- Signalements utilisateurs (bouton "Vérifier avec un savant")

## Sprint 4 – Qualité, sécurité, perf

- Tests unitaires & d'intégration
- Observabilité (Sentry, métriques)
- Optimisation PWA & offline
- Durcissement sécurité (politiques CORS, rate limiting affiné)
