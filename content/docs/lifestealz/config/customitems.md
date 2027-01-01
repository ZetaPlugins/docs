---
title: Custom Items
description: Change hearts, revive beacons and their recipes, or create your own items
icon: Gem
---

All items are in the `items.yml`. By default, there are two: the heart (`defaultheart`) and the revive beacon (`revive`). Edit them or add as many as you want, then run `/lsz reload`.

Each item starts with its ID. You need the ID for commands, permissions and recipes. It can only contain letters, digits, `_` and `-`.

```yaml title="items.yml"
defaultheart:
  name: "&cHeart"
  lore:
    - "&7Rightclick to use"
  material: "NETHER_STAR"
  enchanted: false
  customModelId: 0
  texture: "hardcore_heart"
  customItemType: "heart"
  customHeartValue: 1
  minHearts: 0
  maxHearts: -1
  requirePermission: false
  craftable: true
  recipes:
    1:
      rowOne:
        - "GOLD_BLOCK"
        - "GOLD_BLOCK"
        - "GOLD_BLOCK"
      rowTwo:
        - "OBSIDIAN"
        - "NETHER_STAR"
        - "OBSIDIAN"
      rowThree:
        - "DIAMOND_BLOCK"
        - "DIAMOND_BLOCK"
        - "DIAMOND_BLOCK"
  invulnerable: false
  despawnable: true
  whitelistedWorlds: []
  sound:
    enabled: true
    sound: ENTITY_PLAYER_LEVELUP
    volume: 1.0
    pitch: 1.0
```

To get an item, use `/lsz giveitem <player> <id>`.

:::warning[Changing existing items]
Items that players already have keep their old name, description and heart value. If you change an item, old ones can still be used, but they don't stack with new ones and may not work as an ingredient in recipes anymore.

If you remove an item from the file, the ones players have can't be used anymore. Before you remove `defaultheart`, set other items in [`heartItems`](index.md#heart-items).
:::

## Item types

`customItemType` decides what an item does:

| Type           | What it does                                                                                            |
| -------------- | ------------------------------------------------------------------------------------------------------- |
| `heart`        | Gives hearts when right-clicked                                                                         |
| `revivebeacon` | Can be placed to revive a player after some time. Always looks like a beacon without the resource pack. |
| `revive`       | Revives a player instantly when right-clicked                                                           |
| `none`         | Behaves like its material, for example as a special crafting ingredient. This is the default.           |
| `non-usable`   | Like `none`, but can't be used with a right-click. An ender pearl can't be thrown, for example.         |

## Appearance

