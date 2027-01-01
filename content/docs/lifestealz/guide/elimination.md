---
title: Elimination
description: What happens when players run out of hearts
icon: Skull
---

A player is eliminated when a death would leave them with no hearts. If you raise `hearts.min`, it already happens when they would drop to that number.

Players can also be eliminated by [withdrawing their last hearts](/lifestealz/commands/withdrawheart) or by an admin with [`/lsz eliminate`](/lifestealz/commands/lifestealz#lifestealz-eliminate).

## Modes

Choose what elimination means with `elimination.mode` in the [`config.yml`](/lifestealz/config#elimination):

| Mode        | What happens                                                                                         |
| ----------- | ---------------------------------------------------------------------------------------------------- |
| `BAN`       | The player is kicked and can't join until they are revived. This is the default.                     |
| `SPECTATOR` | The player stays on the server in spectator mode until they are revived.                             |
| `RESPAWN`   | The player isn't eliminated. They respawn and continue with the number of hearts in `hearts.revive`. |

Revived spectators get the server's default game mode back and are teleported to their respawn point, or the world spawn if they have none.

:::note
`BAN` doesn't use the server's ban list. To let a player back in, [revive](/lifestealz/guide/reviving) them instead of using `/pardon`.
:::

## Duration

By default, an elimination lasts until the player is revived. To let players come back on their own, set a duration:

```yaml
elimination:
  mode: BAN
  duration: "7d"
```

Combine days, hours, minutes and seconds as you like, for example `"12h"`, `"1d12h"` or `"90m"`. `"0"` means until revived.

Players come back with the number of hearts in `hearts.revive`. This doesn't count towards the [revive limit](/lifestealz/guide/reviving#revive-limit). Banned players see the remaining time when they try to join.

Changing the duration also affects players who are already eliminated.

## The killer's reward

The killer gets a heart for an elimination like for any other kill. To change that, set `elimination.rewardKiller` to `false`. Hearts aren't dropped either then.

## Announcements and commands

With `elimination.announce`, eliminations are shown in chat instead of the normal death message. You can also send them to [Discord](/lifestealz/integrations#discord-webhooks).

To run your own commands, add them to `elimination.commands`. They are run by the console, and `&player&` is replaced with the eliminated player's name:

```yaml
elimination:
  commands:
    - "give @a golden_apple 1"
    - "say Goodbye, &player&!"
```

Not everything happens for each kind of elimination:

|                        | Death | Withdrawing | `/lsz eliminate` |
| ---------------------- | ----- | ----------- | ---------------- |
| Announced in chat      | Yes   | Yes         | Yes              |
| Sent to Discord        | Yes   | Yes         | Yes              |
| `elimination.commands` | Yes   | No          | No               |

In the `RESPAWN` mode, deaths only run the commands. There is no announcement or Discord message, because nobody is eliminated.
