<div align="center">

<img src="docs/readme/icon.png" width="112" alt="Vibemon icon: a black pixel slime on a butter-yellow tile">

# Vibemon

### You build it. Vibemon gets it seen.

An open-source desktop app for people who build with **Claude Code** and **Codex**.<br>
Every Monday it proposes three things people would pass on. Your own AI makes the one you pick,<br>
as a video, a picture or cards, from your real product. You look at it and post it.

<p>
<img src="https://img.shields.io/badge/macOS_13%2B-211E19?style=for-the-badge" alt="macOS 13 or later">
<img src="https://img.shields.io/badge/Windows_10_%C2%B7_11-211E19?style=for-the-badge" alt="Windows 10 and 11">
<img src="https://img.shields.io/badge/Claude_Code_%C2%B7_Codex-211E19?style=for-the-badge" alt="Works with Claude Code and Codex">
<img src="https://img.shields.io/badge/video_%C2%B7_picture_%C2%B7_cards-211E19?style=for-the-badge" alt="Makes videos, pictures and cards">
<br>
<img src="https://img.shields.io/badge/made_by_your_own_AI-FFDA61?style=for-the-badge" alt="Made by your own Claude Code or Codex">
<img src="https://img.shields.io/badge/nothing_posts_without_you-FFDA61?style=for-the-badge" alt="Nothing is posted without you">
<img src="https://img.shields.io/badge/Apache--2.0-FFDA61?style=for-the-badge" alt="Open source under the Apache License 2.0">
</p>

