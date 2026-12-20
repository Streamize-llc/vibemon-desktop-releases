<div align="center">

<img src="docs/readme/icon.png" width="112" alt="Vibemon icon: a black pixel slime on a butter-yellow tile">

# Vibemon

### You ship. Vibemon drafts the post.

A menu bar app for indie developers who build in public with **Claude Code** and **Codex**.<br>
It reads the sessions already on your computer, notices when you ship something<br>
and has an **X** and **Threads** draft waiting. Read it, open X or Threads, press Post.

<p>
<img src="https://img.shields.io/badge/macOS_13%2B-211E19?style=for-the-badge" alt="macOS 13 or later">
<img src="https://img.shields.io/badge/Windows_10_%C2%B7_11-211E19?style=for-the-badge" alt="Windows 10 and 11">
<img src="https://img.shields.io/badge/Claude_Code_%C2%B7_Codex-211E19?style=for-the-badge" alt="Works with Claude Code and Codex">
<img src="https://img.shields.io/badge/X_%C2%B7_Threads-211E19?style=for-the-badge" alt="Drafts for X and Threads">
<br>
<img src="https://img.shields.io/badge/drafts_made_on_your_computer-FFDA61?style=for-the-badge" alt="Drafts are made on your computer">
<img src="https://img.shields.io/badge/nothing_posts_without_you-FFDA61?style=for-the-badge" alt="Nothing is posted without you">
<img src="https://img.shields.io/badge/no_account_%C2%B7_no_hooks-FFDA61?style=for-the-badge" alt="No account and no hooks">
</p>

