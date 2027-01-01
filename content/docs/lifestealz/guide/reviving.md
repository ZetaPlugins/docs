---
title: Reviving
description: Bring eliminated players back with revive beacons, revive items or commands
icon: Ambulance
---

Revived players come back with one heart (`hearts.revive`). They don't have to be online.

## Revive beacon

The revive beacon is the default way to revive someone. Its item ID is `revive`. To see the recipe, run `/lsz recipe revive`.

::::steps

### Place it

Place the beacon like a normal block. It doesn't need a pyramid below it.

### Choose a player

Right-click the beacon and select one of the eliminated players.

### Protect it

The revive takes 30 seconds. A laser shows everyone nearby where it is happening. If someone breaks the beacon, the revive is cancelled and the beacon drops as an item.

When the time is over, the player is revived and the beacon is used up.

::::

Good to know:

- Every player with the permission `lifestealz.revive` can use a placed beacon, not only its owner. Everyone has it by default.
- Each beacon revives one player at a time, and a player can only be revived by one beacon at a time.
- Explosions, withers and pistons can't destroy or move a revive beacon.
- A server restart cancels the revive. The beacon stays.

You can change the time, the effects and whether the beacon can be broken during a revive in the [`items.yml`](/lifestealz/config/customitems#revive-beacons).

### Boss bar

To show everyone on the server that a revive is going on and where, turn on the boss bar:

```yaml
revival:
  bossbar:
    enabled: true
    color: RED
    style: SOLID
```

Its text is `reviveBossbarTitle` in your [language file](/lifestealz/config/messages).

## Instant revive item

Items of the type `revive` bring a player back right away, without a beacon. Right-click with the item and choose a player. There is no such item by default, but you can [create one](/lifestealz/config/customitems#examples).

## Commands

Admins can revive players without an item:

```plaintext
/lsz revive Steve
/lsz revive *
```

`*` revives everyone. See [`/lsz revive`](/lifestealz/commands/lifestealz#lifestealz-revive).

## Revive limit

With `hearts.maxRevives`, you decide how often a player can be revived. After that, they stay eliminated. `-1` means there is no limit.

Revives by admins count too, and the limit also applies to them. To revive a player anyway, add `bypass`:

```plaintext
/lsz revive Steve bypass
```

Players who come back because their [elimination is over](/lifestealz/guide/elimination#duration) don't use up a revive.

## Running commands

The console can run commands when a beacon starts reviving (`startCommands`) and when a player has been revived (`commands`):

```yaml
revival:
  startCommands:
    - "say &player& is reviving &target& at &location&!"
  commands:
    - "say &target& is back!"
```

| Placeholder                                 | Description                              |
| ------------------------------------------- | ---------------------------------------- |
| `&player&`                                  | The player who used the beacon or item   |
| `&target&`                                  | The player being revived                 |
| `&location&`                                | The coordinates of the beacon: `x, y, z` |
| `&locationX&`, `&locationY&`, `&locationZ&` | A single coordinate                      |

With an instant revive item, there is no beacon, so the coordinates are `null`.

Not everything happens for each kind of revive:

|                             | Beacon or item | `/lsz revive <player>` | `/lsz revive *` | Elimination is over |
| --------------------------- | -------------- | ---------------------- | --------------- | ------------------- |
| `revival.commands`          | Yes            | No                     | No              | No                  |
| Sent to Discord             | Yes            | Yes                    | No              | No                  |
| Counts towards `maxRevives` | Yes            | Yes                    | Yes             | No                  |
