---
title: Idle Bank
description: An idle tycoon mobile and web game, technically rebuilt with SDK integration and a 70 percent build size reduction.
role: Senior Game Developer & Technical Consultant
type: Contract
company: Famobi (via GAMEBOP)
category: Game
technologies:
- Unity 6.1
- C#
- WebGL
- Asset Bundles
- Famobi SDK
- Unity Addressables
tags:
- Game Development
- Performance Optimization
- SDK Integration
- Unity
- WebGL
- Mobile
year: "2025"
image: "Idle Bank - Hero.jpg"
slug: "idle-bank"
styledTitle: "Idle <span class='text-text-highlight'>Bank</span>"
team: "2 (Developer + Senior 3D Designer)"
problem: "An outdated Unity project, a missing platform integration layer, and a web build too large for portal distribution were blocking the game from going live."
outcome: "A modernized and fully integrated build ready for distribution across Famobi's web portal network, with the web bundle reduced from 60 MB to 18 MB."
impact: "Reduced web build from 60 MB to 18 MB, a 70 percent size reduction, enabling deployment across Famobi's multi-portal ecosystem. The game has since surpassed 10 million downloads on Google Play."
stack: "Unity 6.1 / WebGL / C#"
liveUrl: "https://play.google.com/store/apps/details?id=com.doublefun.moneyflow&hl=es_US"
mockupFile: "Idle Bank - Project Mockup.pdf"
featuredProject: true
---

<div class="grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-16 items-center">
<div>
<h2>The brief</h2>
<p>Idle Bank was an existing mobile and web game that needed a full technical overhaul before it could reach its target platforms. The project arrived with an outdated Unity version, no SDK integration, and a web build sitting at 60 MB, far too heavy for the multi-portal distribution model the publisher required.</p>
<p>I was contracted to take ownership of the technical side: migrate the project to Unity 6.1, wire in the complete Famobi platform SDK, and get the build to a size and performance level that could actually ship and run well across web portals and mobile devices.</p>
</div>
<div class="flex flex-col gap-3">
<img src="/images/projects/idle-bank/idle-bank-1.jpg" alt="Idle Bank platform integration showing the Famobi SDK connected across analytics, in-app purchases, and ad systems" class="project-shot-portrait" />
<p class="text-xs text-text-muted !mb-0">Platform Integration: full Famobi SDK wired across startup, analytics, in-app purchases, ads, and leaderboard services.</p>
</div>
</div>

<div class="grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-16 items-center mt-8 sm:mt-16">
<div class="flex flex-col gap-3 order-2 sm:order-1">
<img src="/images/projects/idle-bank/idle-bank-2.jpg" alt="Idle Bank asset bundle structure showing per-map bundle organization and the async loading pipeline" class="project-shot-portrait" />
<p class="text-xs text-text-muted !mb-0">Asset Pipeline Rebuilt: bundle system restructured with async loading and per-map individualization, cutting web build from 60 MB to 18 MB.</p>
</div>
<div class="order-1 sm:order-2">
<h2>Upgrading the foundation</h2>
<p>The existing project was built on a legacy Unity version with accumulated dependencies that no longer compiled cleanly. I upgraded to Unity 6.1 and worked through the full dependency tree, resolving broken APIs, incompatible packages, and render pipeline conflicts until the project was stable and building again from scratch.</p>
</div>
</div>

<div class="grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-16 items-center mt-8 sm:mt-16">
<div>
<h2>Wiring the platform</h2>
<p>Once the foundation was solid, I integrated the Famobi SDK through assembly definitions, connecting it into every required touchpoint in the game: startup initialization for analytics, the IAP flow for purchases inside their portal, ad display and rewarding, leaderboard score submission, and event hooks for the portal session lifecycle. Each connection required navigating the existing game code to find the right integration points without breaking gameplay.</p>
</div>
<div class="flex flex-col gap-3">
<img src="/images/projects/idle-bank/idle-bank-3.jpg" alt="Idle Bank Famobi SDK integration showing analytics, IAP, ads and leaderboard touchpoints wired into the game" class="project-shot-portrait" />
<p class="text-xs text-text-muted !mb-0">Platform Touchpoints Wired: analytics, IAP, ad display, leaderboard submission, and session lifecycle hooks all connected through the Famobi SDK.</p>
</div>
</div>

<div class="grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-16 items-center mt-8 sm:mt-16">
<div class="flex flex-col gap-3 order-2 sm:order-1">
<img src="/images/projects/idle-bank/idle-bank-4.jpg" alt="Idle Bank optimization work showing reduced polygon counts, texture compression and audio pipeline improvements" class="project-shot-portrait" />
<p class="text-xs text-text-muted !mb-0">Optimization Pass: polygon counts, texture compression, and audio pipeline reworked alongside the asset bundle overhaul.</p>
</div>
<div class="order-1 sm:order-2">
<h2>Squeezing the build</h2>
<p>The optimization work was the most involved part. I audited the entire project to identify where the size and performance problems were coming from. Working with the senior 3D designer, we reduced polygon counts on meshes and rebuilt the texture compression settings across the board. I reworked the audio pipeline to use proper compression formats. The biggest improvement came from the asset bundle system: I redesigned it from a single large bundle into smaller individually loaded bundles organized by map and content type, with async loading so the game streams assets on demand instead of forcing everything upfront. That work alone accounted for most of the reduction from 60 MB down to 18 MB.</p>
<p>Idle Bank has since gone on to surpass 10 million downloads on Google Play.</p>
</div>
</div>
