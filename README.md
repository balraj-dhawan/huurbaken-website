# Huurbaken

A Dutch and English website for a fictional buyer of tenanted homes and residential buildings in Germany. It includes a sales enquiry form with localised validation and a zero-configuration demo response.

## Run locally

With Node 24 (`nvm use` respects the pinned version):

```sh
npm install
npm run dev
```

Next.js App Router, React, strict TypeScript, Tailwind CSS, React Hook Form, Zod and Motion. No environment variables are required. See [.env.example](.env.example) for optional canonical origin and webhook settings.

| Command                              | Purpose                                               |
| ------------------------------------ | ----------------------------------------------------- |
| `npm run dev`                        | Development server                                    |
| `npm run build` / `npm start`        | Build and serve production                            |
| `npm run lint` / `npm run typecheck` | Check code and routes                                 |
| `npm test`                           | Run Vitest                                            |
| `npm run test:e2e`                   | Run Playwright after building and installing Chromium |
| `npm run format:check`               | Check Prettier formatting                             |
| `npm run icons`                      | Regenerate the PNG and ICO assets                     |

## Screenshots

| Page    | Phone                                      | Tablet                                     | Desktop                                      |
| ------- | ------------------------------------------ | ------------------------------------------ | -------------------------------------------- |
| Home    | [390 px](docs/screenshots/home-390.png)    | [768 px](docs/screenshots/home-768.png)    | [1440 px](docs/screenshots/home-1440.png)    |
| Contact | [390 px](docs/screenshots/contact-390.png) | [768 px](docs/screenshots/contact-768.png) | [1440 px](docs/screenshots/contact-1440.png) |

## Brand

![Huurbaken wordmark](brand/logo.svg)

Newsreader and Manrope. Ink `#192F29`, Paper `#F8F6EF`, Brick `#99472E`, Sage `#E6EBE0`, White `#FFFDFA` and Muted `#53645B`. See the [brand guide](brand/README.md) for the logo variants, complete palette, contrast measurements and favicon files.

My [architecture notes](docs/ARCHITECTURE.md) cover implementation, testing and deployment.
