# Sécurité – Nūr (MVP)

## Objectifs

- Réduire au minimum la surface d’attaque.
- Protéger les données utilisateurs (auth, historique spirituel).
- Préparer une montée en puissance sécurisée (scaling, multi-région).

## Mesures applicatives (backend NestJS)

- **Helmet** : `app.use(helmet())` pour les headers HTTP sécurisés.
- **CORS restreint** : `app.enableCors({ origin: process.env.FRONT_URL, credentials: true })`.
- **Rate limiting** : `@nestjs/throttler` + `ThrottlerGuard` global.
- **Auth** : intégration prévue avec Firebase Auth + JWT côté backend.

## Données & secrets

- Secrets en variables d’environnement (`.env`, Secret Manager en prod).
- Accès DB restreint aux seuls services backend.

## Réseau & TLS

- Dev : TLS optionnel.
- Prod : TLS obligatoire (Let's Encrypt ou équivalent), reverse proxy Nginx devant frontend/backend.

## Observabilité & audit

- Logs structurés (Pino prévu).
- Healthchecks applicatifs (`/health`).
- Journalisation des appels IA critiques (Ask a Scholar, réponses IA sensibles).
