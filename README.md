# InviteRewards 🏆

![Version](https://img.shields.io/badge/version-1.0--RELEASE-blue)
![Platform](https://img.shields.io/badge/platform-Spigot%20%7C%20Paper%20%7C%20Folia%201.16.5%20--%2026.x-green)
![Language](https://img.shields.io/badge/language-Kotlin-purple)
![License](https://img.shields.io/badge/license-Proprietary-red)

**InviteRewards** is a referral system for Minecraft servers. Players share a code, their friends claim it, and both get rewards that you create in game. It comes in two editions, **Free** and **Premium**, and Premium can share everything between the servers of a network.

---

## 📥 Download

<!-- Replace LINK_FREE and LINK_PREMIUM with the pages of the plugin -->

| Edition | Link |
| :--- | :--- |
| Free 🆓 | [Download](LINK_FREE) |
| Premium 💎 | [Buy](LINK_PREMIUM) |

---

## ✨ Key Features

- **In-game editor**: invite types, rewards and codes, no files to edit
- **Import** 💎: write types and rewards in a file, or let an AI do it, and load them with a command
- **Custom codes** 💎: give a custom code to the players you choose
- **Two sides per reward**: one for the inviter and one for the invited player
- **Milestones** for inviters (5 invites, 10 invites...)
- **Pending rewards**: offline players get theirs from a menu when they come back
- **Leaderboard** in chat, or in a menu with Premium
- **Networks** 💎: global rewards and rewards for a single server
- **Anti-alt**: same IP check and account limit per IP
- **New players only** (optional): limit the hours a player has to claim a code
- **Customizable texts**: messages, menus and the action list, with hex colors

---

## 🆚 Free vs Premium

| Feature | Free 🆓 | Premium 💎 |
| :--- | :--- | :--- |
| Invite types | 1 (`default`) | Unlimited (Streamer, Events, custom...) |
| Database | SQLite | SQLite, YAML, MySQL, MariaDB |
| Networks | — | Shared data, global and per-server types and rewards |
| Actions | Messages, sounds, commands | + Titles, action bars, animated particles, broadcasts |
| Milestones | Up to 3 | Unlimited |
| Leaderboard | Chat | Menu or chat |
| PlaceholderAPI | — | ✅ |
| Manual codes | — | ✅ |
| Import types and rewards from a file | — | ✅ |
| Anti-alt | IP check + account limit | IP check + account limit |

---

## 📦 Installation

| | |
| :--- | :--- |
| **Minecraft** | 1.16.5 to 26.x (tested on Paper 1.16.5, 1.20.6, 1.21.11, 26.1.2 and 26.4.1) |
| **Folia** | Supported (tested on 1.21.11 and 26.3). Vault, PlaceholderAPI and the plugins of your `[console]` commands must support it too |
| **Java** | The one your server needs, 8 or newer |
| **Optional** | Vault, PlaceholderAPI (Premium) |

1. Put the `.jar` in the `/plugins` folder. Use only one edition.
2. Restart the server.
3. Open the editor with `/inviterewards gui`.

---

## 🎁 In-game Editor

`/inviterewards gui` opens the invite types, and everything else is inside them: **invite type → rewards and codes**. If you close a menu by accident, the same command continues where you left off.

### Invite types

Each one says how its codes work: automatic or manual, their format, who can have one and whether they can be claimed. Free has one type. With Premium 💎 you can create and delete as many as you want, e.g. *YouTuber*, for the **whole network** or a **single server**.

In the lists: left click to edit, right click to enable or disable, and the drop key (`Q`) to delete. It always asks before deleting.

### Player codes 💎

In a type with **manual** codes, the **Player codes** button shows the ones you gave. To give one to a streamer, click **Create code**, choose the player (or write their name) and type the code.

New types come with their permissions already set, and you can change or remove them in the menu:

- `inviterewards.type.<type>`: to have a code. The player must be connected and have it when you give them the code
- `inviterewards.code.create.<type>`: to create codes of that type

A new type with **automatic** codes does not ask for the first one, so every player gets a code.

### Rewards

The **Rewards** button of a type shows what its codes give, and creates new ones already linked to it. Inside each reward:

- **Inviter**: points, items and actions for the owner of the code, and their **milestones**
- **Invited**: points, items and actions for the player who claims it
- **Invite type**, to move it to another one or use it with all of them
- **Icon** and name, and whether it is enabled
- **Scope** 💎: the whole network or a single server

**Duplicate** (or shift + left click in the list) makes a copy with everything inside, named `<name> - Copy`. Choose another invite type for it and save. A warning appears while both give the same with the same type, because players would receive both.

Use **Preview** in the list of actions to see them all as the player will. Only you see it, and no points, items or commands are given.

When you add an action, a clickable list appears in chat with every action and placeholder, and `Tab` completes them.

Rewards and invite types are stored in the database. The ones that older versions kept in `config.yml` are moved automatically, and the previous file is saved as a backup.

### Import from a file (or from an AI) 💎

Invite types and rewards can also be written in a file, which is faster when there are many:

1. Open `plugins/InviteRewards/imports/example.yml`. It explains the whole format
2. Send it to an AI, tell it what you want, and save its answer in the same folder, e.g. `youtubers.yml`
3. Run `/inviterewards import youtubers`

The file is checked first. If something is wrong, the command says where and **nothing is imported**. Read the `[console]` commands before importing a file you did not write: they run with every permission.

If a type already exists, nothing changes unless you add `replace`. Then its settings are replaced, and also its rewards when the file has some for it. The codes of the players are kept, but rewards that were pending from the old ones are lost.

---

## ⚡ Actions

| Action | Description |
| :--- | :--- |
| `[message] <text>` | Send a chat message |
| `[console] <command>` | Run a command from the console |
| `[player] <command>` | Make the player run a command |
| `[sound] <name>\|<volume>\|<pitch>` | Play a sound |
| `[money] <amount>` | Give money to the player. Needs Vault and an economy plugin; without them the reward stays pending |
| `[title] <title> subtitle: <subtitle>` 💎 | Show a title and subtitle |
| `[action_bar] <text>` 💎 | Show a text above the hotbar |
| `[particle] effect:<effect> ...` 💎 | Show an animated particle effect, see below |
| `[broadcast] <text>` 💎 | Send a message to everyone on the server |

```yaml
- "[message] &aThanks for inviting &e%inviterewards_target_name%"
- "[console] give %inviterewards_player_name% diamond 1"
- "[money] 500"
- "[sound] ENTITY_PLAYER_LEVELUP|1.0|1.2"
- "[title] &6Reward! subtitle: &eEnjoy it"
- "[particle] effect:HELIX particle:DUST color:#AA00FF from:0 to:2.1 turns:3"
```

### ✨ Particle effects 💎

Choose `[particle]` in the action list, or just type `particle`, and a menu opens to configure the effect and **preview** it. Only you see the preview.

| Effect | Description |
| :--- | :--- |
| `CIRCLE` | A circle on the ground |
| `RINGS` | Circles that go up or down one after another |
| `HELIX` | A spiral around the body |
| `TORNADO` | A spiral that gets wider |
| `ORBIT` | Balls that fly around the body |
| `STAR` | A star on the ground |
| `HEART` | A heart above the head |
| `WINGS` | Angel wings that flap |
| `SPHERE` | A ball around the body |
| `EXPLOSION` | A ball that grows very fast |
| `SHOCKWAVE` | A wave along the ground |
| `CLOUD` | Loose particles, all at once |

The menu writes the action for you. These are its settings, and the ones you leave out use the default of the effect:

| Setting | Description |
| :--- | :--- |
| `particle` | Name of the particle. The ones that need a block or an item cannot be used |
| `color` | `#RRGGBB`, only for the particle `DUST` |
| `diameter`, `end-diameter` | Size at the start and at the end, in blocks |
| `from`, `to` | Height at the start and at the end, in blocks above the feet. Swap them to reverse the direction |
| `amount` | Particles, more of them make it denser |
| `count` | Rings, lines, balls or tips |
| `turns` | Turns, or flaps of the wings. Negative numbers turn the other way |
| `duration` | Seconds |
| `speed` | How fast the particles scatter |
| `follow` | `true` follows the player, `false` stays where it started |

Actions with the previous format (`[particle] FLAME|20|0.5|0`) still work.

---

## 🛠️ Commands

### 👤 Players — `inviterewards.command.invitation`

| Command | Description |
| :--- | :--- |
| `/invitation code <type>` | View your invite code |
| `/invitation claim <type> <code>` | Claim an invite code |
| `/invitation pending` | Open your pending rewards |
| `/invitation leaderboard` | View the best players |
| `/invitation stats [player]` | View invite statistics |
| `/invitation toggleJoinMessage` | Turn the join messages on or off |

### 🛡️ Admins — `inviterewards.command.admin`

| Command | Description |
| :--- | :--- |
| `/inviterewards help` | Show the help |
| `/inviterewards gui` | Configure invite types, rewards and codes |
| `/inviterewards reload <config\|lang\|menu\|all>` | Reload the files |
| `/inviterewards data info <player>` | View the data of a player |
| `/inviterewards data reset rewards <player>` | Delete their pending rewards |
| `/inviterewards data reset claims <player>` | Delete the codes they claimed |
| `/inviterewards data reset player <player>` | Delete all their data |
| `/inviterewards import <file> [replace]` 💎 | Import invite types and rewards |
| `/inviterewards code create <type> <player> <code>` 💎 | Create a manual code |
| `/inviterewards code delete <type> <code>` 💎 | Delete a code |
| `/inviterewards code list <player>` 💎 | List the codes of a player |

---

## 🔗 Placeholders

For messages and actions. In a reward, the **player** receives it and the **target** is the other one.

| Placeholder | Description |
| :--- | :--- |
| `%inviterewards_player_name%` | Name |
| `%inviterewards_player_points%` | Points |
| `%inviterewards_player_code%` | Active code |
| `%inviterewards_player_total_invites%` | Total invites |
| `%inviterewards_player_has_claimed%` | `true` if they claimed a code |
| `%inviterewards_player_leaderboard_rank%` | Position, `100+` when it is out of range |
| `%inviterewards_target_name%`, `_points%`, `_code%`, `_total_invites%` | The same for the target |
| `%inviterewards_leaderboard_name_1%` to `_10%` | Name of the player in that position |
| `%inviterewards_leaderboard_points_1%` to `_10%` | Their points |
| `%inviterewards_leaderboard_total_invites_1%` to `_10%` | Their invites |

Only in the actions of a reward:

| Placeholder | Description |
| :--- | :--- |
| `%inviterewards_reward_name%` | Name of the reward |
| `%inviterewards_reward_points%` | Points it gives |
| `%inviterewards_invite_type_id%` | Id of the invite type |
| `%inviterewards_invite_type_name%` | Name of the invite type |

💎 With **PlaceholderAPI**, other plugins can use `player_points`, `player_total_invites`, `player_code`, `player_has_claimed`, `player_leaderboard_rank` and the `leaderboard_*` ones.

---

## ⚙️ Configuration

| File | Content |
| :--- | :--- |
| `config.yml` | Database, claims, anti-alt, leaderboard, network 💎 |
| `lang.yml` | Messages |
| `rewards_editor.yml` | Texts of the editor of invite types, rewards and codes, and the action list |
| `pending_rewards_menu.yml` | Pending rewards menu |
| `leaderboard_menu.yml` 💎 | Leaderboard menu |
| `particle_editor.yml` 💎 | Particle editor |
| `imports/` 💎 | Files for `/inviterewards import`, with an example |

### Claims and anti-alt

```yaml
claim-settings:
  mode: PER_TYPE            # GLOBAL = once in total, PER_TYPE = once per invite type
  only-new-players: false   # true = only recent players can claim
  new-player-hours: 24      # hours they have since their first join

anti-multiaccount:
  enabled: true
  block-same-ip: true       # the inviter and the invited cannot share an IP
  max-accounts-per-ip: 3    # 0 = no limit
```

Players can never claim their own code.

---

## 🌐 Networks 💎

1. Put the Premium `.jar` on every server (not on the proxy).
2. Use the **same MySQL or MariaDB database** on all of them.
3. Give each server a **different** `server-id`:

```yaml
storage:
  type: MARIADB

network:
  enabled: true
  server-id: "lobby"        # different on each server, do not change it later
  display-name: "Lobby"
```

4. Forward the real IP of the players, or the anti-alt cannot work. With BungeeCord: `ip_forward: true` in its `config.yml` and `bungeecord: true` in every `spigot.yml`.

Players, codes and points are shared. Invite types and rewards can be global or belong to one server. A reward of another server waits until the player joins it.

---

## 👨‍💻 Developer API

```kotlin
val api = InviteRewardsAPI.get()

api.getPlayerData(uuid).thenAccept { data -> println(data?.points) }
api.updatePoints(uuid, 10)            // adds 10 points
val top = api.getLeaderboard(10)
```

The methods that return a `CompletableFuture` read the database: do not block the main thread waiting for them.

---

## 🏗️ Building

```bash
mvn package
```

Both jars are created in the `target/` folder of the project. It has three modules: `invite-rewards-core` (shared code), `invite-rewards-free` and `invite-rewards-premium`.

---

## 📄 License

**Proprietary, all rights reserved.** In short:

- The Free edition can be used at no cost on any server.
- The Premium edition is for the servers and networks of the person who bought it.
- Neither of them can be shared, resold or reused in other products.

The full terms are in [LICENSE](LICENSE).

---

## ❤️ Credits

Developed by **IrvingLink**  
https://github.com/IrvingLink
