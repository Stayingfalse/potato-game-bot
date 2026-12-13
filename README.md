# Potato Game Bot 🎮

[![Tests](https://github.com/Stayingfalse/potato-game-bot/actions/workflows/test.yml/badge.svg)](https://github.com/Stayingfalse/potato-game-bot/actions/workflows/test.yml)

A Discord bot that brings party games and social deduction fun to your server! Host game nights with friends using interactive Discord threads.

## 🎲 Games

### Werewords 🔮

A social deduction word-guessing game where players work together to guess a secret word... but some players are secretly working against the team!

**How to Play:**
- Use `/werewords start` in any channel to open a public game thread, and `/werewords end` inside that thread to end the session early
- The **Mayor** chooses a secret word from three options
- Players ask yes/no questions to guess the word
- **Townsfolk** try to help the team succeed
- **Werewolves** try to sabotage without being caught
- The **Seer** knows the word but can't reveal it directly
- After the word is guessed (or time runs out), players vote on who they think the Werewolf is!

**Features:**
- 🎭 Multiple roles: Mayor, Seer, Werewolf, and Townsfolk
- ⏱️ 4-minute timer for guessing
- 🗳️ Voting phase to identify the Werewolf
- 📊 Response statistics tracking
- 🔄 Session support - play multiple rounds with the same group
- 🎯 Text or voice mode options
- 👥 Supports 3-10 players

### Wavelength 〰️

A party game of clever clues and spectrum guessing! One player gives a clue to help teammates guess where a target sits on a spectrum between two extremes.

**How to Play:**
- Use `/wavelength start` in any channel to open a public game thread, and `/wavelength end` inside that thread to end it early
- The **Clue Giver** is shown a spectrum (e.g., "Cold ↔ Hot") and a secret target position
- They give a one-word clue to help teammates guess the target
- Other players adjust a dial and submit their guess
- Points are awarded based on how close the guesses are to the target!

**Features:**
- 🎨 Visual spectrum board with interactive dial
- 🎲 Random clue giver selection (or round-robin/snake order modes)
- 🏆 Multiple game modes: Classic, First-to-Points, Fixed Rounds, and Unlimited
- 📈 Session tracking with score history
- 🔄 Rematch support to keep the party going
- 👥 Supports 2-20 players

### No More Jockeys 🎬

A party game of celebrities and ever-growing rules: each turn bans a new category, and naming anyone who breaks an earlier ban gets you knocked out.

**How to Play:**
- Use `/nmj start` in any channel to open a public game thread, and `/nmj end` inside that thread to end it early
- Players join, then the host spins the wheel to set the turn order
- On your turn, name a celebrity and a "No More…" category they fit (e.g. *Tom Cruise — No More people who have won an Oscar*). That category is now banned for everyone
- The other players accept the move, ask you to **name another** celebrity who fits, or **challenge** it if your celebrity breaks a category that was already banned
- A challenge goes to a vote: if it succeeds you're knocked out and the challenger gets their token back
- The last player standing wins

**Features:**
- 🪙 3 challenge tokens per player
- 👁️ Spectators and knocked-out players can peek at everything named so far
- 📊 Stats: wins, knock-outs and challenges
- 👥 3 or more players

### Hues & Clues 🎨

A colour-guessing party game played on a 480-colour board (rows A–P, columns 1–30). One player describes a colour; everyone else tries to find it.

**How to Play:**
- Use `/huesclues start` in any channel to open a public game thread, and `/huesclues end` inside that thread to end it early
- When the game starts the cue giver order is shuffled, and the host chooses how the session ends
- The **cue giver** draws a card of four colours, picks one, and gives a **one-word** clue (no basic colour names or grid refs)
- Everyone else places a token: type a grid ref (like `F12`) and fine-tune it with the arrow buttons on a preview of the board, then lock in
- Once every token is in, the board is shown to everyone and the cue giver can add a **second clue** of up to two words, or say nothing more. Everyone then places a second token, which can't go on a square that already has a first token
- Each token scores **3** on the colour, **2** inside the 3×3 frame around it and **1** touching the frame. The cue giver scores **1** for every token inside the frame
- The results image shows every token, the scoring frame and the running totals, then the next cue giver takes a turn

**Features:**
- 🖼️ Generated board, card and results images, with players' profile pictures as tokens
- 🏆 Session modes: Everyone gives X clues, First to X points, and Endless
- 🔄 Auto-advance to the next turn (on by default, can be switched off)
- ⏩ The host can lock in the remaining tokens if someone is away
- 📊 Stats: total score, bullseyes and turns as cue giver
- 👥 Supports 2-10 players

### Articulate 🗣️

The fast-talking team describing game, played over **voice chat**: describe as many words as you can before the timer runs out, and race your team around the board.

**How to Play:**
- Use `/articulate start` in any channel to open a public game thread, and `/articulate end` inside that thread to end it early
- The host picks the number of teams (2–4) and how they're made: **random**, **pick your team**, a **captains' draft**, or **keep** the last game's teams. The host also sets the voice channel, timer (30s official, or 45/60s) and the single-describer variation
- On your turn, your describer opens their private panel, presses **Start**, and describes words from your square's category (Object, Nature, Action, World, Person, Random) while your team shouts guesses in voice. They press **Got it** for each correct guess, and may pass once per turn
- Each correct guess moves your team one square. Teams of three or more have two describers, who see the same card
- No saying the word or any part of it, no "sounds like" or "rhymes with", and no letter clues. Any player on another team can call a **Foul**, which forfeits the turn
- Land on a **Spin** square (Action or Random) to spin for a bonus: move forward, or send another team back
- Land on a **♠ Control** square and your describer describes a ♠ word to **every** team; the first team to shout it takes the next turn
- Reach the finish and win a ♠ Control round to win the game. Lose it, and you try again on your next turn

**Features:**
- 🎡 Generated board image with every team's piece, plus the spinner
- 🔊 Shows who isn't in the voice channel when their team's turn starts
- 📚 Over 1,000 original words, written with UK players in mind
- 📊 Stats: games won, cards described and fouls
- 👥 4-20 players

## 🎉 Additional Features

### Birthday Announcements 🎂

Never forget a friend's birthday again! The bot can automatically announce birthdays in your server with fun messages.

**Commands:**
- `/birthday set <date>` - Set your birthday (format: dd/mm or dd/mm/yyyy)
- `/birthday list` - See the next 3 upcoming birthdays
- `/birthday list all:True` - View all registered birthdays
- `/birthday delete` - Remove your birthday

**Admin Commands** (`/birthday-admin`, only shown to members with **Manage Server**):
- `/birthday-admin start [channel]` - Enable automatic birthday announcements
- `/birthday-admin stop` - Disable announcements
- `/birthday-admin setchannel <channel>` - Choose where announcements appear
- `/birthday-admin settime <hour> <timezone>` - Choose when announcements go out (hour 0-23 in your server's time zone)
- `/birthday-admin resend` - Re-send today's birthday messages

Announcements go out once a day at the server's chosen hour in its time zone (default: midnight UTC), and "today" means the date in that time zone, so a server set to `America/New_York` at 9 gets its birthdays at 9 am New York time on the day itself. The time can also be changed in the dashboard's Birthdays card; both edit the same setting. Server admins can change who sees `/birthday-admin` under Server Settings → Integrations; the bot still checks for Manage Server.

### Stats & Leaderboards 🏆

Every game keeps player stats per server.

**Commands:**
- `/stats` - Your stats for every game you've played (only you see the reply)
- `/stats game:<game> user:<user>` - One game's stats, or another player's
- `/leaderboard game:<game>` - The server's top 10 for a game, plus your own rank if you're further down

The results screens of Werewords, Wavelength, Hues & Clues and Articulate also have a **🏆 Leaderboard** button.

### Hosts & Stalled Games 👑

- Moderators with **Manage Threads** can use any game's host controls.
- If the host has been inactive for two minutes (or has left), any player who presses a host-only button is offered **Take over as host**.
- The host can skip a player who has gone quiet: the Clue Giver in Wavelength, the current turn in No More Jockeys and Articulate, and the cue giver in Hues & Clues.

## 🎮 Getting Started

1. **Invite the bot** to your Discord server
2. **Grant permissions:**
   - Create Public Threads
   - Send Messages in Threads
   - Manage Threads
   - Manage Server (optional: lets welcome messages say whose invite link a new member used)
3. **Start playing!** Use `/werewords start`, `/wavelength start`, `/nmj start`, `/huesclues start` or `/articulate start` in any channel to begin
4. **New to a game?** Use `/help` for the list of games and commands, `/help game:<name>` for a game's rules, or press **📖 How to play** in any game lobby

## 🧪 Running the Tests

```bash
npm test
```

The suite uses Node's built-in test runner, so there is nothing extra to install. It plays each game through its real command and button handlers with fake Discord objects, and checks crash recovery and database upgrades. It never connects to Discord, and each test file uses its own temporary database, so your `data/` folder is never touched.

GitHub runs the same suite on Node 20 and 22 for every pull request and every push to `main` (see `.github/workflows/test.yml`).

## 🧩 Adding a Game

Each game is a folder under `src/games/`, and the bot picks up new folders automatically. Copy `src/games/_template/` (a small working game) and follow [docs/adding-a-game.md](docs/adding-a-game.md).

## 🎯 Game Tips

**For Werewords:**
- Players can strategically use their response tokens to guide the guesser
- The Seer should be subtle - revealing yourself too early might help the Werewolves!
- Werewolves should participate naturally to avoid suspicion
- Use "So Close" and "Way Off" tokens wisely - they're limited!

**For Wavelength:**
- Clue Givers: Be creative but not too obscure!
- Guessers: Discuss and coordinate before locking in your guess
- Remember: It's not just about being right, it's about being close!
- Try different game modes to keep things fresh

**For Birthday Celebrations:**
- Set up announcements early so you never miss a celebration
- The bot posts automatically at midnight UTC unless you pick another time with `/birthday-admin settime` (or the dashboard)
- Fun, random messages keep each birthday announcement unique!

## 🛠️ Features Overview

- ✨ Thread-based games for organized play
- 💾 Persistent game state (survives bot restarts)
- 🔄 Session support for marathon game nights
- 📊 Statistics tracking and game history
- 🎨 Rich embeds and interactive buttons
- 🎂 Automated birthday celebration system

## 📝 Note

Each game runs in its own thread to keep your channels clean and conversations organized. Players are automatically added to the thread when they join a game!

---

Ready to play? Start with `/werewords start`, `/wavelength start`, `/nmj start`, `/huesclues start` or `/articulate start` and let the games begin, or use `/help` to see what each game is about! 🎉
