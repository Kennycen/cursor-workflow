#!/usr/bin/env bash
set -euo pipefail

# install.sh — POSIX-native entrypoint for the ECC installer.
#
# It resolves the real repo/package root when invoked through a symlinked
# path, then delegates to the Node-based installer runtime.

scriptPath="${BASH_SOURCE[0]}"
while [ -L "$scriptPath" ]; do
  targetPath="$(readlink "$scriptPath")"
  if [ -z "$targetPath" ]; then
    break
  fi

  if [ "${targetPath:0:1}" != "/" ]; then
    scriptDir="$(cd -P "$(dirname "$scriptPath")" >/dev/null 2>&1 && pwd)"
    targetPath="$scriptDir/$targetPath"
  fi

  scriptPath="$targetPath"
done

scriptDir="$(cd -P "$(dirname "$scriptPath")" >/dev/null 2>&1 && pwd)"
installerScript="$scriptDir/scripts/install-apply.js"

node "$installerScript" "$@"

