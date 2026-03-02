# DJONGON Berlus

A contact management application with a separated frontend (React) and backend (Node.js/Express), a PostgreSQL database, and Nginx as the HTTP server — all orchestrated with Docker Compose.

## Architecture

The application is composed of four Docker containers connected through an internal network. Nginx is the only container exposed to the outside world on port 80. It acts as a reverse proxy : requests to `/api/` are forwarded to the backend container running the Express server, while all other requests serve the static files of the React frontend. These static files are produced by a dedicated frontend container that builds the React app at startup and deposits the output into a shared volume, which Nginx then reads. The database runs in a PostgreSQL container that is only reachable from the backend, with no port exposed outside the Docker network. All data is persisted through a named volume so it survives container restarts.

- **db**: PostgreSQL, accessible only inside the Docker network. Data is persisted via a named volume so it survives container restarts.
- **backend**: Node.js/Express REST API, internal only.
- **frontend**: React app, builds at startup and deposits static files into a shared volume.
- **nginx**: Serves the React static files and proxies `/api/` requests to the backend. The only container with an open port.

## Requirements

- Docker
- Docker Compose

## How to run

```bash
docker compose up --build
```

Wait for the frontend build to complete (about 1–2 minutes the first time), then open `http://localhost`.

## How to use the app

From the web interface at `http://localhost`:
1. Fill in **Name**, **Email** and optionally **Phone**
2. Click **Add contact**
3. The contact appears in the table below
4. Click **Delete** to remove a contact

## Stop the application

```bash
docker compose down
```

To also delete persisted data:

```bash
docker compose down -v
```