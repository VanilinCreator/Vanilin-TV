# Vanilin TV

Vanilin TV is a planned video platform combining creator channels, discovery, and a streaming-style catalog.

## Current stage

This repository contains the initial frontend prototype. It is a static interface only; authentication, backend APIs, video storage, and integrations are not connected yet.

## Run locally

Open `index.html` in a browser, or run a local static server:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Planned integrations

- Vanilin Drive: video and cover storage
- Vanilin Chat: AI assistant and future video-generation workflow
- YouTube: optional embedded videos with source labels and user-controlled feed frequency

These integrations are planned and are not active in this prototype.


## Interface update

The frontend now includes a channel page (editable demo profile, video/subscriber/view counters) and settings sections for account, appearance, playback, notifications, privacy, and language. These preferences are stored locally in the browser for this prototype.

The counters and profile are demo/local data. Real channel analytics, authentication, subscriptions, and server-synced settings require the backend integration.
