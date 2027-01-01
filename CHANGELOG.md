# Changelog

All notable changes to Stemify are documented here.

## [1.5.6] — 2027-01-02

### Fixed
- **Security audit clean** — build-chain transitives pinned to patched versions via overrides: tar 8.2.4, minimatch 11.0.33, semver 7.8.6 (electron-builder 26.18.1, electron-updater 6.8.12)

## [1.5.5] — 2026-12-22

### Changed
- **Dependency updates** — Electron 45.8.2, Vite 8.4.5, postcss 8.5.35, lucide-react 1.95

## [1.5.4] — 2026-12-10

### Added
- **In-app auto-update** — the update banner now downloads and installs the new version directly: electron-updater on Windows and Linux (AppImage), signed zip + self-replace on macOS. Shows download progress and a "Restart to update" action; falls back to the release page when auto-update isn't available.

### Changed
- **App icon assets** — added `icon.ico`, removed the legacy `icon.iconset` folder; refreshed `icns`/`png`.

## [1.5.3] — 2026-12-09

### Added
- **Linux builds restored** — `AppImage` + `deb` (x64) are back in the release assets. The earlier attempt produced >1 GB bundles: `uv run` implicitly re-synced the environment to `uv.lock`, reinstalling CUDA-enabled torch over the CPU-only install (Windows was unaffected — PyPI torch is CPU-only there). The PyInstaller step now runs with `uv run --no-sync`, keeping the CPU torch (~500 MB bundles).

### Changed
- **New app icon** — full-bleed square artwork, regenerated `icns`/`png` for all platforms.

### Fixed
- **Dependencies** — electron 45.6.2, vite 8.4.2, lucide-react 1.89.0; `cross-spawn` overridden to 8.0.0 (GHSA-w3gc-668g-rf8f, command injection on Windows).

## [1.5.2] — 2026-12-01

### Fixed
- Security bump of vulnerable deps (urllib3, werkzeug, certifi, filelock, hydra-core, msgpack, setuptools, cross-spawn, minimatch, tar 8.0.2).

## [1.5.1] — 2026-11-05

## [1.5.0] — 2026-10-16

### Added
- Desktop app (Electron), stem library, redesigned UI, multi-platform release pipeline.
