#!/bin/sh
# Restore packages/ai/src/providers/data from a released pi-ai tarball.
#
# The generated model data is gitignored (as upstream), so a fresh clone or a
# clean CI checkout needs it fetched once before build:offline or tsc can run.
# Sources, in order:
#   1. the fork tarball at the checkout's version (@dc99-tech/pi-ai@$VERSION)
#   2. the upstream tarball at the sync baseline (@earendil-works/pi-ai@$X),
#      where $X is the topmost released section of packages/ai/CHANGELOG.md —
#      the changelog the sync merges in, so the baseline needs no field of
#      its own to stay current
# The upstream tarball, not a live catalog refresh, is the deterministic
# source: the live catalog retires models the tree's tests still reference.
#
# Usage (from the repository root): scripts/restore-model-data.sh
set -eu

[ -f packages/ai/package.json ] || { echo "run from the repository root" >&2; exit 1; }

if [ -f packages/ai/src/providers/data/.manifest.json ]; then
	echo "model data already present"
	exit 0
fi

VERSION=$(node -p "require('./packages/ai/package.json').version")
UPSTREAM_VERSION=$(node -p "require('fs').readFileSync('packages/ai/CHANGELOG.md','utf8').match(/^## \\[([^\\]]+)\\]/m)?.[1] ?? ''")
[ -n "$UPSTREAM_VERSION" ] || {
	echo "cannot read the sync baseline from packages/ai/CHANGELOG.md" >&2
	exit 1
}

DEST="$(pwd)/packages/ai/src/providers/data"
TMP="$(mktemp -d "${TMPDIR:-/tmp}/pi-modeldata.XXXXXX")"
trap 'rm -rf "$TMP"' EXIT
mkdir -p "$DEST"

restore_from_tarball() {
	# $1: npm spec to pack, $2: tarball name prefix npm writes for that scope
	(cd "$TMP" && \
		rm -rf package *.tgz && \
		npm pack "$1" --silent >/dev/null && \
		tar xzf "$2"*.tgz && \
		cp -R package/dist/providers/data/. "$DEST/")
}

echo "restoring model data from @dc99-tech/pi-ai@$VERSION (needs network)"
if restore_from_tarball "@dc99-tech/pi-ai@$VERSION" "dc99-tech-pi-ai-"; then
	echo "model data restored from the fork tarball"
	exit 0
fi

echo "fork tarball not published; falling back to @earendil-works/pi-ai@$UPSTREAM_VERSION"
if restore_from_tarball "@earendil-works/pi-ai@$UPSTREAM_VERSION" "earendil-works-pi-ai-"; then
	echo "model data restored from the upstream sync baseline"
	exit 0
fi

echo "ERROR: could not restore model data; check the network, or generate it:" >&2
echo "  node --import jiti/register packages/ai/catalog/generate.ts --strict" >&2
exit 1
