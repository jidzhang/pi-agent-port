# pi-agent-port

A Node 20 port of the [pi coding agent](https://github.com/earendil-works/pi), tracking upstream releases, so pi can run on machines that cannot install Node 22 — notably **macOS Catalina (10.15) Intel Macs**. Published to npm as [`@dc99-tech/pi-agent-port`](https://www.npmjs.com/package/@dc99-tech/pi-agent-port); source at [jidzhang/pi-agent-port](https://github.com/jidzhang/pi-agent-port).

> This is an unofficial community port, not affiliated with the upstream project.
> For current systems, use the official pi from [earendil-works/pi](https://github.com/earendil-works/pi) — it is actively developed and better in every way on a supported machine.

## Why this exists

Upstream pi (since v1.7.0) requires Node >= 22.19, and official Node 22 binaries require macOS >= 11.0. Machines stuck on macOS 10.15 (Catalina) — the last macOS for many 2013/2014 Intel Macs — cannot run any official Node 22 build. This repository backports pi to Node 20.10+ so those machines can run it.

Each upstream release is merged and re-ported; the fork version matches the upstream release it tracks (published npm versions are in lockstep with upstream). Tested on `Node 20.19.6`, `macOS 10.15.8 Catalina`, `MacBook Air (Early 2014, Intel x64, 4 GB RAM)`.

## Install

```sh
npm install -g @dc99-tech/pi-agent-port
```

> npm registries in China mirror npmjs with a delay; if the package is not visible yet, install with `--registry=https://registry.npmjs.org`.

Requires Node >= 20.10 (tested on 20.10.0 and 20.19.6). After install, the CLI is `pi`:

```sh
pi          # start the TUI
pi update   # self-update; checks registry.npmjs.org for new @dc99-tech/pi-agent-port releases
```

## What changes vs upstream

The port carries a small, re-applied-on-every-sync patch set:

| Area | Change |
| --- | --- |
| `engines` | `>=22.19.0` → `>=20.10.0` across the CLI dependency closure |
| Dependencies | `chalk` 6 → 5.6.2, `undici` 8 → 7.30.4, `@types/node` 22 → 20, `esbuild` pinned to **0.20.2** (0.21+ darwin-x64 binaries are built for macOS 12+), `glob` added |
| `fs.globSync` | Replaced with the `glob` package where upstream uses the Node 22+ API |
| TS entry points | Scripts and workers that upstream runs with Node 22+ type stripping (`node foo.ts`) run through **jiti** instead |
| Bundle | esbuild `target: node20`; the CLI launcher lazy-loads `enableCompileCache()` (Node 22.1+) |
| zlib zstd | Type-level guards only — runtime already falls back to uncompressed request bodies when zstd is absent (OpenAI Codex models) |
| Workspaces | Trimmed to the CLI dependency closure; `chord`/`durable`/`env`/`evals`/`apps` stay in the tree but are private, unported (they need `node:sqlite`, Node >= 22) and are neither built nor published |
| **Telemetry** | **Fully removed.** No `pi-telemetry` dependency, zero telemetry code ships in the bundle |
| Update check | `pi update` and the startup notice query `registry.npmjs.org` for `@dc99-tech/pi-agent-port` — no upstream phone-home |

The CLI feature set matches upstream; nothing else is dropped. See `git diff <upstream-tag>..HEAD` for the exact delta of the current release.

## Build from source

Requires Node >= 20.10 (developed and tested on 20.19.6, floor verified on 20.10.0).

```sh
./build-node20.sh             # build only
./build-node20.sh --install   # build, pack all 7 packages, install to ~/.npm-global, refresh /usr/local/bin/pi
```

The script is fully offline once model data is present (on fresh clones it restores `packages/ai/src/providers/data/` from the published tarball).

## Known limitations

- **Node 20 is EOL** (April 2026) and so is macOS Catalina. This port serves a frozen platform: fine for personal use, no security churn, but do not expose it to untrusted input.
- OpenAI Codex request bodies are sent uncompressed (zstd is Node 22.15+; the fallback is built into upstream code).
- `openai@7` and `@google/genai@3` declare `engines >= 22`. The chat-completions path (used by Zhipu/Z.AI and other OpenAI-compatible providers) works in practice on Node 20; official OpenAI/Google providers may not — downgrade those SDKs if you need them.
- `@anthropic-ai/sdk` supports Node 18+ — Anthropic works normally.
- Bundled model catalog data is only refreshed when a release is built with network access; it may lag models.dev by one release cycle.
- Google AI Ultra sign-in uses upstream pi's Google OAuth client (`PI_GOOGLE_AI_ULTRA_CLIENT`), which Google approved for upstream pi only. The port keeps it so the feature still works; forks and other apps built on these packages must register their own client. See [OAuth Providers](packages/ai/README.md#oauth-providers).

## License

MIT, same as upstream. All credit for pi belongs to the [upstream authors](https://github.com/earendil-works/pi); this repository only contains the porting work described above.
