---
title: Alts & Bypass
description: Detect heart farming with alt accounts and protect the hearts of staff
icon: ShieldCheck
---

## Alt accounts

Players could farm hearts by killing their own second account. LifeStealZ detects this by checking if the killer and the victim have the same IP address.

By default, it only writes a warning to the console. The kill still counts. You decide what else happens:

```yaml
antiAlt:
  enabled: true
  logAttempt: true
  preventKill: true
  sendMessage: true
  commands: []
```

| Option        | Description                                                                                     | Default |
| ------------- | ----------------------------------------------------------------------------------------------- | ------- |
| `enabled`     | Detect kills between players with the same IP address.                                          | `true`  |
| `logAttempt`  | Write a warning to the console.                                                                 | `true`  |
| `preventKill` | The victim doesn't lose a heart and the killer doesn't gain one. The victim still dies.         | `false` |
| `sendMessage` | Send the killer a message (`altKill` in the [language file](/lifestealz/config/messages)).      | `false` |
| `commands`    | Commands run by the console, once for each of the two players. `&player&` is the player's name. | `[]`    |

:::warning
Siblings or roommates who share an internet connection have the same IP address too. Be careful with automatic punishments in `commands`.
:::

## Bypass permission

The permission `lifestealz.bypass` protects a player's hearts, for example for staff members. Nobody has it by default, not even operators.

If the victim or the killer has it, the kill doesn't change anyone's hearts. Players with the permission also can't use heart items.

Change this in the `bypass` section of the [`config.yml`](/lifestealz/config#bypass):

| Option       | Description                                      | Default |
| ------------ | ------------------------------------------------ | ------- |
| `enabled`    | Whether the permission has any effect.           | `true`  |
| `loseHearts` | Players with the permission still lose hearts.   | `false` |
| `gainHearts` | Players with the permission still gain hearts.   | `false` |
| `useHearts`  | Players with the permission can use heart items. | `false` |

To check whether an online player is protected, run [`/lsz checkbypass <player>`](/lifestealz/commands/lifestealz#lifestealz-checkbypass).

## Protected regions

To keep players from losing hearts in an area, like spawn or an event arena, use the [WorldGuard flag](/lifestealz/integrations#worldguard) `heartloss`.
