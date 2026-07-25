# Localization Implementation Tasks

- [x] Configure `localization` in `src/payload.config.ts` (`en-IN`, `en-US`, `es-ES`, default `en-IN`, `fallback: true`)
- [x] Add `localized: true` to `Pages` collection fields (`title`, `fullPath`), keeping `slug` unlocalized
- [x] Add `localized: true` to `link` field helper (`label`, `url`)
- [x] Add `localized: true` to `Header`, `Footer`, and `GlobalSettings` translatable fields
- [x] Run `cmd /c pnpm generate:types` to update `payload-types.ts`
- [x] Verify Payload CMS content localization
