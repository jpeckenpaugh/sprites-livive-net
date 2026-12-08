# Sprites · Livive Documentation

## Local Development

```sh
./run.sh
```

Open <http://127.0.0.1:8000>. The site is static; Python is used only to serve the local files. Three.js is loaded from jsDelivr, so a network connection is required.

## Docker

```sh
docker compose -f docker/compose.yaml up --build
```

## Architecture & Assets

- `index.html` — Turntable preview and sprite sheet / cropped sprite exporter.
- `models/models.json` — Model catalog entries.
- `models/assets/` — GLB/glTF model assets.
- `config/default.json` — Default server and model catalog configuration.
- `tests/smoke.test.mjs` — Static site smoke tests (`node --test tests/smoke.test.mjs`).
- `test-runner/` — Playwright browser smoke test runner.
