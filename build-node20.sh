#!/bin/sh
# Build the node20-port fork of pi, then optionally install it.
#
# Usage:
#   ./build-node20.sh             build only
#   ./build-node20.sh --install   build, npm pack, install to ~/.npm-global, refresh /usr/local/bin/pi
#
# Requires Node >= 20.10 (built and tested on 20.19.6 / macOS Catalina x64; floor verified on 20.10.0).
# No network needed for the build itself; step 2 fetches the published pi-ai
# tarball only when model data is missing (fresh clone).
set -eu
cd "$(dirname "$0")"

TSC="node_modules/.bin/tsc"

echo "==> [1/6] install dependencies (no lifecycle scripts)"
npm install --ignore-scripts --no-audit --no-fund

echo "==> [2/6] restore model data if missing"
if [ ! -f packages/ai/src/providers/data/.manifest.json ]; then
	echo "    extracting from published @dc99-tech/pi-ai tarball (needs network)"
	# Absolute paths: the extract subshell cds into the temp dir, so relative DESTs would
	# resolve against it ("../../$DEST" landed on the read-only filesystem root on Catalina).
	DEST="$(pwd)/packages/ai/src/providers/data"
	TMP_MODELDATA="$(mktemp -d "${TMPDIR:-/tmp}/pi-modeldata.XXXXXX")"
	mkdir -p "$DEST"
	AI_VERSION=$(node -p "require('./packages/ai/package.json').version")
	(cd "$TMP_MODELDATA" && \
		npm pack "@dc99-tech/pi-ai@$AI_VERSION" --silent >/dev/null && \
		rm -rf package && tar xzf dc99-tech-pi-ai-*.tgz && \
		cp -R package/dist/providers/data/. "$DEST/") || {
		rm -rf "$TMP_MODELDATA"
		echo "ERROR: could not fetch model data; check network and retry" >&2
		exit 1
	}
	rm -rf "$TMP_MODELDATA"
fi

echo "==> [3/6] build: schema, tui, codemode, mcp"
for p in schema tui codemode mcp; do
	echo "    --- $p"
	(cd "packages/$p" && "../../$TSC" -p tsconfig.build.json)
done

echo "==> [4/6] build: ai (tsc + model data copy, skips network catalog refresh)"
(cd packages/ai && rm -rf dist && \
	"../../$TSC" -p tsconfig.build.json && \
	node ../../scripts/package-files.mjs clean dist/providers/data && \
	node ../../scripts/package-files.mjs copy src/providers/data dist/providers)

echo "==> [5/6] build: agent"
(cd packages/agent && "../../$TSC" -p tsconfig.build.json)

echo "==> [6/6] build: coding-agent (tsc + assets + esbuild bundle)"
(cd packages/coding-agent && npm run build)

if [ "${1:-}" = "--install" ]; then
	echo "==> pack all 7 packages + install to ~/.npm-global"
	rm -rf /tmp/pi-build
	mkdir -p /tmp/pi-build
	for p in schema tui codemode mcp ai agent coding-agent; do
		(cd "packages/$p" && npm pack --pack-destination /tmp/pi-build --silent >/dev/null)
	done
	npm i -g /tmp/pi-build/dc99-tech-*.tgz \
		--prefix "$HOME/.npm-global" --ignore-scripts --no-audit --no-fund
	if [ -w /usr/local/bin ]; then
		ln -sf "$HOME/.npm-global/bin/pi" /usr/local/bin/pi
	fi
	"$HOME/.npm-global/bin/pi" --version
fi

echo "DONE"
