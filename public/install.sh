#!/bin/sh
# Apertrust's installer, served at https://apertrust.org/install.sh so the command is short:
#
#   curl -fsSL https://apertrust.org/install.sh | bash
#   curl -fsSL https://apertrust.org/install.sh | bash -s -- --nightly
#
# It holds no install steps of its own: it runs tools/install.sh from the app's repository,
# github.com/apertrust/apertrust, passing on its options. Everything is in main(), run on the
# last line, so a download cut off part way runs nothing.
#
# SPDX-License-Identifier: MIT
set -eu

main() {
    # HTTPS only, the redirects GitHub may answer with too.
    curl -q --proto '=https' --proto-redir '=https' -fsSL \
        https://raw.githubusercontent.com/apertrust/apertrust/main/tools/install.sh |
        bash -s -- "$@"
}

main "$@"
