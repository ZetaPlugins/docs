---
title: /lifestealz
description: The main LifeStealZ command with all its subcommands
icon: Compass
---

`/lifestealz`, or `/lsz` for short, contains all management commands. Without a subcommand, it shows the installed version and links to the docs and support.

| Subcommand                               | Description                                 | Permission                     | Default   |
| ---------------------------------------- | ------------------------------------------- | ------------------------------ | --------- |
| [`help`](#lifestealz-help)               | List the commands you can use               | `lifestealz.help`              | Everyone  |
| [`recipe`](#lifestealz-recipe)           | View the recipe of a custom item            | `lifestealz.viewrecipes`       | Everyone  |
| [`hearts`](#lifestealz-hearts)           | View or change a player's hearts            | `lifestealz.admin.setlife`     | Operators |
| [`giveitem`](#lifestealz-giveitem)       | Give custom items to players                | `lifestealz.admin.giveitem`    | Operators |
| [`revive`](#lifestealz-revive)           | Revive an eliminated player                 | `lifestealz.admin.revive`      | Operators |
| [`eliminate`](#lifestealz-eliminate)     | Eliminate a player                          | `lifestealz.admin.eliminate`   | Operators |
| [`graceperiod`](#lifestealz-graceperiod) | Manage grace periods                        | `lifestealz.admin.graceperiod` | Operators |
| [`checkbypass`](#lifestealz-checkbypass) | Check if a player's hearts are protected    | `lifestealz.admin.bypasscheck` | Operators |
| [`data`](#lifestealz-data)               | Import or export all player data            | `lifestealz.managedata`        | Operators |
| [`debug`](#lifestealz-debug)             | Create a debug report                       | `lifestealz.admin.debug`       | Operators |
| [`reload`](#lifestealz-reload)           | Reload the config, items and language files | `lifestealz.admin.reload`      | Operators |

## Choosing players

Most subcommands work for online and offline players who have joined the server before. You can use:

| Value  | Meaning                                         |
| ------ | ----------------------------------------------- |
| A name | The player with this name                       |
| A UUID | The player with this UUID                       |
| `+`    | All **online** players, where noted             |
| `*`    | All online **and offline** players, where noted |

If several players were last seen with the same name, because they changed it, the command lists their UUIDs. Click one to copy it and use it instead of the name.

---

## /lifestealz help

```plaintext
/lifestealz help
```

Lists the commands you have permission to use.

---

## /lifestealz recipe

```plaintext
/lifestealz recipe <item> [recipe]
```

Shows the crafting recipe of a custom item in a menu. Can only be used by players.

| Argument   | Description                                                                |
| ---------- | -------------------------------------------------------------------------- |
| `<item>`   | ID of an item from the [`items.yml`](../config/customitems)                |
| `[recipe]` | ID of the recipe, if the item has several. By default, the first is shown. |

```plaintext title="Examples"
/lsz recipe defaultheart
/lsz recipe revive 1
```

---

## /lifestealz hearts

```plaintext
/lifestealz hearts get <player>
/lifestealz hearts <add | set | remove> <player | + | *> <amount>
```

Shows or changes how many hearts a player has.

| Argument   | Description                   |
| ---------- | ----------------------------- |
| `get`      | Shows the player's hearts     |
| `add`      | Adds `<amount>` hearts        |
| `set`      | Sets the hearts to `<amount>` |
| `remove`   | Removes `<amount>` hearts     |
| `<amount>` | A whole number of hearts      |

```plaintext title="Examples"
/lsz hearts get Steve
/lsz hearts add Steve 2
/lsz hearts set * 10
/lsz hearts remove + 1
```

- A player always keeps at least one heart. To eliminate them, use [`/lsz eliminate`](#lifestealz-eliminate). With `+` and `*`, players who would have no hearts left are skipped.
- `add` and `set` ignore the [heart limit](../guide/hearts#heart-limit), unless `hearts.enforceMaxOnAdminCommands` is on.

:::warning
`add` and `set` also work for eliminated players and bring them back. With `*`, this affects **all** of them. It doesn't count as a revive.
:::

---

## /lifestealz giveitem

```plaintext
/lifestealz giveitem <player | +> <item> [amount] [silent]
```

Gives a custom item, such as a heart or a revive beacon, to an online player. What doesn't fit into their inventory is dropped.

| Argument   | Description                                                 |
| ---------- | ----------------------------------------------------------- |
| `<item>`   | ID of an item from the [`items.yml`](../config/customitems) |
| `[amount]` | How many items to give, up to 6400. Defaults to `1`.        |
| `[silent]` | Add `silent` to not send a message to the player            |

```plaintext title="Examples"
/lsz giveitem Steve defaultheart
/lsz giveitem Steve revive 3
/lsz giveitem + defaultheart 1 silent
```

---

## /lifestealz revive

```plaintext
/lifestealz revive <player | *> [bypass]
```

[Revives](../guide/reviving) an eliminated player, or everyone with `*`. They get the number of hearts in `hearts.revive` and can join again right away.

| Argument   | Description                                                                                                      |
| ---------- | ---------------------------------------------------------------------------------------------------------------- |
| `[bypass]` | Add `bypass` to ignore the [revive limit](../guide/reviving#revive-limit). Needs `lifestealz.bypassrevivelimit`. |

```plaintext title="Examples"
/lsz revive Steve
/lsz revive Steve bypass
/lsz revive *
```

---

## /lifestealz eliminate

```plaintext
/lifestealz eliminate <player>
```

[Eliminates](../guide/elimination) a player, no matter how many hearts they have. If they are online, their whole inventory is dropped.

With the elimination mode `RESPAWN`, the player isn't eliminated. Their hearts are set to `hearts.revive` instead.

---

## /lifestealz graceperiod

```plaintext
/lifestealz graceperiod <player | + | *> <skip | reset>
/lifestealz graceperiod global start [duration]
/lifestealz graceperiod global <stop | status>
```

Manages the [grace periods](../guide/graceperiods) of players and of the whole server.

| Argument        | Description                                                                                           |
| --------------- | ----------------------------------------------------------------------------------------------------- |
| `skip`          | Ends the player's personal grace period                                                               |
| `reset`         | Starts the player's personal grace period again. Only works if `gracePeriod.enabled` is on.           |
| `global start`  | Starts a grace period for everyone. If one is already active, it is replaced.                         |
| `global stop`   | Ends the grace period for everyone                                                                    |
| `global status` | Shows how long the grace period for everyone still lasts                                              |
| `[duration]`    | For example `30m`, `1h30m` or `2d`. A plain number means seconds. Without it, it lasts until stopped. |

```plaintext title="Examples"
/lsz graceperiod Steve skip
/lsz graceperiod * reset
/lsz graceperiod global start 1h30m
```

---

## /lifestealz checkbypass

```plaintext
/lifestealz checkbypass <player>
```

Shows if an online player's hearts are protected by the [bypass permission](../guide/protection#bypass-permission).

---

## /lifestealz data

```plaintext
/lifestealz data <export | import> <file>
```

Saves the data of all players to a CSV file, or loads it from one. Use this for [backups and to switch the storage](../config/storage).

The files are in the `plugins/LifeStealZ` folder. File names can contain letters, digits, `.`, `_` and `-`, and you can leave out `.csv`.

```plaintext title="Examples"
/lsz data export backup
/lsz data import backup
```

:::warning
Importing overwrites the current data of all players in the file. Restart the server afterwards.
:::

---

## /lifestealz debug

```plaintext
/lifestealz debug <upload | generate>
```

Collects information about your server for [support](https://strassburger.org/discord): versions, plugins, logs and your LifeStealZ config files. The webhook URL and the host, username and password of your database are removed from the config files.

| Argument   | Description                                                                                 |
| ---------- | ------------------------------------------------------------------------------------------- |
| `upload`   | Uploads the report and gives you a link to share. You have to confirm it first.             |
| `generate` | Saves the report as `debug-report.json` and `debug-report.txt` in your server's main folder |

---

## /lifestealz reload

```plaintext
/lifestealz reload
```

Reloads the `config.yml`, the `items.yml` and the language file. If a value is invalid, you are told which one, and the previous settings stay active.

Changes to the `storage.yml` need a server restart.
