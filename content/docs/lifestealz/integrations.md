---
title: Integrations
description: Use LifeStealZ with PlaceholderAPI, WorldGuard, PvPManager, Floodgate and Discord
icon: Puzzle
---

LifeStealZ works with these plugins out of the box. Just install them, no extra setup needed.

## PlaceholderAPI

With [PlaceholderAPI](https://modrinth.com/plugin/placeholderapi) installed, you can use these placeholders in other plugins, like scoreboards and tab lists:

| Placeholder                         | Description                                                                                                                       |
| ----------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `%lifestealz_name%`                 | The player's name                                                                                                                 |
| `%lifestealz_hearts%`               | How many hearts the player has                                                                                                    |
| `%lifestealz_maxhearts%`            | The player's [heart limit](/lifestealz/guide/hearts#heart-limit)                                                                  |
| `%lifestealz_health%`               | Current health in hearts, rounded up                                                                                              |
| `%lifestealz_revived%`              | How often the player has been revived                                                                                             |
| `%lifestealz_maxrevives%`           | How often a player can be revived, or `-1` if there is no limit                                                                   |
| `%lifestealz_heartCooldown%`        | Time until the player can use a heart item again                                                                                  |
| `%lifestealz_isInGracePeriod%`      | `true` if the player is in a [grace period](/lifestealz/guide/graceperiods), otherwise `false`                                    |
| `%lifestealz_gracePeriodRemaining%` | Time left in the grace period. `-1` if there are no grace periods on the server, `∞` if the global one lasts until it is stopped. |
| `%lifestealz_hasBypass%`            | `true` if the player has the [bypass permission](/lifestealz/guide/protection#bypass-permission), otherwise `false`               |

Times look like `1h 30m 0s`. The placeholders only work for online players, and upper and lower case matter.

## WorldGuard

With [WorldGuard](https://enginehub.org/worldguard) installed, LifeStealZ adds the region flag `heartloss`. It's allowed everywhere by default. Deny it to stop players from losing hearts in a region, for example at spawn:

```plaintext
/rg flag spawn heartloss deny
```

If a player dies there, they keep their hearts and the killer doesn't gain any.

WorldGuard only accepts new flags while the server starts, so restart the server after installing it.

## PvPManager

With [PvPManager](https://modrinth.com/plugin/pvpmanager), an NPC can take the place of players who log out during combat. If that NPC is killed, the player loses hearts as if they had been killed themselves.

## Floodgate

Bedrock players who join through [Floodgate](https://geysermc.org/download/?project=floodgate) can play like everyone else. In the revive menu, they are shown with a skeleton skull and the text `Bedrock Edition`, as their skins can't be displayed.

## Discord webhooks

LifeStealZ can send a message to a Discord channel when a player is eliminated or revived. You don't need a bot or another plugin.

::::steps

### Create a webhook

In Discord, open **Edit Channel** > **Integrations** > **Webhooks**, create a webhook and copy its URL.

### Add it to the config

```yaml title="config.yml"
webhook:
  elimination: true
  revive: true
  url: "https://discord.com/api/webhooks/..."
```

### Reload

Run `/lsz reload`. To test it, eliminate and revive a player with `/lsz eliminate` and `/lsz revive`.

::::

:::warning
Keep the URL secret. Anyone who knows it can post to your channel.
:::

To change the texts and colors, edit the entries that start with `webhook` in your [language file](/lifestealz/config/messages#discord-messages).
