---
title: Upgrading from v2
description: What LifeStealZ 3 converts for you and what has changed
icon: ArrowBigUpDash
---

LifeStealZ 3 converts your settings on the first start. Player data, heart items and placed revive beacons keep working.

## Before you upgrade

- Your server must run **Paper** (or a fork like Purpur) on Minecraft **1.21.4** or newer. [Spigot is no longer supported](/lifestealz/installation#switching-from-spigot-to-paper).
- [Addons](#developer-api-and-addons) for v2 no longer work.
- Plugins that use the [v2 developer API](#developer-api-and-addons) don't work with v3. A new API will follow soon.

## How to upgrade

::::steps

### Back up

Stop the server and copy the `plugins/LifeStealZ` folder. If you use MySQL or MariaDB, back up the database too.

### Replace the plugin

Delete the old LifeStealZ `.jar` file from the `plugins` folder and upload the new one.

### Start the server

LifeStealZ converts your `config.yml` and, if needed, `items.yml` and `storage.yml`. The old files are kept in `plugins/LifeStealZ/v2-backup`.

### Read the console

If something behaves differently than in v2, it is listed below `Some things are different than in v2`. Check these points and adjust your config if necessary.

::::

## What is converted

| What             | What happens                                                                            |
| ---------------- | --------------------------------------------------------------------------------------- |
| `config.yml`     | Written in the new format with your settings. Your own comments are only in the backup. |
| `items.yml`      | Same format as before. Only values that v3 doesn't accept are corrected.                |
| `storage.yml`    | Same format as before. `enableCache` no longer has an effect.                           |
| Language files   | Kept as they are. Texts they are missing come from the built-in language file.          |
| Player data      | The same database is used, and new columns are added.                                   |
| Items in game    | Hearts, revive items and other custom items keep working.                               |
| Revive beacons   | Placed beacons keep working. Glass and lasers that v2 left behind are removed.          |
| CSV data exports | Exports from v2 can be [imported](/lifestealz/config/storage#backups) in v3.            |

## Changed commands

| v2                 | v3                                                                                            |
| ------------------ | --------------------------------------------------------------------------------------------- |
| `/revive`          | [`/lsz revive`](/lifestealz/commands/lifestealz#lifestealz-revive)                            |
| `/eliminate`       | [`/lsz eliminate`](/lifestealz/commands/lifestealz#lifestealz-eliminate)                      |
| `/hearts <player>` | [`/lsz hearts get <player>`](/lifestealz/commands/lifestealz#lifestealz-hearts) (admins only) |

The permissions are still the same. Update the commands in your other plugins, like shops, crates and menus.

Instead of a name, you can also use a UUID in commands for stored players.

## Changed placeholders

- `%lifestealz_craftedhearts%` and `%lifestealz_craftedrevives%` no longer exist, as these numbers aren't counted anymore.
- `%lifestealz_health%` is now rounded up, so only dead players have `0`.

See [all placeholders](/lifestealz/integrations#placeholderapi).

## Removed features

| Removed                                                                      | What to do instead                                                                                            |
| ---------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| `preventTotems`, `preventCrystalPVP`, `preventRespawnAnchors`, `preventBeds` | Use another plugin for this.                                                                                  |
| `gracePeriod.startCommands` and `endCommands`                                | No replacement.                                                                                               |
| `gracePeriod.announce` and `playSound`                                       | Players always get a message when their grace period ends. There is no sound.                                 |
| `gracePeriod.damageFromPlayers` and `damageToPlayers`                        | `gracePeriod.pvp` controls both. It is only on after the conversion if both options were on.                  |
| `bypassPermission.damageFromPlayers` and `damageToPlayers`                   | No replacement. The [bypass permission](/lifestealz/guide/protection#bypass-permission) only protects hearts. |
| `heartItem.default`                                                          | Set the item for each situation in [`heartItems`](/lifestealz/config#heart-items).                            |

### Developer API and addons

The developer API for LifeStealZ 3 isn't available yet, but will follow soon. Plugins made for the v2 API don't work with v3. Addons for v2 aren't loaded anymore.

Until then, to react to eliminations, revives and heart use, you can [run console commands](/lifestealz/config#commands-in-the-config). To show hearts elsewhere, use the [placeholders](/lifestealz/integrations#placeholderapi).

## New in v3

- [Elimination modes](/lifestealz/guide/elimination#modes): make eliminated players spectators instead of banning them
- [Temporary eliminations](/lifestealz/guide/elimination#duration) that end after a set time
- A [global grace period](/lifestealz/guide/graceperiods#global-grace-period) for the whole server
- A built-in [resource pack](/lifestealz/config/resourcepack). Your existing items need a `texture` in the `items.yml` to use it.

## Renamed options

The conversion handles all of these. This list is for when you are looking for an option you know from v2.

| v2                                | v3                                               |
| --------------------------------- | ------------------------------------------------ |
| `startHearts`                     | `hearts.start`                                   |
| `maxHearts`                       | `hearts.max`                                     |
| `minHearts`                       | `hearts.min`                                     |
| `reviveHearts`                    | `hearts.revive`                                  |
| `maxRevives`                      | `hearts.maxRevives`                              |
| `enforceMaxHeartsOnAdminCommands` | `hearts.enforceMaxOnAdminCommands`               |
| `heartsPerKill`                   | `death.heartsPerKill`                            |
| `heartsPerNaturalDeath`           | `death.heartsPerNaturalDeath`                    |
| `looseHeartsToPlayer`             | `death.loseHeartsToPlayers`                      |
| `looseHeartsToNature`             | `death.loseHeartsToNature`                       |
| `dropHeartsPlayer`                | `death.dropHeartsOnKill`                         |
| `dropHeartsNatural`               | `death.dropHeartsOnNaturalDeath`                 |
| `dropHeartsIfMax`                 | `death.dropHeartsIfKillerAtMax`                  |
| `disablePlayerBanOnElimination`   | `elimination.mode: RESPAWN`                      |
| `announceElimination`             | `elimination.announce`                           |
| `heartRewardOnElimination`        | `elimination.rewardKiller`                       |
| `eliminationCommands`             | `elimination.commands`                           |
| `heartGainCooldown.cooldown`      | `heartGainCooldown.duration`, now in seconds     |
| `gracePeriod.looseHearts`         | `gracePeriod.loseHearts`                         |
| `gracePeriod.allowWithdraw`       | `withdraw.duringGracePeriod`                     |
| `bypassPermission.*`              | `bypass.*`                                       |
| `heartItem.*`                     | `heartItems.*`                                   |
| `heartCooldown`                   | `heartUse.cooldown`, now in seconds              |
| `healOnHeartUse`                  | `heartUse.heal`                                  |
| `playTotemEffect`                 | `heartUse.totemEffect`                           |
| `heartuseCommands`                | `heartUse.commands`                              |
| `minWithdrawHearts`               | `withdraw.minRemainingHearts`                    |
| `allowDyingFromWithdraw`          | `withdraw.allowElimination`                      |
| `reviveStartCommands`             | `revival.startCommands`                          |
| `reviveuseCommands`               | `revival.commands`                               |
| `showBossbar`                     | `revival.bossbar.enabled`                        |
| `bossbarColor`, `bossbarStyle`    | `revival.bossbar.color`, `revival.bossbar.style` |
