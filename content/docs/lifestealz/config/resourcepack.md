---
title: Resource Pack
description: Give hearts, revive items and revive beacons their own textures
icon: Palette
---

LifeStealZ comes with its own resource pack. Players are asked to load it when they join, so nobody has to install anything. While it is off, all items look like their material, for example a nether star.

![Some of the textures: four hearts, the revive crystal, ankh and feather, and the five revive beacon designs](/img/lsz_textures.png)

## Turning it on

Set `enabled` to `true` in the `config.yml` and run `/lsz reload`:

```yaml
resourcePack:
  enabled: true
  force: false
  prompt: ""
  url: ""
  sha1: ""
```

| Option    | Description                                                                                 | Default |
| --------- | ------------------------------------------------------------------------------------------- | ------- |
| `enabled` | Sends the resource pack to players.                                                         | `false` |
| `force`   | Kicks players who decline the pack.                                                         | `false` |
| `prompt`  | The text shown when players are asked to accept the pack. Empty for the default text.       | `""`    |
| `url`     | A link to [your own version](#using-your-own-pack) of the pack. Empty for the official one. | `""`    |
| `sha1`    | The SHA-1 hash of the file behind your link.                                                | `""`    |

The pack is added to your server's own resource pack and those of other plugins. It doesn't replace them.

:::note
Players who decline the pack see items with a texture as a purple and black square. Turn on `force` if you want everyone to have it.
:::

## Choosing textures

Every item has a `texture` option in the [`items.yml`](customitems.md). The available textures depend on the type of the item:

| Item type      | Textures                                                                                                                                                           |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `heart`        | `heart`, `hardcore_heart`, `golden_heart`, `poisoned_heart`, `withered_heart`, `frozen_heart`, `crystal_heart`, `broken_heart`, `soul_heart`, `shiny_golden_heart` |
| `revive`       | `revive_crystal`, `revive_ankh`, `revive_feather`                                                                                                                  |
| `revivebeacon` | `revive_beacon`, `revive_beacon_arrow`, `revive_beacon_phoenix`, `revive_beacon_skull`, `revive_beacon_hourglass`                                                  |
| Any            | `none` for the normal look of the material, or `namespace:name` for an item model from another resource pack                                                       |

The texture of a revive beacon is also used for the placed block. After a reload, items that players already have get the new texture too.

:::info[Upgraded from v2?]
Your items don't have a `texture` yet, so turning on the pack won't change how they look. Add the option to each item, for example `texture: "hardcore_heart"`.
:::

## Using your own pack

### Another resource pack

If you already have a resource pack with your own item models, set `texture` to the item model, for example `texture: "myserver:ruby_heart"`. This is the file `assets/myserver/items/ruby_heart.json` in your pack.

`resourcePack.enabled` has to be on for this, so players also get the LifeStealZ pack.

### Changing the official pack

::::steps

### Download the pack

Download `LifeStealZ-Pack.zip` from the [release](https://github.com/KartoffelChipss/LifeStealZ/releases) that matches your plugin version, and edit it.

### Upload your version

Upload the edited zip file to a place with a direct download link.

### Set the link and hash

Set `url` to the link and `sha1` to the SHA-1 hash of the file. You can get the hash with `sha1sum LifeStealZ-Pack.zip` on Linux, `shasum LifeStealZ-Pack.zip` on macOS or `certutil -hashfile LifeStealZ-Pack.zip SHA1` on Windows.

::::

Update the hash whenever you change the file. Otherwise, players may keep the old version.

### Custom model data

Without the built-in pack, your own resource pack can still recognize the items. Each one has a `minecraft:custom_model_data` string of `lifestealz_<id>`, for example `lifestealz_defaultheart`. If you set a `customModelId`, the item also has this number as a float.
