# Financial Goal Tracker

Full-stack app: React (Vercel) + Spring Boot (Render) + **TiDB Cloud Serverless (MySQL-compatible)**.

## Live URLs

| App | URL |
|-----|-----|
| Frontend (use this in resumes) | https://financial-goal-tracker-frontend-gamma.vercel.app |
| Backend | https://goal-tracker-latest.onrender.com |

Do **not** share ephemeral Vercel deployment URLs like
`https://financial-goal-tracker-frontend-<hash>.vercel.app` — they expire or require
Vercel login and show `404: NOT_FOUND`.

## Stack

| Layer | Technology |
|-------|------------|
| Frontend | React + Vite (`frontend/`) |
| Backend | Spring Boot 3 + MySQL Connector/J (`backend/`) |
| Database | TiDB Cloud Serverless (MySQL protocol) |
| Auth | JWT + Spring Security |

## TiDB Cloud setup (required for production)

### 1. Create a TiDB Cloud Serverless cluster

1. Sign in at [TiDB Cloud](https://tidbcloud.pingcap.com/).
2. Create a **Serverless** cluster.
3. Create a database (e.g. `YOUR_DATABASE`).
4. Open **Connect** and copy the MySQL connection details.

### 2. Values to copy from TiDB Cloud

| TiDB Cloud field | Environment variable |
|------------------|----------------------|
| Host (gateway) | Used inside `SPRING_DATASOURCE_URL` as `YOUR_TIDB_HOST` |
| Port (usually `4000`) | Used inside `SPRING_DATASOURCE_URL` |
| Database name | Used inside `SPRING_DATASOURCE_URL` as `YOUR_DATABASE` |
| Username | `SPRING_DATASOURCE_USERNAME` |
| Password | `SPRING_DATASOURCE_PASSWORD` |

Build the JDBC URL like this (placeholders only):

```text
jdbc:mysql://YOUR_TIDB_HOST:4000/YOUR_DATABASE?sslMode=VERIFY_IDENTITY
```

### 3. Paste into Render environment variables

In the Render dashboard for the backend service → **Environment**:

| Variable | Example placeholder value |
|----------|---------------------------|
| `SPRING_DATASOURCE_URL` | `jdbc:mysql://YOUR_TIDB_HOST:4000/YOUR_DATABASE?sslMode=VERIFY_IDENTITY` |
| `SPRING_DATASOURCE_USERNAME` | `YOUR_TIDB_USERNAME` |
| `SPRING_DATASOURCE_PASSWORD` | `YOUR_TIDB_PASSWORD` |
| `JWT_SECRET` | long random secret string |
| `CORS_ALLOWED_ORIGINS` | `https://financial-goal-tracker-frontend-gamma.vercel.app,http://localhost:5173` |
| `PORT` | `8080` (Render usually sets this automatically) |

Do **not** commit real credentials. Use `.env.example` as a template only.

### 4. Deploy backend on Render

1. Connect this GitHub repo to Render.
2. Use Docker:
   - **Dockerfile path:** `./backend/Dockerfile`
   - **Docker context:** `./backend`
3. Set the environment variables above.
4. Health check path: `/api/health`
5. Deploy. Confirm:

```bash
curl https://YOUR_RENDER_URL/api/health
```

Expected: `{"status":"UP","service":"financialGoal"}`

### 5. Frontend (Vercel)

| Vercel setting | Value |
|----------------|--------|
| Root Directory | `frontend` |
| Framework Preset | Vite |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Install Command | `npm install` |

Environment variable:

```text
VITE_API_URL=https://goal-tracker-latest.onrender.com
```

SPA deep links (`/login`, `/dashboard`, …) rely on `vercel.json` rewrites.
After changing `vercel.json`, redeploy on Vercel so production picks up the config.

## Local development

Option A — Docker Compose (local MySQL 8, not TiDB):

```bash
docker compose up --build
```

Option B — Point the backend at TiDB Cloud by exporting the same env vars as Render, then:

```bash
cd backend
./mvnw spring-boot:run
```

Frontend:

```bash
cd frontend
npm install
npm run dev
```

## Notes

- The database engine remains **MySQL** (via TiDB’s MySQL-compatible protocol).
- There is **no** PostgreSQL dependency or dialect.
- Hibernate uses `org.hibernate.dialect.MySQLDialect` with `ddl-auto=update`.
- Railway MySQL is no longer used.
