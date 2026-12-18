# Mine gemte videoer

Frontend til SP-3 Frontend Portfolio. Du kan logge ind, gemme YouTube-videoer og søge efter titler i din egen videoliste. Java-backenden henter videoens titel, kanal og thumbnail fra YouTube og gemmer videoen på din bruger i PostgreSQL.

[Åbn appen på videos.jeppehost.dk](https://videos.jeppehost.dk/)

## Kør lokalt

Brug Node.js 22.12 eller nyere i 22-serien, og start Java-backenden, så den lytter på port 7070. Kør derefter følgende fra frontendmappen:

```bash
npm ci
npm run dev
```

Åbn adressen, Vite viser i terminalen. Brug en konto fra den lokale database. Konti og gemte videoer på dropletten ligger i en separat database.

`npm run build` bygger produktionsfilerne i `dist/`. `npm run lint` kører Oxlint.

## Kode og deployment

- React Router håndterer login og videosiden. Backend validerer JWT, før den læser eller gemmer videoer for den indloggede bruger.
- CSS Modules bruges til layout, formularer og videokort.
- Ved push til `main` bygger [GitHub Actions](.github/workflows/publish-frontend.yml) Docker-imaget til Linux amd64 og udgiver det på Docker Hub. Adgangstokenet ligger i GitHub Actions som `DOCKERHUB_TOKEN`.
- [Compose-filen](portfolio-frontend.compose.yml) viser frontendens opsætning på dropletten. Nginx serverer den byggede React-app. Watchtower følger frontend-containeren og henter opdaterede images.
- Caddy håndterer HTTPS og sender sidekald til frontend-containeren. Login og gemte videoer går til Java-backenden via `/api/v1` på samme domæne.
