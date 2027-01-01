---
title: Grace Periods
description: Protect new players or the whole server for some time
icon: Hourglass
---

During a grace period, players don't lose or gain hearts and can't fight each other. There are two kinds:

- The **personal grace period** protects each new player after they first join.
- The **global grace period** protects everyone. Admins start and stop it, for example at the start of a season.

They don't influence each other. A player is protected as long as at least one of them is active.

## Personal grace period

It is off by default. To turn it on, set how many seconds it lasts:

```yaml
gracePeriod:
  enabled: true
  duration: 3600
```

The time starts when a player joins for the first time and also runs while they are offline. Players get a message when it ends.

Admins can end or restart it for a player, all online players (`+`) or everyone (`*`):

```plaintext
/lsz graceperiod Steve skip
/lsz graceperiod * reset
```

## Global grace period

The global grace period works without changing the config:

```plaintext
/lsz graceperiod global start 1h30m
/lsz graceperiod global status
/lsz graceperiod global stop
```

Without a duration, it lasts until you stop it. Its start and end are announced in chat, and it continues after a server restart.

## Rules

These options apply to both kinds:

| Option                       | Description                                                                       | Default |
| ---------------------------- | --------------------------------------------------------------------------------- | ------- |
| `gracePeriod.pvp`            | Protected players can damage other players and be damaged by them.                | `false` |
| `gracePeriod.loseHearts`     | Protected players still lose hearts when they die.                                | `false` |
| `gracePeriod.gainHearts`     | Protected players still gain hearts from kills.                                   | `false` |
| `gracePeriod.useHearts`      | Protected players can use heart items.                                            | `false` |
| `withdraw.duringGracePeriod` | Protected players can use [`/withdrawheart`](/lifestealz/commands/withdrawheart). | `false` |

With PvP off, a protected player can't hurt others with arrows, TNT or their pets either.

To show the remaining time on a scoreboard, use the [placeholder](/lifestealz/integrations#placeholderapi) `%lifestealz_gracePeriodRemaining%`.
