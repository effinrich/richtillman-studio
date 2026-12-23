---
title: "Pairing"
---

Pairing connects the Figma plugin to the local registry without an API key and without a code to paste.

## The two clicks

1. In the plugin panel press **Pair with local registry**.
2. In the **ForgeKit** panel at `http://localhost:6006`, approve the request. The panel shows the plugin name, the Figma file and the same 6-digit code as a visual check, with an **Approve** button.

The plugin panel has no token field and no endpoint field; its controls are **Fetch & Build Component Matrix**, **Run Canvas Drift Audit** and **Pair with local registry**. Nothing is typed, pasted or copied.

The plugin is remembered after the first approval, so every later **Pair** connects at once.

## What happens behind the button

- On its first pairing the plugin generates a secret and keeps it in `figma.clientStorage` next to its session token. It sends the secret with the pairing request.
- The registry keeps approved secrets hashed in `.forgekit/trusted-plugins.json` (git-ignored). The store holds the hash, not the secret. A secret the registry already knows pairs at once.
- An unknown secret waits up to 2 minutes for approval in the Storybook panel. At most 5 requests stay pending; the oldest unapproved one gives way, so a flood of requests cannot lock pairing out.
- The same 6-digit code appears in the plugin panel and in the Storybook panel as a visual check. The registry never logs or prints the code.
- The session token is handed out once, within 2 minutes. The plugin polls with the unguessable pairing id and keeps the token in `figma.clientStorage`. A session the registry no longer knows is cleared with a prompt to pair again.
- Sessions live in memory, so a registry restart requires pairing again. For a remembered plugin that needs no approval.

## Who holds which token

- The Figma plugin never holds the bridge token (`BRIDGE_API_TOKEN`). A paired plugin's session token authenticates like the bridge token on the manifest, pull, drift-report, mutation and assets routes, but it cannot approve pairings or confirm edits.
- The Storybook addon runs the approval and confirmation calls on its Node side with the bridge token from `.forgekit/bridge.json` (or `BRIDGE_API_TOKEN`), so the browser panel never sees the token.
- The routes that list or approve pairing requests (`GET /api/pair`, `POST /api/pair/:id/approve`) and the routes that read applied results or confirm or discard pending edits (`GET /api/sync/applied`, `GET /api/sync/pending`, `POST /api/sync/pending/:id/confirm`, `POST /api/sync/pending/:id/discard`) accept only the bridge token.
- `forgekit start` writes the shared token to `.forgekit/bridge.json` and prints no pairing code. It approves nothing; the Storybook panel does both.

## The registry's own guards

The registry holds a GitHub token with write access, and any page open in your browser can reach a loopback port. So the registry authenticates instead of assuming trust:

- **Loopback only.** It binds `127.0.0.1` unless `BRIDGE_HOST` says otherwise, so nothing on the network can reach it.
- **A bearer token on every route except the pairing handshake and liveness.** Tokens are compared in constant time. A missing or wrong token is `401`; with no bridge token configured, routes that need it answer `503` (the bridge-only routes answer `401`) rather than serving openly.
- **An origin allowlist, enforced server side.** CORS only decides what a browser may read, so the registry rejects a request whose `Origin` is not allowed with `403` and names the origin in the error. Requests with no `Origin` (curl, the MCP server, the test harness) pass. The sandboxed Figma plugin reports a `null` origin, which is allowed by default. `*` is ignored, not treated as a wildcard.
- **No dispatch without a token.** `POST /api/sync/canvas-mutation`, the route that can fire `repository_dispatch` with the server's GitHub token, is behind the same bearer check.

The handshake itself is `POST /api/pair` (the plugin sends `{ secret, pluginName?, fileName? }`; a known secret answers `200 { status: "paired", token }`, an unknown one `201 { status: "pending", pairingId, code, expiresInMs }`) and `GET /api/pair/:id` (the plugin polls: `202 { status: "pending", code }`, then `200 { token }` once, then `404`).

## Next

[Capture accuracy](/capture-accuracy/): what capture measures, how it is checked, and the known limits.
