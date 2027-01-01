---
title: Messages
description: Choose a language and change any LifeStealZ message
icon: MessageCircleMore
---

All messages come from a language file in `plugins/LifeStealZ/lang`. LifeStealZ comes with these languages:

| Code    | Language  | Code    | Language             |
| ------- | --------- | ------- | -------------------- |
| `en-US` | English   | `nl-NL` | Dutch                |
| `cs-CZ` | Czech     | `pl-PL` | Polish               |
| `de-DE` | German    | `pt-BR` | Portuguese (Brazil)  |
| `es-ES` | Spanish   | `ru-RU` | Russian              |
| `fr-FR` | French    | `tr-TR` | Turkish              |
| `hu-HU` | Hungarian | `vi-VN` | Vietnamese           |
| `it-IT` | Italian   | `zh-CN` | Chinese (Simplified) |
| `ja-JP` | Japanese  |         |                      |

Pick one with the `lang` option in the [`config.yml`](index.md#general) and run `/lsz reload`. If a text isn't translated yet, it is shown in English.

## Editing messages

Open the language file you're using, change the text and run `/lsz reload`:

```yaml title="lang/en-US.yml"
heartconsume: "&7You got &c%amount% &7hearts!"
eliminationAnnouncement: "&c%player% &7has been eliminated by &c%killer%&7!"
```

Keep the key (the part before the `:`) as it is. If you delete an entry, the original text is used.

## Formatting

You can use [MiniMessage](https://docs.advntr.dev/minimessage/format.html) tags for HEX colors, gradients, and hover and click events. Legacy color codes like `&c` and `&l` work too, and you can mix both:

```yaml
heartconsume: "<gradient:#ff5555:#ff9999>You got %amount% hearts!</gradient>"
reloadMsg: "&7Reloaded <#ff5555>LifeStealZ"
```

This formatting also works for the names and descriptions of [custom items](customitems.md) and the prompt of the [resource pack](resourcepack.md).

## Placeholders

Placeholders like `%player%` and `%amount%` are replaced with the matching value. Each message only knows the placeholders it uses in the original text. Placeholders from PlaceholderAPI don't work in messages.

These messages have additional placeholders that the original text doesn't use:

| Key                 | Placeholder | Description                                 |
| ------------------- | ----------- | ------------------------------------------- |
| `heartGainCooldown` | `%time%`    | Time until the player can gain hearts again |
| `itemMaxHearts`     | `%amount%`  | The maximum number of hearts for the item   |

### Boss bar

The title of the [revive boss bar](../guide/reviving#boss-bar) is `reviveBossbarTitle`. Its placeholders start and end with `&`:

| Placeholder                                                    | Description                                    |
| -------------------------------------------------------------- | ---------------------------------------------- |
| `&target&`                                                     | The player being revived                       |
| `&remainingD&`, `&remainingH&`, `&remainingM&`, `&remainingS&` | The remaining days, hours, minutes and seconds |
| `&location&`                                                   | The coordinates of the beacon: `x, y, z`       |
| `&locationX&`, `&locationY&`, `&locationZ&`                    | A single coordinate                            |

## Discord messages

The entries that start with `webhook` are for the [Discord webhooks](../integrations#discord-webhooks). They use [Discord's formatting](https://support.discord.com/hc/en-us/articles/210298617), for example `**bold**`, instead of MiniMessage and color codes. The colors are HEX codes:

```yaml
webhookEliminationTitle: "Player Eliminated"
webhookElimination: "**%player%** has been eliminated by **%killer%**!"
webhookEliminationNature: "**%player%** has been eliminated!"
webhookEliminationColor: "ea3323"
webhookReviveTitle: "Player Revived"
webhookRevive: "**%player%** has been revived by **%reviver%**!"
webhookReviveColor: "b094ee"
```

## Adding a language

::::steps

### Copy a language file

Copy `en-US.yml` in the `lang` folder and give it a new name, for example `sv-SE.yml`.

### Translate it

Translate the texts in your new file. Keep the keys and placeholders unchanged.

### Use it

Set `lang: "sv-SE"` in the `config.yml` and run `/lsz reload`.

::::

:::tip[Share your translation]
LifeStealZ is translated by the community on [Twoglot](https://twoglot.com/@KartoffelChipss/lifestealz). If something is missing or sounds wrong, you can fix it there for everyone. See [Localization](/localization).
:::
