<div align="center">

<img src="docs/readme/icon.png" width="112" alt="Vibemon icon: a black pixel slime on a butter-yellow tile">

# Vibemon

### You ship. Vibemon drafts the post.

An open-source board and menu bar app for people who build with **Claude Code** and **Codex**.<br>
It shows which session is waiting for you, has your own AI turn the week's work into<br>
**X** and **Threads** drafts, and lets you add any box you can describe in a sentence.

<p>
<img src="https://img.shields.io/badge/macOS_13%2B-211E19?style=for-the-badge" alt="macOS 13 or later">
<img src="https://img.shields.io/badge/Windows_10_%C2%B7_11-211E19?style=for-the-badge" alt="Windows 10 and 11">
<img src="https://img.shields.io/badge/Claude_Code_%C2%B7_Codex-211E19?style=for-the-badge" alt="Works with Claude Code and Codex">
<img src="https://img.shields.io/badge/X_%C2%B7_Threads-211E19?style=for-the-badge" alt="Drafts for X and Threads">
<br>
<img src="https://img.shields.io/badge/written_by_your_own_AI-FFDA61?style=for-the-badge" alt="Written by your own Claude Code or Codex">
<img src="https://img.shields.io/badge/nothing_posts_without_you-FFDA61?style=for-the-badge" alt="Nothing is posted without you">
<img src="https://img.shields.io/badge/Apache--2.0-FFDA61?style=for-the-badge" alt="Open source under the Apache License 2.0">
</p>

