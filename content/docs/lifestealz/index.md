---
title: LifeStealZ
description: The ultimate lifesteal SMP plugin for Paper servers.
icon: Heart
---

LifeStealZ turns your server into a lifesteal SMP. Every kill takes a heart from the victim and adds it to the killer's health bar. Players who lose their last heart are **eliminated** until someone brings them back.

It works right after installing. If you want your own rules, you can change almost everything: heart limits, what a death costs, what elimination means, and which items and recipes exist.

:::info[These docs are for LifeStealZ 3]
Coming from version 2? Your settings and player data are converted automatically, but some things have changed. Read [Upgrading from v2](/lifestealz/upgrading) first.
:::

## How it works

::::steps

### Steal

Players start with 10 hearts. Kill someone to take one of theirs, up to 20 hearts. Dying to anything else costs a heart too, which is dropped as an item.

### Trade and craft

Turn hearts into items with [`/withdrawheart`](/lifestealz/commands/withdrawheart) to trade, gift or hide them, or craft new ones from rare materials.

### Get eliminated

At zero hearts, a player is [eliminated](/lifestealz/guide/elimination). By default, they are kicked and can't rejoin.

### Revive

Craft a [revive beacon](/lifestealz/guide/reviving), place it and protect it while it brings your teammate back. If someone breaks it, the revive is cancelled.

::::

## Features

**Gameplay**

- Steal, withdraw, drop and craft hearts
- Ban eliminated players, make them spectators or let them respawn, forever or for a set time
- Revive beacons with lasers, particles and an optional boss bar
- Grace periods for new players or the whole server
- Alt account detection and heart gain cooldowns against heart farming

**Customization**

- Your own heart and revive items with your own recipes, viewable in game
- An optional resource pack with 18 textures, sent to players automatically
- 15 languages, and every message can be edited
- Run your own commands on eliminations, revives and heart use

**Integrations**

- [PlaceholderAPI, WorldGuard, PvPManager and Floodgate](/lifestealz/integrations)
- [Discord webhooks](/lifestealz/integrations#discord-webhooks) for eliminations and revives
- [SQLite, MySQL and MariaDB](/lifestealz/config/storage) storage

## Getting started

::::cards
:::card{href="/lifestealz/installation" title="Installation" icon="Download"}
Install LifeStealZ on your server.
:::

:::card{href="/lifestealz/getting_started" title="Getting Started" icon="Rocket"}
Try out the basics and pick a setup for your server.
:::

:::card{href="/lifestealz/upgrading" title="Upgrading from v2" icon="ArrowBigUpDash"}
What is converted for you and what has changed.
:::
::::

## Learn more

::::cards
:::card{href="/lifestealz/guide/hearts" title="Hearts" icon="HeartPulse"}
How hearts are gained, lost, dropped and limited.
:::

:::card{href="/lifestealz/commands" title="Commands" icon="Terminal"}
All commands and permissions.
:::

:::card{href="/lifestealz/config" title="Configuration" icon="Wrench"}
All options in the config.yml.
:::

:::card{href="/lifestealz/config/customitems" title="Custom Items" icon="Gem"}
Create your own heart and revive items.
:::
::::

## Resources

::::cards
:::card{href="https://modrinth.com/plugin/lifestealz" title="Modrinth" icon="Modrinth"}
Download the latest version.
:::

:::card{href="https://hangar.papermc.io/KartoffelChipss/LifestealZ" title="Hangar" icon="Hangar"}
Download from PaperMC's plugin repository.
:::

:::card{href="https://strassburger.org/discord" title="Support Discord" icon="Discord"}
Ask questions in #support or open a ticket.
:::

:::card{href="https://github.com/KartoffelChipss/LifeStealZ" title="GitHub" icon="GitHub"}
Source code, issues and feature requests.
:::

:::card{href="https://lifestealz.com/" title="Website" icon="Globe"}
The official LifeStealZ website.
:::

:::card{href="https://bstats.org/plugin/bukkit/LifeStealZ/18735" title="bStats" icon="ChartColumn"}
Usage statistics across all servers.
:::
::::
