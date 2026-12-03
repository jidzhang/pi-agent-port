# pi-agent-port

A Node 20 port of the [pi coding agent](https://github.com/earendil-works/pi) (v1.7.0), so it can run on machines that cannot install Node 22 — notably **macOS Catalina (10.15) Intel Macs**.

> This is an unofficial community port, not affiliated with the upstream project.
> For current systems, use the official pi from [earendil-works/pi](https://github.com/earendil-works/pi) — it is actively developed and better in every way on a supported machine.

## Why this exists

Upstream pi v1.7.0 requires Node >= 22.19, and official Node 22 binaries require macOS >= 11.0. Machines stuck on macOS 10.15 (Catalina) — the last macOS for many 2013/2014 Intel Macs — cannot run any official Node 22 build. This repository backports pi to Node 20.6+ so those machines can run it.

Tested on: `Node 20.19.6`, `macOS 10.15.8 Catalina`, `MacBook Air (Early 2014, Intel x64, 4 GB RAM)`.

## What changed vs upstream v1.7.0

| Area | Change |
| --- | --- |
| `engines` | `>=22.19.0` → `>=20.6.0` across the CLI dependency closure (`chord`/`durable`/`env` keep `>=22`: they genuinely need `node:sqlite`) |
| Dependencies | `chalk` 6 → 5.6.2, `undici` 8 → 7.30.2, `@types/node` 22 → 20, `esbuild` pinned to **0.20.2** (0.21+ darwin-x64 binaries are built for macOS 12+) |
| `fs.globSync` | Replaced with the `glob` package in `package-files.mjs` and the coding-agent package manager (Node 20 has no `fs.globSync`) |
| Bundle | esbuild `target: node20`; CLI launcher lazy-loads `enableCompileCache()` (Node 22.1+); validator allows undici's lazy `node:sqlite` require |
| zlib zstd | Type-level guards only — runtime already falls back to uncompressed request bodies when zstd is absent (OpenAI Codex models) |
| Workspaces | Trimmed to the CLI dependency closure; `chord`/`durable`/`env`/`evals`/`apps` stay in the tree but are not installed or built |
| **Telemetry** | **Fully removed.** The `pi-telemetry` package is deleted; `pi-ai` uses a local no-op implementation. Zero telemetry code ships in the bundle |
| Model data | Committed from the published `pi-ai@1.7.0` tarball so fresh clones build offline |

Full diff: `git diff v1.7.0..HEAD`

## Build

Requires Node >= 20.6 (developed and tested on 20.19.6).

```sh
./build-node20.sh             # build only
./build-node20.sh --install   # build, pack, install to ~/.npm-global, refresh /usr/local/bin/pi
```

The script is fully offline once model data is present (it restores `packages/ai/src/providers/data/` from the published tarball on fresh clones).

## Install from a build

```sh
cd packages/coding-agent
npm pack
npm install -g ./earendil-works-pi-coding-agent-1.7.0.tgz --prefix ~/.npm-global
ln -sf ~/.npm-global/bin/pi /usr/local/bin/pi   # if writable, otherwise add ~/.npm-global/bin to PATH
```

## Known limitations

- **Node 20 is EOL** (April 2026) and so is macOS Catalina. This port serves a frozen platform: fine for personal use, no security churn, but do not expose it to untrusted input.
- OpenAI Codex request bodies are sent uncompressed (zstd is Node 22.15+; the fallback is built into upstream code).
- `openai@7` and `@google/genai@3` declare `engines >= 22`. The chat-completions path (used by Zhipu/Z.AI and other OpenAI-compatible providers) works in practice on Node 20; official OpenAI/Google providers may not — downgrade those SDKs if you need them.
- `@anthropic-ai/sdk` supports Node 18+ — Anthropic works normally.

## License

MIT, same as upstream. All credit for pi belongs to the [upstream authors](https://github.com/earendil-works/pi); this repository only contains the porting work described above.
