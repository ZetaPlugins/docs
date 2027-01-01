---
title: Getting Started
description: Try out LifeStealZ and choose the rules for your server
icon: Rocket
---

LifeStealZ works right after installing. This page shows you the basics in a few minutes, and then the settings most servers change first.

## Trying it out

You need to be an operator for some of these commands.

::::steps

### Withdraw a heart

Run `/withdrawheart`. You lose one heart and get a heart item. Hold it and right-click to get the heart back.

### Look up a recipe

Run `/lsz recipe defaultheart` to see how players craft a heart, and `/lsz recipe revive` for the revive beacon.

### Revive someone

Ask a friend to help, or use a second account. Eliminate them, then give yourself a revive beacon:

```plaintext
/lsz eliminate Steve
/lsz giveitem YourName revive
```

Place the beacon, right-click it and choose the player. After 30 seconds, they are revived and can join again.

### Clean up

To bring a player back without a beacon, run `/lsz revive Steve`. To reset hearts, run `/lsz hearts set Steve 10`.

::::

## Choosing your rules

Change these in `plugins/LifeStealZ/config.yml` and run `/lsz reload`. They only show the options that differ from the default.

::::tabs
:::tab[Classic]

The default settings: kills steal a heart, natural deaths drop one, and eliminated players are banned until revived.

```yaml
hearts:
  start: 10
  max: 20
elimination:
  mode: BAN
  duration: "0"
```

:::
:::tab[PvP only]

Only kills by other players cost hearts. Falling or dying to mobs is safe.

```yaml
death:
  loseHeartsToNature: false
```

:::
:::tab[Temporary bans]

Eliminated players can come back on their own after a day, with 5 hearts. They can still be revived earlier.

```yaml
hearts:
  revive: 5
elimination:
  mode: BAN
  duration: "1d"
```

:::
:::tab[Casual]

Nobody is ever locked out. Players who lose their last heart continue with 3 hearts.

```yaml
hearts:
  revive: 3
elimination:
  mode: RESPAWN
```

:::
:::tab[Hardcore]

Eliminated players can be revived once, and only see the server as a spectator until then.

```yaml
hearts:
  maxRevives: 1
elimination:
  mode: SPECTATOR
```

:::
::::

## Starting a season

To let everyone gather resources before the fighting starts, begin with a [grace period for the whole server](/lifestealz/guide/graceperiods#global-grace-period):

```plaintext
/lsz graceperiod global start 1h
```

PvP is off and nobody loses hearts until it ends.

## Next steps

::::cards
:::card{href="/lifestealz/guide/hearts" title="Hearts" icon="HeartPulse"}
How hearts are gained, lost, dropped and limited.
:::

:::card{href="/lifestealz/config/resourcepack" title="Resource Pack" icon="Palette"}
Give hearts and revive beacons their own textures.
:::

:::card{href="/lifestealz/config/customitems" title="Custom Items" icon="Gem"}
Change recipes and create your own items.
:::

:::card{href="/lifestealz/config" title="Configuration" icon="Wrench"}
All options in the config.yml.
:::
::::