**[Download](https://updates.vibemon.dev)** · [Release notes](https://github.com/Streamize-llc/vibemon-desktop-releases/releases) · [How it works](#how-it-knows-you-shipped) · [Privacy](#privacy-at-a-glance) · [FAQ](#faq) · [한국어](docs/README.ko.md)

```sh
curl -fsSL https://vibemon.dev/desktop.sh | bash
```

<sub>macOS 13 or later. For Windows, use the download link above.</sub>

<br>

<img src="docs/readme/demo.png" width="100%" alt="An agent finishes a change in the terminal, the Vibemon slime in the menu bar turns yellow with a 1, the small window shows this week's post, the post opens in Threads, and the next step is to answer one person">

</div>

<br>

> [!NOTE]
> Get the current version for macOS and Windows at **[updates.vibemon.dev](https://updates.vibemon.dev)**. You sign in first, with Google or with the account you already use in the phone app. Signing in by itself reads nothing and sends nothing: you choose which projects to read, and each kind of sending is off until you turn it on.

## Why Vibemon

Building in public works, and it is the first thing to go when you are busy. You fixed three things this week and posted about none of them: writing the post takes longer than the fix, and by Friday you no longer remember what you did.

Your agents already wrote it all down. Vibemon has it read, tells you when there is something worth posting and has the draft ready.

- **Only what a stranger would read.** Something people can now do, a problem they have too, or a number that surprises. Moved buttons and tidied code are left out, and on a day with nothing it says so.
- **It starts from what happened.** Every draft names the work it was written from, and a number that is not in that work is thrown away. Change the tone or have it written again.
- **A little each week.** One post, one answer to somebody who has the problem, one look at the replies. Then the product is done for the week, and a quiet week is fine.
- **You stay in charge.** Nothing is posted without you. One click opens X or Threads with the text filled in, and you press Post there. Or connect your Threads account and post from the app, after you approve the text, the account and the time.
- **No new habit.** No hook to install and no prompt to remember. Keep coding the way you do.

## Your board

<img src="docs/readme/board.png" width="100%" alt="My board: this week's posts, a session waiting for approval, work time by project, a draft, the allowance left in Claude Code and Codex, and the steps to a launch">

The first screen is a board of boxes that you choose, and every number on it is counted on your computer.

- **Who is waiting for you.** The session that needs an approval, asked a question or finished while you were away, over every open Claude Code and Codex window.
- **Pick more from the market.** More than 25 boxes: unfinished work, work time by project, allowance left, a launch checklist, yesterday's stand-up note, a client invoice, a pixel office where your agents sit. Each opens as a full screen, and you see it with your own records before you add it.
- **Make your own.** Say what you want to see. Your Claude Code or Codex draws it, looks at the picture and fixes it. You can do it in the app, type `vibemon` and your wish in a terminal, or `/vibemon` in Claude Code and `$vibemon` in Codex. The drawing uses a made-up week, never your records, and a finished box runs in a closed frame without network access.
- **On your phone too.** Switch on sync for a project and its board, posts and waiting sessions show in the VibeMon app for iPhone and Android.

## You are not coding alone

<img src="docs/readme/near.png" width="100%" alt="Live coders: people who are coding now, with the city they chose to show, and a talk with one of them">

**Live coders**, in the menu on the left, shows who is coding right now. Wave at somebody, and once they wave back you can talk, on the computer or on the phone. You choose whether others see your city, only your country or nothing. Nobody ever sees a project, a session or any code.

## From session to post

Choose the projects you want to tell people about. The AI you chose reads each one's notes and writes what it is and who it is for, and you change what is off. Every product then has a page of its own with three things to do in a week:

1. **Post one thing.** The draft is waiting. Ask for a change in one line, or write your own.
2. **Answer one person.** Vibemon opens a search for people who have the problem. Paste what somebody wrote and it drafts an answer that does not name your product.
3. **Read the replies.** Go back to where you posted and answer who wrote back.

In the week you ship a version, the story is also told for the places you add: a blog, Show HN, Product Hunt, Indie Hackers and others, each in its own form.

Each draft comes with the reason someone would stop scrolling, the work it was written from and what picture to attach. Say no to one and that kind of story is not suggested again. You can also pick any piece of work yourself, or write your own post.

## How it knows you shipped

```mermaid
flowchart LR
    S["Claude Code and Codex<br/>session files"] --> R["Read only the<br/>folders you pick"]
    R --> M["Mask home paths,<br/>e-mails and keys"]
    M --> N{"Once a day, your own AI:<br/>would a stranger care?"}
    N -- yes --> D["X and Threads drafts<br/>and one notification"]
    N -- no --> Z["Nothing to post this week"]
    D --> P["Open in X or Threads,<br/>and say when it went up"]
```

1. **Pick folders.** On first run Vibemon lists folders that have recent Claude Code or Codex sessions. It reads the conversation only in the ones you select, and only reads.
2. **Mask.** Home-folder paths, e-mail addresses and anything shaped like a credential become `[hidden]` before a line is kept.
3. **Read the week.** After you agree, the Claude Code or Codex you choose reads your requests and the reported results of the last seven days, at most once a day and only when there is new work. It uses your own account and a little of its allowance.
4. **Pick and write.** It returns at most three ideas with both drafts, or none. Vibemon checks each against the records before showing it and sends one notification. A product that already has a post waiting or up this week is left alone.

## Features

<table>
<tr>
<td width="50%" valign="top">

### ✍️ X and Threads drafts from your sessions
Ready to post on X (280 characters) and Threads (500), with a suggestion for the picture. A title card or a before-and-after card can be saved as a PNG. Only text goes to the site's own compose page.

</td>
<td width="50%" valign="top">

### 🟡 A menu bar that tells you when to post
Press **⌘⇧Space** or **Ctrl+Shift+Space** for the small window. The waiting count includes sessions that need your response. Finished results appear separately. Select a session to copy its context, or copy a resume command when supported.

</td>
</tr>
<tr>
<td><img src="docs/readme/compose.png" alt="This week's post for one product, written from a coding session"></td>
<td><img src="docs/readme/menubar.png" alt="The yellow Vibemon slime with a 1 in the macOS menu bar, above the small window with this week's post"></td>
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
| **Sends** | Nothing about your work by default. The app signs you in, asks the update address whether a newer version exists and reports its own errors. **Open in X** and **Open in Threads** hand the draft text to your browser. Looking for ideas hands masked requests and results of the last seven days to your own Claude Code or Codex. That, sync to your phone, teams and posting from the app each send only after you turn them on. Plugins that show deploys or stars ask GitHub and Vercel through your own `gh` and `vercel`, only while you have one on a board or in a terminal. |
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

No. Nothing is posted without you. **Open in X** and **Open in Threads** open that site's own compose page in your browser with the text filled in, and you press Post there. If you connect your Threads account under **Social accounts**, you can also post or schedule from the app: for every post you approve the account, the text, the picture and the time. Connecting an X account is not open yet.
</details>

<details>
<summary><b>What counts as something worth posting?</b></summary>

Something people can do now that they could not before, a problem others have too and how it was solved, or a number or lesson that surprises someone outside. Tidying, internal pages, tests and commits are not. Some weeks have nothing, and Vibemon says so.
</details>

<details>
<summary><b>Will it nag me on every commit?</b></summary>

No. It looks at most once a day, stops once a product has its post for the week, and sends one notification only when it found something. You can turn the notification off in Settings, or pause Vibemon from the menu bar.
</details>

<details>
<summary><b>Could my code or a customer's data end up in a post?</b></summary>

Drafts are written from masked requests and results, never from source code, diffs or file contents. Masking catches home-folder paths, e-mail addresses and anything shaped like a key, but no filter catches everything, so read the draft before you post it. That is why nothing is posted without you.
</details>

<details>
<summary><b>Why not just ask Claude to write the post?</b></summary>

You can, and it is Claude or Codex that writes here too. Vibemon saves you from remembering to ask and from explaining the week: it brings the work of every session together, keeps what was already posted or turned down, and checks the numbers.
</details>

<details>
<summary><b>Does it use AI or my tokens?</b></summary>

Only after you agree. Then the Claude Code or Codex already on your computer reads the masked work of the last seven days, once a day at most. It runs under your own account, in an empty folder with tools turned off. Without it Vibemon still shows what is waiting for you and where each project left off, and you can write posts yourself. What it receives is listed in [PRIVACY.md](PRIVACY.md#ideas-and-drafts).
</details>

<details>
<summary><b>Will it change my Claude Code or Codex setup?</b></summary>

One thing: when the first setup is finished it adds one command, `/vibemon`, and one connection named `vibemon-plugin`, so you can make plugins from there. The switch **Use Vibemon in Claude Code or Codex** in the settings takes both out again, and they stay out. It adds no hooks and approves nothing on their behalf; it reads what they already write. Switch it off before you delete the app, or both stay behind. `claude mcp remove --scope user vibemon-plugin` or `codex mcp remove vibemon-plugin` removes the connection by hand.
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

Connecting an X account, and uploading a plugin to the market. Both appear in the app marked as not available and do nothing until they are ready.
</details>

## License

The code is open source under the [Apache License 2.0](https://github.com/Streamize-llc/vibemon/blob/main/LICENSE). The Vibemon name, the slime, the icons and the pictures are not part of it: see [what you may do with them](https://github.com/Streamize-llc/vibemon/blob/main/TRADEMARKS.md).

<div align="center">
<br>
<sub>Made by <a href="https://www.streamize.net">Streamize</a> · <a href="https://vibemon.dev">vibemon.dev</a></sub>
</div>
