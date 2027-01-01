---
title: Configuration
description: All options in the LifeStealZ config.yml
icon: Wrench
---

LifeStealZ creates its files in `plugins/LifeStealZ` the first time the server starts with the plugin installed.

:::files

- plugins/
    - LifeStealZ/
        - lang/
            - en-US.yml
            - de-DE.yml
            - …
        - config.yml
        - items.yml
        - storage.yml
    - …

:::

| File          | What it's for                                                                  |
| ------------- | ------------------------------------------------------------------------------ |
| `config.yml`  | The rules of your server, explained on this page                               |
| `items.yml`   | Hearts, revive beacons and your own items. See [Custom Items](customitems.md). |
| `storage.yml` | Where player data is saved. See [Storage](storage.md).                         |
| `lang/*.yml`  | All messages. See [Messages](messages.md).                                     |

After changing a file, run [`/lsz reload`](../commands/lifestealz#lifestealz-reload). Only the `storage.yml` needs a server restart. If you remove an option, its default is used.

All heart amounts are whole hearts, and one heart is two health points.

## General

```yaml
lang: "en-US"
checkForUpdates: true
preventCustomItemsInItemFrames: true
```

| Option                           | Description                                                                                             | Default |
| -------------------------------- | ------------------------------------------------------------------------------------------------------- | ------- |
| `lang`                           | The language file to use from the `lang` folder, without `.yml`. See [Messages](messages.md).           | `en-US` |
| `checkForUpdates`                | Looks for a new version when the server starts, and tells the console and operators who join.           | `true`  |
| `preventCustomItemsInItemFrames` | Players can't put custom items in item frames. Keep this on, as item frames may allow duplicating them. | `true`  |

## Hearts

```yaml
hearts:
  start: 10
  max: 20
  min: 0
  revive: 1
  maxRevives: -1
  enforceMaxOnAdminCommands: false
```

| Option                      | Description                                                                                                                                                  | Default |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------- |
| `start`                     | How many hearts a new player starts with. Must be higher than `min`.                                                                                         | `10`    |
| `max`                       | The most hearts a player can reach. Can't be lower than `start`. The permission `lifestealz.maxhearts.<number>` [overrides it](../guide/hearts#heart-limit). | `20`    |
| `min`                       | A player whose hearts would drop to this number or below is eliminated.                                                                                      | `0`     |
| `revive`                    | Hearts after being revived, or after respawning with the elimination mode `RESPAWN`. Must be higher than `min`.                                              | `1`     |
| `maxRevives`                | How often a player can be revived. `-1` means there is no limit.                                                                                             | `-1`    |
| `enforceMaxOnAdminCommands` | `/lsz hearts add` and `set` can't exceed a player's heart limit.                                                                                             | `false` |

## Deaths

```yaml
death:
  heartsPerKill: 1
  heartsPerNaturalDeath: 1
  loseHeartsToPlayers: true
  loseHeartsToNature: true
  dropHeartsOnKill: false
  dropHeartsOnNaturalDeath: true
  dropHeartsIfKillerAtMax: true
```

See [Hearts](../guide/hearts) for how these work together.

| Option                     | Description                                                              | Default |
| -------------------------- | ------------------------------------------------------------------------ | ------- |
| `heartsPerKill`            | How many hearts a victim loses and their killer gains.                   | `1`     |
| `heartsPerNaturalDeath`    | How many hearts any other death costs.                                   | `1`     |
| `loseHeartsToPlayers`      | Being killed by a player costs hearts.                                   | `true`  |
| `loseHeartsToNature`       | Any other death costs hearts.                                            | `true`  |
| `dropHeartsOnKill`         | Hearts are dropped at the victim instead of going to the killer.         | `false` |
| `dropHeartsOnNaturalDeath` | Hearts lost in other deaths are dropped. Otherwise, they are gone.       | `true`  |
| `dropHeartsIfKillerAtMax`  | Hearts are dropped at the killer if they would exceed their heart limit. | `true`  |

## Elimination

```yaml
elimination:
  mode: BAN
  duration: "0"
  announce: true
  rewardKiller: true
  commands: []
```

See [Elimination](../guide/elimination).

| Option         | Description                                                                                                        | Default |
| -------------- | ------------------------------------------------------------------------------------------------------------------ | ------- |
| `mode`         | What happens to players without hearts: `BAN`, `SPECTATOR` or `RESPAWN`.                                           | `BAN`   |
| `duration`     | How long `BAN` and `SPECTATOR` last, for example `"12h"`, `"7d"` or `"1d12h"`. `"0"` means until revived.          | `"0"`   |
| `announce`     | Eliminations are announced in chat instead of the normal death message.                                            | `true`  |
| `rewardKiller` | The killer still gets the hearts on an elimination, or they are dropped.                                           | `true`  |
| `commands`     | [Commands](#commands-in-the-config) run when a player is eliminated by dying. `&player&` is the eliminated player. | `[]`    |

## Reviving

```yaml
revival:
  startCommands: []
  commands: []
  bossbar:
    enabled: false
    color: RED
    style: SOLID
```

See [Reviving](../guide/reviving) for the placeholders. How long a revive takes is set in the [`items.yml`](customitems.md#revive-beacons).

| Option            | Description                                                                                   | Default |
| ----------------- | --------------------------------------------------------------------------------------------- | ------- |
| `startCommands`   | [Commands](#commands-in-the-config) run when a revive beacon starts reviving.                 | `[]`    |
| `commands`        | [Commands](#commands-in-the-config) run when a player has been revived with a beacon or item. | `[]`    |
| `bossbar.enabled` | Shows a boss bar to everyone while a beacon is reviving.                                      | `false` |
| `bossbar.color`   | `BLUE`, `GREEN`, `PINK`, `PURPLE`, `RED`, `WHITE` or `YELLOW`                                 | `RED`   |
| `bossbar.style`   | `SOLID`, `SEGMENTED_6`, `SEGMENTED_10`, `SEGMENTED_12` or `SEGMENTED_20`                      | `SOLID` |

## Using hearts

```yaml
heartUse:
  cooldown: 0
  heal: false
  totemEffect: false
  commands: []
```

| Option        | Description                                                                                   | Default |
| ------------- | --------------------------------------------------------------------------------------------- | ------- |
| `cooldown`    | Seconds before a player can use another heart item.                                           | `0`     |
| `heal`        | Also heals the player by the gained hearts. Otherwise, the new hearts are empty.              | `false` |
| `totemEffect` | Plays the totem animation with the used heart.                                                | `false` |
| `commands`    | [Commands](#commands-in-the-config) run when a player uses a heart. `&player&` is their name. | `[]`    |

## Withdrawing hearts

```yaml
withdraw:
  minRemainingHearts: 0
  allowElimination: true
  duringGracePeriod: false
```

These apply to [`/withdrawheart`](../commands/withdrawheart).

| Option               | Description                                                                                                        | Default |
| -------------------- | ------------------------------------------------------------------------------------------------------------------ | ------- |
| `minRemainingHearts` | How many hearts a player must have left afterwards.                                                                | `0`     |
| `allowElimination`   | Players can withdraw their last hearts, which eliminates them. Never possible with the elimination mode `RESPAWN`. | `true`  |
| `duringGracePeriod`  | Players in a grace period can withdraw hearts.                                                                     | `false` |

## Heart items

```yaml
heartItems:
  withdraw: "defaultheart"
  kill: "defaultheart"
  naturalDeath: "defaultheart"
  heartGainCooldown: "defaultheart"
  maxHearts: "defaultheart"
```

Which item from the [`items.yml`](customitems.md) players get in each situation. One item is dropped for each lost heart.

| Option              | Used when                                                            |
| ------------------- | -------------------------------------------------------------------- |
| `withdraw`          | A player uses `/withdrawheart`                                       |
| `kill`              | A player is killed by a player (`death.dropHeartsOnKill`)            |
| `naturalDeath`      | A player dies in any other way (`death.dropHeartsOnNaturalDeath`)    |
| `heartGainCooldown` | The killer is on cooldown (`heartGainCooldown.dropOnCooldown`)       |
| `maxHearts`         | The killer is at their heart limit (`death.dropHeartsIfKillerAtMax`) |

:::warning
Use items that are worth **1 heart**. Otherwise, players can create or lose hearts by withdrawing and using them again.
:::

## Heart gain cooldown

```yaml
heartGainCooldown:
  enabled: false
  duration: 120
  dropOnCooldown: true
  preventPickup: true
```

See [Heart gain cooldown](../guide/hearts#heart-gain-cooldown).

| Option           | Description                                                                             | Default |
| ---------------- | --------------------------------------------------------------------------------------- | ------- |
| `enabled`        | Limits how quickly players can gain hearts from kills.                                  | `false` |
| `duration`       | Seconds before a player can gain hearts again.                                          | `120`   |
| `dropOnCooldown` | Hearts are dropped at the killer while they are on cooldown. Otherwise, they are gone.  | `true`  |
| `preventPickup`  | Players on cooldown can't pick up heart items. Picking one up also starts the cooldown. | `true`  |

## Grace periods

```yaml
gracePeriod:
  enabled: false
  duration: 60
  pvp: false
  loseHearts: false
  gainHearts: false
  useHearts: false
```

See [Grace Periods](../guide/graceperiods).

| Option       | Description                                                                                                            | Default |
| ------------ | ---------------------------------------------------------------------------------------------------------------------- | ------- |
| `enabled`    | New players get a personal grace period. The [global one](../guide/graceperiods#global-grace-period) works either way. | `false` |
| `duration`   | Seconds the personal grace period lasts after the first join.                                                          | `60`    |
| `pvp`        | Players in a grace period can damage other players and be damaged by them.                                             | `false` |
| `loseHearts` | They still lose hearts.                                                                                                | `false` |
| `gainHearts` | They still gain hearts from kills.                                                                                     | `false` |
| `useHearts`  | They can use heart items.                                                                                              | `false` |

## Alt accounts

```yaml
antiAlt:
  enabled: true
  logAttempt: true
  preventKill: false
  sendMessage: false
  commands: []
```

The options are explained in [Alts & Bypass](../guide/protection#alt-accounts).

## Bypass

```yaml
bypass:
  enabled: true
  loseHearts: false
  gainHearts: false
  useHearts: false
```

These apply to players with the permission `lifestealz.bypass`. The options are explained in [Alts & Bypass](../guide/protection#bypass-permission).

## Resource pack

```yaml
resourcePack:
  enabled: false
  force: false
  prompt: ""
  url: ""
  sha1: ""
```

The options are explained in [Resource Pack](resourcepack.md).

## Discord

```yaml
webhook:
  elimination: false
  revive: false
  url: ""
```

Sends eliminations and revives to a Discord channel. See [Discord webhooks](../integrations#discord-webhooks).

## Commands in the config

You can run commands on eliminations, revives, heart use and detected alt kills. They are always run by the console. Write them without `/`, and add as many as you like:

```yaml
heartUse:
  commands:
    - "say &player& used a heart"
    - "effect give &player& regeneration 10"
```

The placeholders for commands start and end with `&`. Placeholders from PlaceholderAPI don't work here.
