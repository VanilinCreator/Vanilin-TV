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
- YouTube: a small curated set of Ukrainian Minecraft videos is now embedded with the official YouTube player. The first-run choice controls whether they appear and how many are shown.

Vanilin Drive and Vanilin Chat integrations are still planned and are not active in this prototype. The YouTube feed is currently curated manually; automatic YouTube search/recommendations would require a YouTube Data API integration.


## Interface update

The frontend now includes a channel page (editable demo profile, video/subscriber/view counters) and settings sections for account, appearance, playback, notifications, privacy, and language. These preferences are stored locally in the browser for this prototype.

The counters and profile are demo/local data. Real channel analytics, authentication, subscriptions, and server-synced settings require the backend integration.


## Accounts and Vanilin MSG prototype

The UI now includes a first-run welcome screen, guest viewing mode, a staged registration flow, optional Vanilin ID, channel/profile avatar steps, a channel creation choice, and a Vanilin MSG prototype with friend lists, request UI, text chat, and attachment selection. These are frontend-only demonstrations using browser local storage. Google OAuth, identity verification, real friend requests, cross-device messaging, media upload/delivery, and persistent user records are not connected. A backend and secure authentication service are required before production use.


## YouTube playback

The home and Explore pages currently show a curated set of public YouTube videos. Thumbnails are loaded from YouTube and playback uses the YouTube privacy-enhanced embed host. Vanilin TV does not download or re-host these videos. Availability and embedding are controlled by each video owner and YouTube.


## YouTube Shorts

The frontend now has a separate Shorts page with links to curated Ukrainian Minecraft creators' Shorts feeds. Individual Shorts are opened on YouTube for now. A true in-app Shorts feed with individual video embeds and automatic updates requires the YouTube Data API and a backend; no channel content is copied or re-hosted.
