---
title: Hearts
description: How hearts are gained, lost, dropped, withdrawn and limited
icon: HeartPulse
---

A player's hearts are their maximum health. New players start with 10 hearts (`hearts.start`). All options on this page are in the [`config.yml`](/lifestealz/config).

## Killed by a player

The victim loses one heart (`heartsPerKill`) and the killer gains it, both as maximum health and as health.

Sometimes the killer can't have the heart. Then this happens:

| Situation                                                                                                                   | What happens to the heart                                             |
| --------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| `dropHeartsOnKill` is on                                                                                                    | Dropped at the victim instead of going to the killer                  |
| The killer is at their [heart limit](#heart-limit)                                                                          | Dropped at the killer. Without `dropHeartsIfKillerAtMax`, it is lost. |
| The killer is on [heart gain cooldown](#heart-gain-cooldown)                                                                | Dropped at the killer. Without `dropOnCooldown`, it is lost.          |
| The killer is in a [grace period](/lifestealz/guide/graceperiods)                                                           | Lost. The victim still loses it.                                      |
| The victim is in a grace period, or one of them has the [bypass permission](/lifestealz/guide/protection#bypass-permission) | The victim keeps it                                                   |

Where a heart is lost, it is dropped at the victim instead if `dropHeartsOnKill` is on.

To turn off heart loss in PvP completely, set `loseHeartsToPlayers` to `false`.

## Other deaths

Any other death, like falling, lava or mobs, costs one heart too (`heartsPerNaturalDeath`). It is dropped where the player died, so they can pick it up again. With `dropHeartsOnNaturalDeath: false`, it is gone.

To make these deaths free, set `loseHeartsToNature` to `false`.

## Heart limit

Players can reach up to 20 hearts (`hearts.max`) through kills and heart items.

To give a player or rank another limit, use the permission `lifestealz.maxhearts.<number>`. For example, with [LuckPerms](https://luckperms.net):

```plaintext
/lp group vip permission set lifestealz.maxhearts.30 true
```

If a player has several of these permissions, the highest number counts. It replaces `hearts.max`, so it can also be lower.

Admins can go beyond the limit with [`/lsz hearts`](/lifestealz/commands/lifestealz#lifestealz-hearts), unless `hearts.enforceMaxOnAdminCommands` is on.

:::note
Lowering the limit doesn't take hearts away from players who already have more. They just can't gain any.
:::

## Heart items

Players get heart items by withdrawing, crafting or picking up dropped ones. Right-clicking with the item uses it up and adds its hearts.

A heart can't be used if:

- it would put the player above their heart limit
- the player used another heart less than `heartUse.cooldown` seconds ago (off by default)
- the player is in a grace period and `gracePeriod.useHearts` is off
- the player has the bypass permission and `bypass.useHearts` is off
- the item itself has a restriction, like a [minimum or maximum number of hearts](/lifestealz/config/customitems#heart-items), a permission or a world

In the [`heartUse`](/lifestealz/config#using-hearts) section, you can also heal the player, play the totem animation or run commands.

## Withdrawing hearts

[`/withdrawheart`](/lifestealz/commands/withdrawheart) turns a player's own hearts into items. By default, players can even withdraw their last heart. This eliminates them, so they have to confirm it.

To make players keep some hearts, raise `withdraw.minRemainingHearts`. To only prevent withdrawing the last ones, set `withdraw.allowElimination` to `false`. To turn off withdrawing, remove the permission `lifestealz.withdraw`.

## Heart gain cooldown

The cooldown limits how quickly a player can collect hearts from kills:

```yaml
heartGainCooldown:
  enabled: true
  duration: 120
  dropOnCooldown: true
  preventPickup: true
```

After gaining a heart from a kill, a player can't gain another one for `duration` seconds. With `preventPickup`, this also applies to picking up heart items: players on cooldown can't pick them up, and picking one up starts the cooldown.

The cooldown is reset when the server restarts.
