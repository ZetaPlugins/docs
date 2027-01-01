---
title: Storage
description: Choose where player data is saved, back it up and move it
icon: Database
---

LifeStealZ saves the hearts of each player, how often they were revived, when they first joined and when they were eliminated. Where it does that is set in the `storage.yml`:

```yaml title="storage.yml"
type: "SQLite"

# Only used for MySQL and MariaDB
host: "localhost"
port: 3306
database: "lifestealz"
username: "root"
password: "password"
poolSize: 3
```

| Option     | Description                                                       | Default      |
| ---------- | ----------------------------------------------------------------- | ------------ |
| `type`     | `SQLite`, `MySQL` or `MariaDB`                                    | `SQLite`     |
| `host`     | The address of the database server                                | `localhost`  |
| `port`     | The port of the database server                                   | `3306`       |
| `database` | The name of the database. It has to exist already.                | `lifestealz` |
| `username` | The user to log in with                                           | `root`       |
| `password` | The password of the user                                          | `password`   |
| `poolSize` | How many connections to the database can be open at the same time | `3`          |

Changes to this file need a server restart.

## Which one to choose

**SQLite** is the right choice for almost every server. It needs no setup and saves everything in the file `plugins/LifeStealZ/userData.db`.

Use **MySQL** or **MariaDB** if you already have a database server or want to read the data with other software.

:::warning
Don't let several servers that run at the same time use the same database. Each server keeps the data of its online players in memory, so they could overwrite each other's changes.
:::

## Backups

Export all player data to a CSV file:

```plaintext
/lsz data export backup
```

This creates `plugins/LifeStealZ/backup.csv`. To restore it, import the file and restart the server:

```plaintext
/lsz data import backup
```

An import overwrites the current data of the players in the file. Players who aren't in it stay as they are. Invalid lines are skipped and listed in the console.

## Switching the storage

To move to another storage type without losing data:

::::steps

### Export your data

Run `/lsz data export move`. Nobody should play from now on, because later changes aren't in the file.

### Change the storage

Set the new `type` and the login details in the `storage.yml`.

### Restart the server

LifeStealZ creates its tables in the new database.

### Import your data

Run `/lsz data import move`, then restart the server once more.

::::
