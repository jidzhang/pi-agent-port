<p align="center">
  <a href="https://github.com/jidzhang/pi-agent-port">
    <img alt="pi-agent-port" src="https://pi.dev/logo-auto.svg" width="128">
  </a>
</p>
<p align="center">
  <a href="https://www.npmjs.com/package/@dc99-tech/pi-agent-port"><img alt="npm" src="https://img.shields.io/npm/v/@dc99-tech/pi-agent-port?style=flat-square&logo=npm&logoColor=white" /></a>
  <a href="https://github.com/jidzhang/pi-agent-port"><img alt="GitHub" src="https://img.shields.io/badge/source-github-181717?style=flat-square&logo=github&logoColor=white" /></a>
</p>

# pi-agent-port

A Node 20 port of the [pi coding agent](https://github.com/earendil-works/pi), tracking upstream releases and published in lockstep with them, so pi can run on machines that cannot install Node 22 — notably **macOS Catalina (10.15) Intel Macs**.

> This is an unofficial community port, not affiliated with the upstream project. For current systems, use the official pi from [earendil-works/pi](https://github.com/earendil-works/pi) — it is actively developed and better in every way on a supported machine.

## Install

Requires Node >= 20.6 (tested on 20.19.6):

```bash
npm install -g @dc99-tech/pi-agent-port
```

Start Pi in the directory where you want it to work:

```bash
cd /path/to/project
pi
```

For a built-in AI provider, run `/login` inside Pi to connect a subscription or API key. Then give Pi a task.

## Updating

`pi update` self-updates by querying `registry.npmjs.org` for new `@dc99-tech/pi-agent-port` releases — this fork does not phone home to upstream infrastructure. Or update manually:

```bash
npm install -g @dc99-tech/pi-agent-port@latest
```

## What is different from upstream

- **Runs on Node 20.6+** (upstream requires Node 22.19+, whose binaries need macOS 11+). The port carries a small patch set — Node 20 dependency pins, jiti for TS entry points, esbuild `target: node20` — re-applied on every upstream sync.
- **No telemetry.** Upstream's telemetry package is removed entirely; nothing phones home except the model/provider APIs you configure.
- **Self-update checks this fork's npm package**, not upstream's release feed.
- **Google AI Ultra sign-in keeps upstream's OAuth client**, which Google approved for upstream pi only. Forks and other apps built on these packages must register their own client (see OAuth Providers in the `pi-ai` README).

Everything else is upstream pi: an extensible agent harness with [extensions](docs/extensions.md), [skills](docs/skills.md), [prompt templates](docs/prompt-templates.md), [themes](docs/themes.md), [MCP support](docs/mcp.md), a built-in [codemode](docs/codemode.md) tool, and the [TypeScript SDK](docs/sdk.md). Use Pi [interactively](docs/usage.md), automate it in [print or JSON mode](docs/cli.md), or control it over [RPC](docs/rpc.md). See the [documentation](docs/index.md) for full setup and usage instructions.

## Source

<https://github.com/jidzhang/pi-agent-port> — the README there covers the port details, the build process, and known limitations.

## License

MIT, same as upstream. All credit for pi belongs to the [upstream authors](https://github.com/earendil-works/pi); this repository only contains the porting work.
