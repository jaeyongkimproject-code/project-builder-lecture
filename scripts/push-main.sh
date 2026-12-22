#!/usr/bin/env bash
set -euo pipefail
unset GITHUB_TOKEN GH_TOKEN GIT_ASKPASS VSCODE_GIT_ASKPASS_NODE VSCODE_GIT_ASKPASS_MAIN
export GIT_SSH_COMMAND="ssh -o BatchMode=yes"
git push origin main