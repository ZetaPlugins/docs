---
title: All Commands
description: Every LifeStealZ command and permission at a glance
icon: List
---

Click a command to see its arguments, examples and details. `/lsz` is short for `/lifestealz` and works everywhere.

## Player commands

Everyone can use these commands by default.

| Command                                       | Description                               | Permission               |
| --------------------------------------------- | ----------------------------------------- | ------------------------ |
| [`/hearts`](hearts)                           | Show how many hearts you have             | `lifestealz.viewhearts`  |
| [`/withdrawheart`](withdrawheart)             | Turn your hearts into items               | `lifestealz.withdraw`    |
| [`/lsz recipe`](lifestealz#lifestealz-recipe) | View the crafting recipe of a custom item | `lifestealz.viewrecipes` |
| [`/lsz help`](lifestealz#lifestealz-help)     | List the commands you can use             | `lifestealz.help`        |

## Admin commands

Only operators can use these commands by default.

| Command                                                 | Description                                 | Permission                     |
| ------------------------------------------------------- | ------------------------------------------- | ------------------------------ |
| [`/lsz hearts`](lifestealz#lifestealz-hearts)           | View or change a player's hearts            | `lifestealz.admin.setlife`     |
| [`/lsz giveitem`](lifestealz#lifestealz-giveitem)       | Give custom items to players                | `lifestealz.admin.giveitem`    |
| [`/lsz revive`](lifestealz#lifestealz-revive)           | Revive an eliminated player                 | `lifestealz.admin.revive`      |
| [`/lsz eliminate`](lifestealz#lifestealz-eliminate)     | Eliminate a player                          | `lifestealz.admin.eliminate`   |
| [`/lsz graceperiod`](lifestealz#lifestealz-graceperiod) | Manage grace periods                        | `lifestealz.admin.graceperiod` |
| [`/lsz checkbypass`](lifestealz#lifestealz-checkbypass) | Check if a player's hearts are protected    | `lifestealz.admin.bypasscheck` |
| [`/lsz data`](lifestealz#lifestealz-data)               | Import or export all player data            | `lifestealz.managedata`        |
| [`/lsz debug`](lifestealz#lifestealz-debug)             | Create a debug report for support           | `lifestealz.admin.debug`       |
| [`/lsz reload`](lifestealz#lifestealz-reload)           | Reload the config, items and language files | `lifestealz.admin.reload`      |

## Other permissions

These permissions don't unlock a command, but change what players can do.

| Permission                      | Description                                                                                                                       | Default   |
| ------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- | --------- |
| `lifestealz.revive`             | Use revive items and revive beacons                                                                                               | Everyone  |
| `lifestealz.bypassrevivelimit`  | Ignore the [revive limit](../guide/reviving#revive-limit) with `/lsz revive <player> bypass`                                      | Operators |
| `lifestealz.item.<item id>`     | Use an item that has [`requirePermission`](../config/customitems#restrictions) turned on. `lifestealz.item.*` allows all of them. | Operators |
| `lifestealz.maxhearts.<number>` | Sets the player's [heart limit](../guide/hearts#heart-limit)                                                                      | Nobody    |
| `lifestealz.bypass`             | Protects the player's hearts. See [Bypass permission](../guide/protection#bypass-permission).                                     | Nobody    |
