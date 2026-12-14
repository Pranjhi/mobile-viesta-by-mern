# Mobile Vista backend — local development

The Express/TypeScript API is started by `src/index.ts`. The root `index.js` is an older math exercise, not the API entry point. Use the repository root [README](../README.md) for the frontend and sample-catalog setup.

## Start with an isolated database

From the repository root, start a development MongoDB instance, then enter the backend directory:

```bash
docker run -d --name mobile-vista-mongo -p 127.0.0.1:27019:27017 mongo:7
cd Backend
HUSKY=0 npm ci --legacy-peer-deps
cp .env.example .env
npx ts-node --transpile-only src/index.ts
```

If that named container already exists, use `docker start mobile-vista-mongo` instead of creating it again. Startup seeds sample countries, users and devices, so use a separate development database rather than an existing data set. `--transpile-only` runs the legacy source without claiming that the existing backend passes a TypeScript build.

Run the command from `Backend`: `src/config.ts` calls `dotenv.config()` with the default working-directory lookup. The server reads `Backend/.env`; it does not automatically load the frontend's `.env.local`. Existing shell environment values take precedence over this file.

## Configuration

| Variable | Current behavior |
| --- | --- |
| `MONGO_URL` | MongoDB connection URI. The example uses a local database on port 27019. An empty value cannot establish the required database connection. |
| `PORT` | Express listening port; defaults to `3001` when absent. |
| `JWT_TOKEN`, `SECRET_KEY` | Loaded into the configuration object, but current token signing and verification use hard-coded legacy values instead. Setting these variables does not change those paths. |
| `HOST` | Loaded but not passed to `app.listen()`. It does not restrict the server's bind address. |
| `NAME`, `VALUE` | Loaded as custom-header fields; the current server does not consume them. |

The template deliberately leaves unused fields empty and contains no credentials. Keep your `.env` local; Git ignores it while allowing `.env.example`. The backend remains a local legacy project, not a production-hardened authentication service. No backend deployment is configured by these instructions.

## Connect the frontend

Create an ignored `Frontend/.env.local` containing:

```dotenv
REACT_APP_BASE_URL=http://127.0.0.1:3001
```

Restart the frontend after changing it. The public Vercel sample catalog intentionally leaves this variable unset; do not copy backend environment variables into the frontend.

With the local API running, inspect the sample catalog with:

```bash
curl 'http://127.0.0.1:3001/api/mobiles?page=1&limit=100'
```

Legacy management flows still have the limitations listed in the root README, including hard-coded bulk-upload addresses. This setup documentation does not change those flows or their authentication behavior.

## Troubleshoot local startup

The API connects to MongoDB and seeds sample data before it starts listening. If the terminal reports `DATABASE CONNECTION FAILED`, fix the database connection first; restarting the frontend will not resolve it.

Inspect the development container without removing it or its data:

```bash
docker ps -a --filter name=mobile-vista-mongo
docker logs --tail 50 mobile-vista-mongo
docker port mobile-vista-mongo 27017/tcp
```

For the setup above, the published database address should be `127.0.0.1:27019`. If the container is stopped, run `docker start mobile-vista-mongo`. If it does not exist, use the `docker run` command in the setup section. Confirm that `Backend/.env` uses the same host port in `MONGO_URL` and that you launched the API from `Backend`. Edit an existing `.env` rather than copying the template over your local settings.

If the API reports `EADDRINUSE`, its configured `PORT` is already occupied. Stop the conflicting development process, or choose an unused port in `Backend/.env` and use the same port in `Frontend/.env.local`'s `REACT_APP_BASE_URL`. Restart both development servers after changing their environment files.

Before debugging the frontend, run the catalog `curl` command above against your configured API port. A connection failure means the API is not reachable at that address. If it returns the catalog but the frontend still shows sample data, check `REACT_APP_BASE_URL` and restart the frontend so it reloads the value.
