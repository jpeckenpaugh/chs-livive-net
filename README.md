<p align="center">
  <a href="https://www.livive.net/">
    <img src="docs/assets/livive-banner.png" alt="Livive — interactive portfolio of games, AI/ML, vision, language, and dev tools" width="100%">
  </a>
</p>

# chs-livive-net

Classic 8×8 chess in the browser with instant alpha-beta Minimax, client-side WebGPU LLM personas with live streaming banter, and an autonomous AI vs. AI Arena.

[![CI](https://github.com/jpeckenpaugh/chs-livive-net/actions/workflows/ci.yml/badge.svg)](https://github.com/jpeckenpaugh/chs-livive-net/actions/workflows/ci.yml)
[![Live Demo](https://img.shields.io/badge/demo-chs.livive.net-blue.svg)](https://chs.livive.net/)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](#license)

**▶ [Play in the browser](https://chs.livive.net/)** — challenge Minimax or WebGPU LLM personas, spectate AI vs. AI matches, or play local pass & play.

<p align="center">
  <a href="https://chs.livive.net/">
    <img src="docs/assets/demos/latest/demo.gif" alt="chs-livive-net gameplay demo: 8x8 chessboard, AI vs AI arena, and WebGPU LLM banter" width="100%">
  </a>
</p>
<p align="center"><sub>Gameplay demo · <a href="https://chs.livive.net/">Play live</a> · <a href="https://www.livive.net/p/chs-livive-net/">Livive project page</a></sub></p>

## What it is

- **Player vs. Minimax.** Depth 1/2/3 alpha-beta search for instant play with zero model downloads.
- **Player vs. WebLLM AI.** Client-side WebGPU LLM personas with live streaming tactical banter.
- **AI vs. AI Arena.** Spectate autonomous AI matches and compare playstyles in real time.
- **Full FIDE rules.** Castling, en passant, pawn promotion, 50-move draw, and check/checkmate detection on a responsive 8×8 board, plus local pass & play.
- **Appliance-ready.** Runs standalone at [chs.livive.net](https://chs.livive.net/) and embeds into the `wasm-fb` appliance window manager.

## Quick start

Serve locally:

```sh
python3 -m http.server 4174
```

Or run with Docker:

```sh
docker compose -f docker/compose.yaml up --build
```

Run smoke tests:

```sh
node tests/smoke.test.mjs
```

## Documentation

| Doc | Contents |
| --- | --- |
| [Docs index](docs/README.md) | game modes, appliance integration, local development, project layout |

## Project layout

```
config/     default server and app configuration
docker/     containerized nginx deployment (Dockerfile and compose.yaml)
docs/       documentation and visual assets
tests/      repository and HTML smoke tests
index.html  standalone 2D web client and game shell
CNAME       custom domain configuration (chs.livive.net)
```

## License

MIT License — see [LICENSE](LICENSE) for details.

-----

[![Mapped by AI-Atlas](https://getaiatlas.com/api/badge/jpeckenpaugh/chs-livive-net)](https://getaiatlas.com/projects/jpeckenpaugh/chs-livive-net)