**[Download](https://updates.vibemon.dev)** · [Release notes](https://github.com/Streamize-llc/vibemon-desktop-releases/releases) · [How it works](#how-it-works) · [Privacy](#privacy-at-a-glance) · [FAQ](#faq) · [한국어](docs/README.ko.md)

```sh
curl -fsSL https://vibemon.dev/desktop.sh | bash
```

<sub>macOS 13 or later. For Windows, use the download link above.</sub>

<br>

<img src="docs/readme/demo.png" width="100%" alt="Three proposals on Monday with their covers, one is chosen, the coding tool makes it, the finished video plays, the page for posting opens, and the results show what went far">

</div>

<br>

> [!NOTE]
> Get the current version for macOS and Windows at **[updates.vibemon.dev](https://updates.vibemon.dev)**. You sign in first, with Google or with the account you already use in the phone app. Signing in by itself reads nothing and sends nothing: you choose which projects to read, and each kind of sending is off until you turn it on.

## Why Vibemon

You can build a product in a weekend now. Getting one person to look at it is the hard part, and another "we shipped X" does not do it: people pass on what they enjoyed, not what you finished.

Vibemon turns what you build into that. Your product plays the part it is good at, and somebody who never heard of it watches to the end.

- **Three proposals every Monday.** Over all your products, each with its cover already made, who it is for and why they would send it to a friend. Take one, pass on the rest.
- **Made, not drafted.** Your own Claude Code or Codex films the real product, draws the charts and the words and puts a finished video, picture or set of cards together. It takes a while, and you keep working.
- **Nothing made up.** Every number on the screen names where it is from, or the piece cannot be finished. Screens of your product are filmed and never generated. A picture an image model drew says so.
- **It learns what goes far.** Say how many people a piece reached, and the next proposals lean on the forms that worked. One that failed twice is left out.
- **You stay in charge.** Watch it to the end, say in your own words what to change, and post it yourself. Nothing goes out without you.

## Your board

<img src="docs/readme/board.png" width="100%" alt="My board: this week's posts, a session waiting for approval, work time by project, a draft, the allowance left in Claude Code and Codex, and the steps to a launch">

**My board** is a page of boxes that you choose, and every number on it is counted on your computer.

- **Who is waiting for you.** The session that needs an approval, asked a question or finished while you were away, over every open Claude Code and Codex window.
- **Pick more from the market.** More than 25 boxes: unfinished work, work time by project, allowance left, a launch checklist, yesterday's stand-up note, a client invoice, a pixel office where your agents sit. Each opens as a full screen, and you see it with your own records before you add it.
- **Make your own.** Say what you want to see. Your Claude Code or Codex draws it, looks at the picture and fixes it. You can do it in the app, type `vibemon` and your wish in a terminal, or `/vibemon` in Claude Code and `$vibemon` in Codex. The drawing uses a made-up week, never your records, and a finished box runs in a closed frame without network access.
- **On your phone too.** Switch on sync for a project and its board, posts and waiting sessions show in the VibeMon app for iPhone and Android.

## You are not coding alone

<img src="docs/readme/near.png" width="100%" alt="Live coders: people who are coding now, with the city they chose to show, and a talk with one of them">

**Live coders**, in the menu on the left, shows who is coding right now. Wave at somebody, and once they wave back you can talk, on the computer or on the phone. You choose whether others see your city, only your country or nothing. Nobody ever sees a project, a session or any code.

## From your product to a post people pass on

<img src="docs/readme/content.png" width="100%" alt="The Content page: this week's three proposals with their covers, who each is for and why they would send it on">

1. **Choose your products.** The AI you chose reads each one's notes and writes what it is and who it is for. You change what is off.
2. **Pick one of three.** Eight forms, and each is something to do for whoever watches: pick one of two, guess what happens, find what is hidden, a surprising number, what if, before and after, a moment everybody knows, a thing to try tonight.
3. **Press Make it.** A session of your own coding tool opens in the product's folder and works there. You can look in at any time.
4. **Watch it, change it, post it.** "The question one second earlier." It makes another one. Then Vibemon saves the file, copies the words and opens Instagram, YouTube, TikTok, Threads or X for you.
5. **Say how it went.** Reach, plays and, above all, how many people came to your product go into next Monday. Each piece has an address of its own, so your site’s statistics can tell. New comments under your pieces come first.

You don't have to wait for Monday: type `/vibemon` in Claude Code or `$vibemon` in Codex and what you want to post.

Every product also has a page of its own for the rest of the week: a search for people who have the problem, and a draft of an answer that does not name your product. In the week you ship a version, the story is told for the places you add, such as a blog, Show HN, Product Hunt or Indie Hackers, each in its own form.

## How it works

```mermaid
flowchart LR
    S["Claude Code and Codex<br/>session files"] --> R["Read only the<br/>folders you pick"]
    R --> M["Mask home paths,<br/>e-mails and keys"]
    M --> N["Monday, your own AI:<br/>what would a stranger<br/>send to a friend?"]
    N --> O["Three proposals<br/>with covers"]
    O -- you pick --> K["Your coding tool films,<br/>draws and checks"]
    K --> P["You watch,<br/>change and post"]
    P -- how far it went --> N
```

1. **Pick folders.** On first run Vibemon lists folders that have recent Claude Code or Codex sessions. It reads the conversation only in the ones you select, and only reads.
2. **Mask.** Home-folder paths, e-mail addresses and anything shaped like a credential become `[hidden]` before a line is kept.
3. **Propose.** After you agree, the Claude Code or Codex you choose reads your requests and the reported results of the last seven days once a week, with the questions of people you answered and how far earlier pieces went, and how many people they brought.
4. **Make.** The session you start works with tools of this app: film the product, have a picture drawn, draw the piece, look at it, finish it. The filming and drawing happens on your computer, in the Chrome, Edge, Brave or Chromium you have, without a window and with an empty profile.

## Features

<table>
<tr>
<td width="50%" valign="top">

### ✍️ Text for X and Threads too
Some weeks a text is the better form. It comes ready for X (280 characters) and Threads (500), written from your work, with a title card you can save as a PNG. Change it in one line or write your own.

</td>
<td width="50%" valign="top">

### 🟡 A menu bar that tells you when something waits
Press **⌘⇧Space** or **Ctrl+Shift+Space** for the small window. The waiting count includes sessions that need your response. Finished results appear separately. Select a session to copy its context, or copy a resume command when supported.

</td>
</tr>
<tr>
<td><img src="docs/readme/compose.png" alt="This week's post for one product, written from a coding session"></td>
<td><img src="docs/readme/menubar.png" alt="The yellow Vibemon slime with a 1 in the macOS menu bar, above the small window with a session that waits and a finished video to watch"></td>
</tr>
<tr>
<td width="50%" valign="top">

### 🃏 A weekly card worth sharing
Your week in numbers, on a card you can post. It shows counts only. Your code, prompts and file names never appear on it.

</td>
<td width="50%" valign="top">

### 📋 Where every project left off
The handoff shows what the agent reported, what the command history confirms and what still needs checking. When the agent left no next step, Vibemon labels its own suggestion separately.

</td>
</tr>
<tr>
<td><img src="docs/readme/card.png" alt="Weekly card with this week's project and session counts"></td>
<td><img src="docs/readme/handoff.png" alt="Handoff for one project, built from its Claude Code sessions"></td>
</tr>
</table>

**Also included:** nine color palettes, activity counts and a weekly summary, notifications, launch at login, pause, keeping 7, 30 or 90 days, export and erase, and updates that install themselves.

## Privacy at a glance

| | |
| --- | --- |
| **Reads** | Claude Code and Codex session files, read-only, for the folders you choose, and the state those tools report about open sessions. Never their login files or tokens, never their settings or hooks. |
| **Keeps** | A masked summary in an encrypted store on this computer. No source code, diffs, tool output, file contents or full transcripts. |
| **Sends** | Nothing about your work by default. The app signs you in, asks the update address whether a newer version exists and reports its own errors. **Open in X** and **Open in Threads** hand the draft text to your browser. Looking for ideas hands masked requests and results of the last seven days to your own Claude Code or Codex. Making a piece starts a session of it in the product's folder. That, sync to your phone, teams and posting from the app each send only after you turn them on. Plugins that show deploys or stars ask GitHub and Vercel through your own `gh` and `vercel`, only while you have one on a board or in a terminal. |
| **Erases** | Remove a project and its summary goes with it. One button erases everything. The original session files are never touched. |

The full list is in [PRIVACY.md](PRIVACY.md).

## Install

| Platform | Package | Notes |
| --- | --- | --- |
| **macOS 13+** (Apple Silicon and Intel) | `.dmg` | Signed with Developer ID and notarized by Apple |
| **Windows 10 and 11** (x64) | `-setup.exe` | Installs for the current user, no admin rights. Windows may warn once: **More info → Run anyway** |

Get them from **[updates.vibemon.dev](https://updates.vibemon.dev)**. After that, Vibemon checks for a signed update about every six hours, downloads it in the background and installs it when you restart or quit. Updates can be turned off in **Settings → Update**.

On a Mac, `curl -fsSL https://vibemon.dev/desktop.sh | bash` does the same from the terminal. The [script](https://vibemon.dev/desktop.sh) picks the build for your chip, checks its SHA-256 and Developer ID signature, and puts it in Applications without asking for a password. At the end it asks whether to star this repository from every account in your own `gh`: Enter is yes, `n` is no.

## FAQ

<details>
<summary><b>Does it post by itself?</b></summary>

No. Nothing is posted without you. For a video or a picture, Vibemon saves the file, copies the words and opens the page for posting. **Open in X** and **Open in Threads** open that site's own compose page with the text filled in. You press Post there. If you connect your Threads account under **Social accounts**, you can also post or schedule texts from the app: for every post you approve the account, the text, the picture and the time. Connecting an X account is not open yet.
</details>

<details>
<summary><b>What counts as something worth posting?</b></summary>

Something a person who never heard of your product would stop for and send to a friend: a choice they want to make, an outcome they want to guess, a number that surprises, a thing they can try tonight. Your product is what it is made of, not what it talks about. Updates, tidying and feature lists are not. Some weeks have nothing, and Vibemon says so.
</details>

<details>
<summary><b>Will it nag me on every commit?</b></summary>

No. It looks once a week, for three proposals over all your products, and sends one notification when they are there and one when a piece is finished. You can turn the notification off in Settings, or pause Vibemon from the menu bar.
</details>

<details>
<summary><b>Could my code or a customer's data end up in a post?</b></summary>

Proposals and texts are written from masked requests and results, never from source code. A video is filmed from your product by a session of your own coding tool, with an empty browser that is signed in nowhere, and it is told to use made-up accounts. No filter catches everything, so watch it to the end before you post it. That is why nothing is posted without you.
</details>

<details>
<summary><b>Why not just ask Claude to make the video?</b></summary>

You can, and it is Claude or Codex that makes it here too. Vibemon gives it the hands for it: it films your product, draws page by page without opening a window, finds text that is too small or gone too soon, refuses a number nobody can explain, and puts the file together. It also remembers to propose, and which of your pieces went far.
</details>

<details>
<summary><b>Does it use AI or my tokens?</b></summary>

Only after you agree. Then the Claude Code or Codex already on your computer reads the masked work of the last seven days, once a week, in an empty folder with tools turned off. Making a piece is a normal session under your own account and uses its allowance like one. A drawn picture needs Codex, which has an image model built in. Without it Vibemon still shows what is waiting for you and where each project left off, and you can write posts yourself. What it receives is listed in [PRIVACY.md](PRIVACY.md#ideas-and-drafts).
</details>

<details>
<summary><b>Will it change my Claude Code or Codex setup?</b></summary>

One thing: when the first setup is finished it adds one command, `/vibemon`, and one connection named `vibemon-plugin`, so you can make content and plugins from there. The switch **Use Vibemon in Claude Code or Codex** in the settings takes both out again, and they stay out. It adds no hooks and approves nothing on their behalf; it reads what they already write. Switch it off before you delete the app, or both stay behind. `claude mcp remove --scope user vibemon-plugin` or `codex mcp remove vibemon-plugin` removes the connection by hand.
</details>

<details>
<summary><b>Where does Vibemon find my Claude Code and Codex sessions?</b></summary>

In the folders those tools already use: `~/.claude` and `~/.codex` (also `~/.claude-*`, `~/.codex-*` and `~/.config/claude`), or wherever `CLAUDE_CONFIG_DIR` and `CODEX_HOME` point. It reads conversations only in the project folders you pick.
</details>

<details>
<summary><b>Which languages does the app speak?</b></summary>

English and Korean. It follows your system language until you pick one in Settings. Drafts and handoffs are written in the app's language; what you and your agents said stays as it was written.
</details>

<details>
<summary><b>What is open source and what isn't?</b></summary>

The whole desktop app is, under the Apache License 2.0, at [Streamize-llc/vibemon](https://github.com/Streamize-llc/vibemon): how it reads sessions, what it masks, what it keeps and every request it sends. An app that reads your coding sessions should let you check that. The server behind accounts, sync, teams and live coders and the phone app are not in the repository. A build of your own runs without them. The name and the slime are kept for the official app.
</details>

<details>
<summary><b>What is not finished yet?</b></summary>

Posting a video or a picture of a piece from inside the app: for now you post it on the network's own page. Connecting an X account, and uploading a plugin to the market, are marked as not available and do nothing until they are ready.
</details>

## License

The code is open source under the [Apache License 2.0](https://github.com/Streamize-llc/vibemon/blob/main/LICENSE). The Vibemon name, the slime, the icons and the pictures are not part of it: see [what you may do with them](https://github.com/Streamize-llc/vibemon/blob/main/TRADEMARKS.md).

<div align="center">
<br>
<sub>Made by <a href="https://www.streamize.net">Streamize</a> · <a href="https://vibemon.dev">vibemon.dev</a></sub>
</div>
