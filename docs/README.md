# Classic Chess & WebGPU AI Arena — Documentation

## Game Modes

- **Player vs. Minimax:** Depth 1/2/3 alpha-beta search, instant play, zero download.
- **Player vs. WebLLM AI:** Client-side WebGPU LLM personas with live streaming tactical banter.
- **AI vs. AI Arena:** Spectate autonomous AI matches.
- **Local Pass & Play:** Two-player local board.

All modes enforce full FIDE rules (castling, en passant, pawn promotion, 50-move draw, check & checkmate detection) on a responsive 8×8 chessboard.

## Appliance Integration

Operates standalone at [https://chs.livive.net/](https://chs.livive.net/) and embeds into the `wasm-fb` appliance window manager and broker orchestration network.

## Local Development

### Static Server

```bash
python3 -m http.server 4174
# or
npx serve .
```

### Docker

```bash
docker compose -f docker/compose.yaml up --build
```

## Project Layout

- `index.html`: Standalone 2D Web client & game shell
- `config/default.toml`: Default server and app configuration
- `docker/Dockerfile` & `docker/compose.yaml`: Containerized nginx deployment
- `tests/smoke.test.mjs`: Repository and HTML smoke tests
- `.context.xml`: Appliance Files virtual mount metadata
