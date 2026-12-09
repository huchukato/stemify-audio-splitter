# Changelog

All notable changes to Stemify are documented here.

## [1.5.3] — Unreleased

### Added
- **Linux builds restored** — `AppImage` + `deb` (x64) are back in the release assets. The earlier attempt produced >1 GB bundles: `uv run` implicitly re-synced the environment to `uv.lock`, reinstalling CUDA-enabled torch over the CPU-only install (Windows was unaffected — PyPI torch is CPU-only there). The PyInstaller step now runs with `uv run --no-sync`, keeping the CPU torch (~500 MB bundles).

### Changed
- **New app icon** — full-bleed square artwork, regenerated `icns`/`png` for all platforms.
- **macOS runner pinned to `macos-15`** — `macos-latest` now points to macOS 26; keep the known-good SDK for the PyInstaller + electron-builder toolchain (same as ForgeHub).

### Fixed
- **Dependencies** — electron 45.6.2, vite 8.4.2, lucide-react 1.89.0; `cross-spawn` overridden to 8.0.0 (GHSA-w3gc-668g-rf8f, command injection on Windows).

## [1.5.2] — 2026-12-01

### Fixed
- Security bump of vulnerable deps (urllib3, werkzeug, certifi, filelock, hydra-core, msgpack, setuptools, cross-spawn, minimatch, tar 8.0.2).

## [1.5.1] — 2026-11-05

## [1.5.0] — 2026-10-16

### Added
- Desktop app (Electron), stem library, redesigned UI, multi-platform release pipeline.
