#!/bin/bash
# Static export build for Cloudflare Pages.
# The enquiry API route uses Node fs, which static export does not support,
# so app/api is hidden for the duration of the build.
set -e

cd "$(dirname "$0")/.."

cleanup() {
  if [ -d .api_hidden ]; then
    mv .api_hidden app/api
  fi
}
trap cleanup EXIT

if [ -d app/api ]; then
  mv app/api .api_hidden
fi

NEXT_PUBLIC_STATIC=1 npx next build
