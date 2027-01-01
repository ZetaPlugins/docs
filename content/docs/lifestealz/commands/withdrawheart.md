---
title: /withdrawheart
description: Turn your hearts into items
icon: HeartMinus
---

```plaintext
/withdrawheart [amount] [confirm]
```

Removes hearts from you and gives you the same number of heart items to trade, store or give away. Can only be used by players.

| Argument    | Description                                                                 |
| ----------- | --------------------------------------------------------------------------- |
| `[amount]`  | How many hearts to withdraw. Defaults to `1`.                               |
| `[confirm]` | Add `confirm` after the amount to withdraw hearts even if it eliminates you |

```plaintext title="Examples"
/withdrawheart
/withdrawheart 3
/withdrawheart 5 confirm
```

## Withdrawing your last hearts

If you would have no hearts left, you have to add `confirm`. You are then [eliminated](../guide/elimination), and your inventory and the withdrawn hearts are dropped where you stand.

To forbid this, set `withdraw.allowElimination` to `false`. It is never possible with the elimination mode `RESPAWN`.

## When it doesn't work

You can't withdraw hearts if:

- you would have fewer hearts left than `withdraw.minRemainingHearts`
- the heart items don't fit into your inventory
- you are in a [grace period](../guide/graceperiods) and `withdraw.duringGracePeriod` is off

These options are in the [`config.yml`](../config/index.md#withdrawing-hearts).

## Permission

| Permission            | Default  |
| --------------------- | -------- |
| `lifestealz.withdraw` | Everyone |