| Option          | Description                                                                                                          | Default       |
| --------------- | -------------------------------------------------------------------------------------------------------------------- | ------------- |
| `name`          | The item's name. You can use [colors and formatting](messages.md#formatting).                                        | The ID        |
| `lore`          | The lines below the name, with the same formatting.                                                                  | None          |
| `material`      | The [material](https://jd.papermc.io/paper/org/bukkit/Material.html) of the item.                                    | `NETHER_STAR` |
| `enchanted`     | Makes the item glow like an enchanted one.                                                                           | `false`       |
| `texture`       | The texture used with the [resource pack](resourcepack.md).                                                          | `none`        |
| `customModelId` | A custom model data number for your own resource pack. See [Using your own pack](resourcepack.md#custom-model-data). | `0`           |

## Heart items

These options only matter for the type `heart`:

| Option             | Description                                                               | Default |
| ------------------ | ------------------------------------------------------------------------- | ------- |
| `customHeartValue` | How many hearts the item gives. At least `1`.                             | `1`     |
| `minHearts`        | Only players with at least this many hearts can use it.                   | `0`     |
| `maxHearts`        | Only players with fewer hearts than this can use it. `-1` means no limit. | `-1`    |

The player's own [heart limit](../guide/hearts#heart-limit) always applies as well.

## Revive beacons

These options only matter for the type `revivebeacon`:

| Option                             | Description                                                                                               | Default                 |
| ---------------------------------- | --------------------------------------------------------------------------------------------------------- | ----------------------- |
| `reviveTime`                       | How many seconds a revive takes.                                                                          | `30`                    |
| `allowBreakingBeaconWhileReviving` | Players can break the beacon during a revive, which cancels it.                                           | `true`                  |
| `decoyMaterial`                    | The block shown around the beacon. `AIR` for none.                                                        | `RED_STAINED_GLASS`     |
| `showEnchantParticles`             | Shows enchantment particles around the beacon.                                                            | `true`                  |
| `showLaser`                        | Shoots a laser into the sky during a revive.                                                              | `true`                  |
| `innerLaserMaterial`               | The block used for the inner part of the laser.                                                           | `RED_GLAZED_TERRACOTTA` |
| `outerLaserMaterial`               | The block used for the outer part of the laser. Use a transparent one, so that the inner part is visible. | `RED_STAINED_GLASS`     |
| `showParticleRing`                 | Shows a ring of particles around the beacon during a revive.                                              | `true`                  |
| `particleColor`                    | The color of the ring: `WHITE`, `GRAY`, `RED`, `ORANGE`, `YELLOW`, `GREEN`, `BLUE`, `PURPLE` or `PINK`    | `RED`                   |

## Recipes

An item can have any number of recipes. Give each one its own ID, like `1` and `2`. If `craftable` is `false`, the item can't be crafted.

Every recipe has three rows with three ingredients each, from left to right:

::::tabs
:::tab[Recipe]

```yaml
recipes:
  1:
    rowOne:
      - "GOLD_BLOCK"
      - "GOLD_BLOCK"
      - "GOLD_BLOCK"
    rowTwo:
      - "OBSIDIAN"
      - "NETHER_STAR"
      - "OBSIDIAN"
    rowThree:
      - "DIAMOND_BLOCK"
      - "DIAMOND_BLOCK"
      - "DIAMOND_BLOCK"
```

:::
:::tab[Crafting Table]

![The recipe in a crafting table: three gold blocks, a nether star between two obsidian, and three diamond blocks](/img/recipe_example.png)

:::
::::

| Ingredient        | Example         | Meaning                                                                                              |
| ----------------- | --------------- | ---------------------------------------------------------------------------------------------------- |
| A material        | `DIAMOND_BLOCK` | This [material](https://jd.papermc.io/paper/org/bukkit/Material.html)                                |
| The ID of an item | `defaultheart`  | This custom item from the `items.yml`                                                                |
| `#` and a tag     | `#logs`         | Anything in this [block or item tag](https://minecraft.wiki/w/Tag#Java_Edition), for example any log |
| `AIR` or `empty`  | `AIR`           | An empty slot                                                                                        |

Players can look up recipes in game with [`/lsz recipe <id>`](../commands/lifestealz#lifestealz-recipe).

:::note
Custom items only work in recipes that ask for them. For example, a heart can't be used as a nether star to craft a normal beacon. The crafter block can't craft with custom items.
:::

## Restrictions

| Option              | Description                                                                                         | Default |
| ------------------- | --------------------------------------------------------------------------------------------------- | ------- |
| `requirePermission` | Players need the permission `lifestealz.item.<id>` to use the item, or `lifestealz.item.*` for all. | `false` |
| `whitelistedWorlds` | The names of the worlds where the item can be used. `[]` means everywhere.                          | `[]`    |

For revive beacons, both apply to placing them. These options have no effect on the types `none` and `non-usable`.

## Dropped items

| Option         | Description                                                                                        | Default |
| -------------- | -------------------------------------------------------------------------------------------------- | ------- |
| `invulnerable` | The dropped item can't be destroyed, for example by lava, explosions or cacti.                     | `false` |
| `despawnable`  | The dropped item disappears after 5 minutes, like any other. Set it to `false` to keep it forever. | `true`  |

## Sound

The sound a heart makes when it is used. You can use any [sound](https://jd.papermc.io/paper/org/bukkit/Sound.html), written like `ENTITY_PLAYER_LEVELUP` or `entity.player.levelup`.

```yaml
sound:
  enabled: true
  sound: ENTITY_PLAYER_LEVELUP
  volume: 1.0
  pitch: 1.0
```

## Examples

Add these to the end of your `items.yml`. The recipes are only suggestions.

::::tabs
:::tab[Golden heart]

A heart worth 5 hearts, crafted from other hearts.

```yaml
goldenheart:
  name: "&6Golden Heart"
  lore:
    - "&7Gives you &65 hearts"
  material: "NETHER_STAR"
  texture: "golden_heart"
  customItemType: "heart"
  customHeartValue: 5
  recipes:
    1:
      rowOne:
        - "GOLD_BLOCK"
        - "defaultheart"
        - "GOLD_BLOCK"
      rowTwo:
        - "defaultheart"
        - "defaultheart"
        - "defaultheart"
      rowThree:
        - "GOLD_BLOCK"
        - "defaultheart"
        - "GOLD_BLOCK"
```

:::
:::tab[Comeback heart]

A cheap heart that only works for players with fewer than 5 hearts.

```yaml
comebackheart:
  name: "&5Comeback Heart"
  lore:
    - "&7Only works below 5 hearts"
  material: "FERMENTED_SPIDER_EYE"
  texture: "broken_heart"
  customItemType: "heart"
  customHeartValue: 1
  maxHearts: 5
  recipes:
    1:
      rowOne:
        - "AIR"
        - "GOLD_BLOCK"
        - "AIR"
      rowTwo:
        - "GOLD_BLOCK"
        - "GOLDEN_APPLE"
        - "GOLD_BLOCK"
      rowThree:
        - "AIR"
        - "GOLD_BLOCK"
        - "AIR"
```

:::
:::tab[Revive crystal]

Revives a player instantly, without placing a beacon.

```yaml
revivecrystal:
  name: "&dRevive Crystal"
  lore:
    - "&7Rightclick to revive a player"
  material: "AMETHYST_SHARD"
  enchanted: true
  texture: "revive_crystal"
  customItemType: "revive"
  recipes:
    1:
      rowOne:
        - "DIAMOND_BLOCK"
        - "defaultheart"
        - "DIAMOND_BLOCK"
      rowTwo:
        - "defaultheart"
        - "TOTEM_OF_UNDYING"
        - "defaultheart"
      rowThree:
        - "DIAMOND_BLOCK"
        - "defaultheart"
        - "DIAMOND_BLOCK"
```

:::
::::
