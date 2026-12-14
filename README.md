# Mobile Vista

A MERN device catalog with a redesigned public browsing experience. Search, shortlist, compare and export the original sample collection in a responsive interface, with the existing management application retained.

[Open the sample catalog](https://mobile-vista-pranjhi.vercel.app)

![Mobile Vista desktop](docs/screenshots/catalog-desktop.jpg)

## The new catalog

- Combined model/brand/color search, brand and operating-system filters, numeric price sorting and grid/list views.
- Saved-device shortlist persisted in the browser.
- Device details and comparison of up to three devices, using the original sample specifications.
- CSV export of the current filtered collection, with spreadsheet-formula protection.
- Visible loading, API-error and empty states; explicit offline sample recovery.
- Native modal focus behavior, keyboard labels, mobile filter disclosure and reduced-motion support.

All 20 records come from the existing backend seed. **Prices, specifications and photos are sample data, not current retail offers or authoritative manufacturer specifications.** Seventeen original image URLs were available and cached unchanged; three unavailable images have an explicit placeholder. Image provenance is recorded in [docs/asset-provenance.json](docs/asset-provenance.json).

## Run the frontend

Node 22 and npm:

```bash
cd Frontend
npm ci --legacy-peer-deps
PORT=3002 BROWSER=none npm start
```

With no `REACT_APP_BASE_URL`, the frontend opens the bundled sample catalog. Browser saves are local to that origin. The Vercel deployment intentionally runs in this sample mode.

For the real local API, create an ignored `Frontend/.env.local`:

```dotenv
REACT_APP_BASE_URL=http://127.0.0.1:3001
```

Restart the frontend after changing environment variables. A configured API that fails produces an error with Retry and an explicit “Browse sample catalog” action; it is never silently replaced by sample data.

## Run the original backend locally

Use an isolated MongoDB database. For example:

```bash
docker run -d --name mobile-vista-mongo -p 127.0.0.1:27019:27017 mongo:7
cd Backend
HUSKY=0 npm ci --legacy-peer-deps
```

Copy the tracked local template to an ignored environment file, then start the server from `Backend` so `dotenv` finds it:

```bash
cp .env.example .env
npx ts-node --transpile-only src/index.ts
```

The template uses `MONGO_URL=mongodb://127.0.0.1:27019/mobile_vista_local` and `PORT=3001`. See [the backend setup notes](Backend/README.md) for what each configuration field actually controls. The legacy `SECRET_KEY` and `JWT_TOKEN` fields are loaded but do not currently control token signing or verification; setting them does not repair authentication.

The original server seeds the sample collection and exposes `GET /api/mobiles?page=1&limit=100`. Startup was verified against the isolated local MongoDB, returning all 20 records. This is a runtime smoke test, not a backend type-check or full authentication audit.

The original authentication, editing and bulk-upload screens remain at `/?classic=1` and their original non-root routes. “Manage catalog” appears when an API is configured. These legacy flows retain pre-existing limitations, including inconsistent auth secrets and a hard-coded bulk-upload endpoint. They were preserved, not certified as production-ready. The backend was not deployed; its existing dependency advisories and auth behavior require separate work before public hosting.

## Verify and deploy

From `Frontend`:

```bash
CI=true npm test -- --watchAll=false --runInBand src/vista
npx eslint src/App.jsx src/vista --ext .js,.jsx
npm run build
```

The eight new tests cover composed filters, numeric sorting, safe CSV, API validation/failure, saved devices, the three-device comparison bound and explicit offline recovery. Existing legacy tests depend on the original backend workflow and are outside this scoped test run. Existing management-code lint warnings remain visible in production builds.

Deploy the `Frontend` directory on Vercel using its `vercel.json`. Leave `REACT_APP_BASE_URL` unset for the public sample catalog. `.env*`, `.vercel`, database state and build output are excluded from Git. No backend secrets should be placed in frontend variables.

## Design and evidence

React 18, Lucide, plain CSS, original Ant Design management screens; Express/TypeScript and MongoDB backend. The new catalog source is `Frontend/src/vista`, and the original root is retained as `Frontend/src/LegacyApp.jsx`.

Real browser captures: desktop 1440×1000; mobile catalog task viewport 390×844.

![Mobile catalog](docs/screenshots/catalog-mobile.jpg)
