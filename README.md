<p align="center">
  <a href="https://www.livive.net/">
    <img src="docs/assets/livive-banner.png" alt="Livive — interactive portfolio of games, AI/ML, vision, language, and dev tools" width="100%">
  </a>
</p>

# sprites-livive-net

A browser-based 3D-to-sprite workshop: preview turntable views and animation
frames from GLB/glTF models, then export sprite sheets or auto-cropped single
sprites.

[![CI](https://github.com/jpeckenpaugh/sprites-livive-net/actions/workflows/ci.yml/badge.svg)](https://github.com/jpeckenpaugh/sprites-livive-net/actions/workflows/ci.yml)
[![Live demo](https://img.shields.io/badge/demo-live-brightgreen.svg)](https://sprites.livive.net/)

**▶ [Open the Sprite Workshop](https://sprites.livive.net/)** — pick a model,
render stills or animation frames, and export a game-ready sheet.

<p align="center">
  <a href="https://sprites.livive.net/">
    <img src="demos/latest/gallery/01-workbench-overview.png" alt="Sprites workshop showing a 3D character with turntable preview frames and export controls" width="100%">
  </a>
</p>
<p align="center"><sub>Turntable workbench · <a href="https://sprites.livive.net/">Open live app</a> · <a href="https://www.livive.net/p/sprites-livive-net/">Livive project page</a></sub></p>

## What it is

- **Zero-install sprite pipeline.** Load GLB/glTF files, orbit a turntable
  camera, and export sprites without leaving the browser.
- **Stills or animation.** Capture 4–16 evenly spaced still views, or sample
  1–64 frames from an animation clip at 2–24 FPS.
- **Playback preview.** Scrub directional frames, blend in-betweens, adjust
  camera pitch from 0–80°, and inspect every view before export.
- **Sheet or single sprite.** Export row-major WebP (adaptive 256-color, XMP
  metadata) or PNG sheets with optional JSON metadata, or auto-crop one angle
  with configurable padding.
- **26 optimized models included.** Animated characters, creatures, props, and
  environment pieces, plus optional derived diagonal directions for animation
  exports.

## Quick start

```sh
# Serve locally at http://127.0.0.1:8000
./run.sh

# Static-site smoke tests
node --test tests/smoke.test.mjs

# Containerized serve
docker compose -f docker/compose.yaml up --build

# Playwright browser capture (writes video and stills to test-artifacts/)
./test-runner/run.sh
```

The site is static; Python only serves the local files. Three.js loads from
jsDelivr, so the browser needs a network connection.

## Documentation

| Doc | Contents |
| --- | --- |
| [Documentation index](docs/README.md) | local development, Docker, architecture, model catalog, and test runners |

## Project layout

```
index.html      turntable preview, controls, and exporters
run.sh          local static server on port 8000
config/         server and model-catalog configuration
models/         model catalog and optimized GLB assets
demos/          30-second demo video and six gallery stills
tests/          Node static-site smoke tests
test-runner/    Playwright browser capture harness
docker/         Dockerfile and Compose service
docs/           documentation and Livive banner
.github/        CI workflow
```

## License

No license file is currently included in this repository. If you plan to reuse
the code or bundled model assets, check with the repository owner first.

-----

[![Mapped by AI-Atlas](https://getaiatlas.com/api/badge/jpeckenpaugh/sprites-livive-net)](https://getaiatlas.com/projects/jpeckenpaugh/sprites-livive-net)
