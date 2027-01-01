---
title: Installation
description: Install LifeStealZ on your Paper server
icon: Download
---

## Requirements

- A **Paper** server or a fork of it, like Purpur. [Spigot and CraftBukkit are not supported](#switching-from-spigot-to-paper).
- Minecraft **1.21.4** or newer
- Java 21 or newer

If your server runs an older Minecraft version, stay on LifeStealZ 2.

::::steps

### Download the Plugin

Download the latest version of LifeStealZ from [Modrinth](https://modrinth.com/plugin/lifestealz/versions) or [Hangar](https://hangar.papermc.io/KartoffelChipss/LifestealZ).

:::warning
**Be alert:** This plugin is only available on its official [GitHub](https://github.com/KartoffelChipss/LifeStealZ), [Modrinth](https://modrinth.com/plugin/lifestealz) and [Hangar](https://hangar.papermc.io/KartoffelChipss/LifestealZ) pages. Any versions found on third-party sites like 9Minecraft.net are **unauthorized and may contain malware**. Always download from official sources to stay safe.
:::

### Upload

Upload the `.jar` file to the `plugins` directory of your server. If your host provides you with a panel, this directory is often found under a section named `Files` or `File Manager`.

Updating from version 2? Delete the old `.jar` file and read [Upgrading from v2](/lifestealz/upgrading) before you continue.

### Restart

Restart the server. To check that LifeStealZ is installed correctly, run `/lsz`. It shows the installed version.

::::

Next, read [Getting Started](/lifestealz/getting_started) to try out the plugin and pick a setup.

## Switching from Spigot to Paper

LifeStealZ uses features that only Paper has. On Spigot or CraftBukkit, it doesn't load and logs an error instead. Paper runs almost all Spigot plugins, so you can usually switch without changing your setup:

1. Back up your server.
2. Replace your Spigot jar with the [Paper](https://papermc.io/downloads/paper) jar for the same Minecraft version.
3. Start the server. Your worlds, plugins and configs stay in place.

## LifeStealZ doesn't start

If a setting is invalid, LifeStealZ refuses to start and the console says which one, for example `config.yml: hearts.max must be at least 10 (is 5)`. Fix the value and restart the server.

If that doesn't help, ask for [support](https://strassburger.org/discord).
