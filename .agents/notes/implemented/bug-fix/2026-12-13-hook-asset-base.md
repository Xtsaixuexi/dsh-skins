# Agent Note: Resolve hook assets against the document

Status: implemented

## Problem

A CSS custom property set by a hook can contain a relative `url()` that the browser resolves against the consuming stylesheet. In `patches` this repeats the skin route and breaks artwork such as the maid-atelier composer frame (#118).

## Decision

The controller resolves the skin directory once against `document.baseURI` for both `hooks.mjs` and `ctx.assetBase`. Hooks append `/assets/...` to that absolute URL.

## Alternatives considered

Root-relative API paths lose the deployment prefix. Patching individual skins would leave other hooks exposed and require new review hashes.

## Consequences

The hook URL and CSS artwork share the same mount at the site root and under a subpath. `tests/skin-runtime.spec.ts` checks both mounts. Catalog and stylesheet requests remain document-relative.
