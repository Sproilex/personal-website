---
title: "Clash: Cradle of Darkness"
description: A PS2-era action RPG built from scratch in PlayCanvas for Supercell's Clash From The Past anniversary campaign.
role: Senior Gameplay Developer
type: Contract
company: Supercell (via GAMEBOP)
category: Game
technologies:
- PlayCanvas
- JavaScript
- WebGL
- HTML5
tags:
- Game Development
- PlayCanvas
- WebGL
- Campaign Game
- Supercell
year: "2022"
image: "Clash Cradle of Darkness - Hero.jpg"
slug: "clash-cradle-of-darkness"
styledTitle: "Clash: Cradle of <span class='text-text-highlight'>Darkness</span>"
team: "Solo Developer + Senior 3D Artist + Art Direction + Sound"
problem: "The campaign needed a third game to close a fictional 40-year arc, one that felt like a genuine early 2000s action RPG, rough edges and all."
outcome: "A fully playable PS2-era action RPG, built from scratch in PlayCanvas, delivered in 2 months and embedded into the Clash of Clans mobile app worldwide."
impact: "Released as part of Supercell's Clash From The Past campaign, one of three retro games that made millions of players question the real history of the game."
label_problem: "Brief"
label_outcome: "Shipped"
label_impact: "Campaign"
stack: "PlayCanvas / JavaScript / WebGL"
mockupFile: "Clash Cradle of Darkness - Project Mockup.pdf"
featuredProject: true
---

<div class="grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-16 items-start">
<div>
<h2>The brief</h2>
<p>Clash: Cradle of Darkness was part of Supercell's Clash From The Past campaign, an elaborate fictional 40-year history for Clash of Clans' 10th anniversary. The campaign produced three retro games spanning three eras, and this was the third: a PS2-era action RPG presented as a "lost" title from 2002, later remastered for the Clash of Clans app.</p>
<p>My job was to build that game from scratch as the sole developer, working alongside a Senior 3D artist and a broader creative team handling art direction, sound and narrative. Two months from start to ship, and the game had to feel like it was actually made in 2002, not like a modern developer trying to fake it.</p>
</div>
<div class="flex flex-col gap-3 sm:mt-12">
<div class="w-full aspect-video rounded-lg border border-border overflow-hidden !my-0">
<iframe src="https://www.youtube.com/embed/0Bvuw9G00L4" title="Clash: Cradle of Darkness gameplay" class="w-full h-full" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
</div>
<p class="text-xs text-text-muted !mb-0">Era-Authentic Feel: rough controls, wall collisions, clipping bugs and camera drift intentionally recreated to feel like a game that was actually made in 2002.</p>
</div>
</div>

<div class="grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-16 items-start mt-8 sm:mt-16">
<div class="flex flex-col gap-3 order-2 sm:order-1">
<img src="/images/projects/clash-cradle-of-darkness/clash-2.jpg" alt="Clash Cradle of Darkness player character sprinting down a path toward a burning village at night, with mobile touch controls visible" class="w-full rounded-lg border border-border !my-0" />
<p class="text-xs text-text-muted !mb-0">Hand-Implemented in PlayCanvas: third-person movement, camera and touch controls built from scratch, running on mobile inside the Clash of Clans app.</p>
</div>
<div class="order-1 sm:order-2">
<h2>Designing the era</h2>
<p>The design work started with a list of things that had to feel broken. Early 2000s action RPGs had specific quirks that players remember whether they can name them or not: a camera that disagreed with you around corners, a player that slid slightly past where you wanted to stop, walls you could occasionally walk through, and terrain that caught your feet mid-stride. Those were not mistakes in Cradle of Darkness. They were the brief.</p>
<p>Getting that balance right took iteration. Too much imperfection and the game felt unplayable. Too little and it felt modern. The goal was the specific discomfort of a game that was made in 2002, not one that was made to look like it.</p>
</div>
</div>

<div class="grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-16 items-start mt-8 sm:mt-16">
<div>
<h2>Building everything by hand</h2>
<p>PlayCanvas is a capable browser-based game engine, but it ships without the premade systems a Unity developer would reach for first. No character controller, no physics-based movement, no ready-made camera rig or interaction framework. Everything in Cradle of Darkness was hand-implemented: the player controller with its intentional input weight and slide, the third-person camera with its era-specific drift and lag, the collision and environment interaction systems, and the gameplay logic that tied it all together. Each system had to match the feel of the era while still being playable enough to work as a campaign experience reaching millions of active players.</p>
</div>
<div class="flex flex-col gap-3">
<img src="/images/projects/clash-cradle-of-darkness/clash-3.jpg" alt="Clash Cradle of Darkness dialogue scene with the Builder NPC reminiscing about goblins destroying his elixir collector" class="w-full rounded-lg border border-border !my-0" />
<p class="text-xs text-text-muted !mb-0">Narrative System: hand-built dialogue UI driving character banter and worldbuilding, like the Builder's elixir collector story.</p>
</div>
</div>