**[Watch for the first build](https://github.com/Streamize-llc/vibemon-desktop-releases)** · [Downloads](https://updates.vibemon.dev) · [How it works](#how-it-knows-you-shipped) · [Privacy](#privacy-at-a-glance) · [FAQ](#faq) · [한국어](docs/README.ko.md)

<br>

<img src="docs/readme/demo.png" width="100%" alt="An agent pushes a change in the terminal, the Vibemon slime in the menu bar turns yellow with a 1, the menu bar window shows the post draft, and the draft opens in X">

</div>

<br>

> [!NOTE]
> Vibemon 0.2 is in private testing. Signed builds for macOS and Windows will be listed at **[updates.vibemon.dev](https://updates.vibemon.dev)**. To hear when the first one is out, open the [releases repository](https://github.com/Streamize-llc/vibemon-desktop-releases) and choose **Watch → Custom → Releases**.

## Why Vibemon

Building in public works, and it is the first thing to go when you are busy. You fixed three things this week and posted about none of them: writing the post takes longer than the fix, and by Friday you no longer remember what you did.

Your agents already wrote it all down. Vibemon reads it, tells you when there is something worth posting and has the draft ready.

- **It knows when.** A deploy, a push, a commit after a test run: the slime in your menu bar turns yellow and counts the drafts waiting for you.
- **It starts from what happened.** Drafts come from your sessions, not from a blank page. Change the tone, or let your own Claude Code or Codex rewrite it.
- **You stay in charge.** Nothing is posted without you. One click opens X or Threads with the text filled in, and you press Post there.
- **No new habit.** No plugin, no hook, no prompt to remember. Keep coding the way you do.

## From session to post

For the invented project in the demo, this is the X draft Vibemon wrote with the default settings, from fixed rules on the computer and no model:

> Cut render time.
>
> Frames that were already converted are now reused. One video went from 100 seconds to 57.
>
> Videos of other lengths are not verified yet.

It is plain on purpose: it says what the session shows, and what it does not. To make it sound more like you, switch to another tone (**Everyday · Short · Dev log**) or hand it to the Claude Code or Codex already on your computer for a rewrite. Either way you read it before anyone else does.

## How it knows you shipped

```mermaid
flowchart LR
    S["Claude Code and Codex<br/>session files"] --> R["Read only the<br/>folders you pick"]
    R --> M["Mask home paths,<br/>e-mails and keys"]
    M --> D["X and Threads drafts<br/>for fresh work"]
    M --> N{"Shipped, or<br/>done and tested?"}
    N -- yes --> Y["Yellow slime<br/>and one notification"]
    Y --> D
    D --> P["Open in X or Threads,<br/>or copy"]
```

1. **Pick folders.** On first run Vibemon lists folders that have recent Claude Code or Codex sessions. It reads the conversation only in the ones you select, and only reads.
2. **Mask.** Home-folder paths, e-mail addresses and anything shaped like a credential become `[hidden]` before a line is kept.
3. **Draft.** Every project with fresh work gets an X draft and a Threads draft, written by fixed rules on your computer.
4. **Speak up only for news.** When a session shows a deploy, a store build or a `git push`, or a commit made within six hours of a test run, the slime turns yellow, the number of waiting drafts appears beside it, and one notification says *Something to post from framekit*. That happens at most once per project every four hours and once an hour overall. The signal clears when you open the draft and expires after a day.

## Features

<table>
<tr>
<td width="50%" valign="top">

### ✍️ X and Threads drafts from your sessions
Every project with fresh work becomes a suggestion, with a draft sized for X (280 characters) and one for Threads (500). Switch between **three tones** with undo, add a cover image, then copy it or open X or Threads with the text filled in.

</td>
<td width="50%" valign="top">

### 🟡 A menu bar that tells you when to post
The slime bounces while your agents work, sleeps when they rest and turns yellow when something is worth posting, with the count beside it (on Windows, a spark instead of the number). Press **⌘⇧Space** or **Ctrl+Shift+Space** for the small window. It opens on **what is waiting for you**: a session that needs your approval, one that asked a question, one that finished while you were elsewhere. Today's pick is below it.

</td>
</tr>
<tr>
<td><img src="docs/readme/compose.png" alt="Post draft from a coding session, with three tones to pick from"></td>
<td><img src="docs/readme/menubar.png" alt="The yellow Vibemon slime with a 1 in the macOS menu bar, above the small window with today's draft"></td>
</tr>
<tr>
<td width="50%" valign="top">

### 🃏 A weekly card worth sharing
Your week in numbers, on a card you can post. It shows counts only. Your code, prompts and file names never appear on it.

</td>
<td width="50%" valign="top">

### 📋 Where every project left off
The same sessions give each project a short handoff: **what the agent reported**, **what the record shows** (tests passed, committed, pushed), what it does not show and the next step, with the sessions behind each line. Useful when you come back tomorrow.

</td>
</tr>
<tr>
<td><img src="docs/readme/card.png" alt="Weekly card with this week's project and session counts"></td>
<td><img src="docs/readme/handoff.png" alt="Handoff for one project, built from its Claude Code sessions"></td>
</tr>
</table>

**Also in 0.2:** nine color palettes, activity counts and a weekly summary, notifications, launch at login, pause, keeping 7, 30 or 90 days, export and erase, and updates that install themselves.

## Privacy at a glance

| | |
| --- | --- |
| **Reads** | Claude Code and Codex session files, read-only, for the folders you choose, and the state those tools report about open sessions. Never their login files or tokens, never their settings or hooks. |
| **Keeps** | A masked summary in an encrypted store on this computer. No source code, diffs, tool output, file contents or full transcripts. |
| **Sends** | Nothing by default, except asking the update address whether a newer version exists. **Open in X** and **Open in Threads** hand the draft text to your browser. Rewriting a draft with your own Claude Code or Codex, a Vibemon account and posting from the app each send only after you turn them on. |
| **Erases** | Remove a project and its summary goes with it. One button erases everything. The original session files are never touched. |

The full list is in [PRIVACY.md](PRIVACY.md).

## Install

| Platform | Package | Notes |
| --- | --- | --- |
| **macOS 13+** (Apple Silicon and Intel) | `.dmg` | Signed with Developer ID and notarized by Apple |
| **Windows 10 and 11** (x64) | `-setup.exe` | Installs for the current user, no admin rights. Windows may warn once: **More info → Run anyway** |

Get them from **[updates.vibemon.dev](https://updates.vibemon.dev)** once the first public build is out. After that, Vibemon checks for a signed update about every six hours, downloads it in the background and installs it when you restart or quit. Updates can be turned off in **Settings → Update**.

## FAQ

<details>
<summary><b>Does it post by itself?</b></summary>

No. Nothing is posted without you. **Open in X** and **Open in Threads** open that site's own compose page in your browser with the text filled in, and you press Post there. Posting and scheduling from inside the app need a Vibemon account and are not publicly available yet.
</details>

<details>
<summary><b>What counts as something worth posting?</b></summary>

A deploy, a store build or a push in a session (`git push`, `vercel deploy`, `eas build`, `eas update`, `eas submit`, `supabase db push`, `supabase functions deploy`, `wrangler deploy`, `firebase deploy`, `fly deploy`), or a commit made within six hours of a test run in the same session. Editing alone never counts. Every project with fresh work still gets a draft; news only decides when Vibemon speaks up.
</details>

<details>
<summary><b>Will it nag me on every commit?</b></summary>

No. It speaks up at most once per project every four hours and once an hour overall, and an unopened signal expires after a day. You can turn the notification off in Settings and keep only the yellow slime, or pause Vibemon from the menu bar.
</details>

<details>
<summary><b>Could my code or a customer's data end up in a post?</b></summary>

Drafts are written from masked summaries, never from source code, diffs or file contents. Masking catches home-folder paths, e-mail addresses and anything shaped like a key, but no filter catches everything, so read the draft before you post it. That is why nothing is posted without you.
</details>

<details>
<summary><b>Why not just ask Claude to write the post?</b></summary>

You can. Vibemon saves you from stopping to explain what you did, and it notices the moment worth posting so you don't have to remember. If you want, it hands its draft to your own Claude Code or Codex for the rewrite.
</details>

<details>
<summary><b>Does it use AI or my tokens?</b></summary>

Not by default: drafts come from fixed rules on your computer. If you want, **Settings → Writing engine** can hand a draft to the Claude Code or Codex already on your computer for a rewrite. It runs under your own account, in an empty folder with tools turned off, and receives only the masked summary.
</details>

<details>
<summary><b>Will it change my Claude Code or Codex setup?</b></summary>

No. It adds no hooks, changes no settings and approves nothing on their behalf. It only reads what they already write.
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
<summary><b>Why isn't the source open?</b></summary>

Vibemon is a closed-source product. The macOS app is signed and notarized by Apple, every update is checked against Vibemon's signing key before it installs, everything the app reads, keeps and sends is listed in [PRIVACY.md](PRIVACY.md), and it adds nothing to the tools it reads.
</details>

<details>
<summary><b>What is not finished yet?</b></summary>

Posting and scheduling from inside the app, post statistics, accounts and sync, team spaces and an MCP server appear in the app marked as not connected. They do nothing until they are ready.
</details>

## License

All rights reserved. Vibemon is not open source.

<div align="center">
<br>
<sub>Made by <a href="https://www.streamize.net">Streamize</a> · <a href="https://vibemon.dev">vibemon.dev</a></sub>
</div>
