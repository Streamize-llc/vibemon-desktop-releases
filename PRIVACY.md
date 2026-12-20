# What Vibemon reads, stores and sends

This describes the desktop client in this repository, version 0.2. It works without an account. It reads coding-session files that are already on your computer and keeps a masked summary of the projects you choose. It sends nothing to any service unless you turn on one of the features under **What leaves the app**: a coding tool that rewrites drafts, a Vibemon account, or SNS posting.

## What it reads

| Source | Where | When |
| --- | --- | --- |
| Claude Code session files | `projects` under each `.claude` folder in your home folder, or the folder named by `CLAUDE_CONFIG_DIR` | At launch, every 90 seconds while running, and when you choose **Read again now** |
| Codex session files and the session title index | `sessions` and `session_index.jsonl` under each `.codex` folder, or the folder named by `CODEX_HOME`. Records Codex has compressed (`.jsonl.zst`) are unpacked in memory | Same |
| Files of helper agents a Claude Code session started | The `subagents` folder beside that session's file | With the session |
| The end of recently changed session files, when a tool does not report its own state | The same files, only those of selected projects that changed in the last 35 minutes | The list every 20 seconds, the last rows of a file every 2 seconds while it keeps changing |
| Claude Code's own state file for each open session | `sessions/<process id>.json` under each `.claude` folder, and `jobs/*/state.json` for sessions it runs in the background | A file again only after it changed, checked every 2 seconds (background sessions every 10 seconds) |
| Whether those sessions still run, and when their terminal last took input | The system process list (`ps` on macOS and Linux, `tasklist` on Windows) for the process ids in those files, and the last-input time of the terminal each one runs in (macOS and Linux only) | Every 6 seconds while any session is open |
| Codex's list of open threads | The local socket Codex opens for its own apps, `app-server-control/app-server-control.sock` under each `.codex` folder | Every 4 seconds while the socket exists |

The files are opened read-only. Vibemon does not read Claude Code's or Codex's login files or tokens, does not change their settings or hooks, and does not approve anything on their behalf. It runs one of them only when you choose it to rewrite a draft (see **Draft rewriting**).

From the Codex socket it only asks for the list of threads and their state. It never starts, resumes or answers a thread, and it does not connect to the socket a Claude Code session opens for messages. The process list is asked only about the process ids found in the state files: whether each still runs, when it started (so that a reused id is not taken for the session) and which terminal it is in.

To list folders you might want to add, Vibemon looks at every session file's folder name, time and tool. It reads the conversation inside a file only when that file belongs to a project you selected. Turning a source off (Claude Code or Codex) stops reading it. **Pause collecting** stops all reading until you resume, including the state files, the process list and the socket.

### What is open now

The block **Waiting for you** lists the open sessions of the projects you selected: one that needs an approval, asked a question or stopped until you look, one whose turn ended and whose terminal has taken no input since, and those still working. Each line says how it is known. **Seen directly** means the tool reports it about an open session. **Read from the record** means it was taken from the last rows of a session file, and such a line is never counted as waiting. **Unknown** means neither says.

An open session in a folder you did not select is only counted. Its state file is read far enough to learn its folder and state, and the screen shows two numbers, how many wait and how many work. Its name, title and folder are not shown, kept or sent.

None of this is stored. It is held in memory, rebuilt on every look and gone when the app quits. It leaves the computer only while you are signed in and have set a project to sync, as **Vibemon account** below describes.

The menu bar mark bounces while a coding agent works in a selected project, faster when more of them do, hops once and looks up when a turn ends, stands still looking up while a session waits for you, and sleeps when nothing is running and no reply has waited for you in the last half hour. While sessions wait, the number beside the mark is how many. When a selected project has something worth posting (a session recorded a deploy or a push, or a commit after a test run) the slime turns yellow, hops once and shows beside it how many such drafts wait; on Windows a small spark marks it. Only a number shows in the menu bar, never a project name or any draft text. It is decided from the summary already kept, at most once every four hours for a project and once an hour overall, and a draft stops counting when you open it or after a day. From the end of a session file it reads only the kind of the last rows (a request, a tool call, a tool result, the end of a turn), keeps nothing and sends nothing. It stops with the rest of the reading when collection is paused, and it stands still when macOS Reduce Motion is on.

## What it keeps

For each selected project Vibemon keeps:

- the folder path and the name shown in the app;
- per session: tool, start and end time, branch name, counts of requests, edits and commands, whether a test, commit, push or deploy command ran without failing, whether the tests passed or failed, how long the agent worked (the turn times the tool recorded, by hour), whether a script rather than a person started it, how many helper agents it started, and whether its work was in the project it was started in;
- per request: up to 260 characters of what you asked and up to 900 characters of the tool's closing report, for at most 8 requests per session. Only requests a person typed are kept, not text a tool or a script put into the session;
- per session, up to 400 characters of the note the tool itself left about what comes next, when nothing was asked after it;
- a summary, drafts for X and Threads, your edits to those drafts, your notes and your corrections;
- your settings.

Before any text is kept or shown, paths under your home folder, e-mail addresses and credential-shaped strings are replaced with `[hidden]` or `[email]`. Source code, diffs, tool output, file contents and full transcripts are not kept. Masking follows patterns. It cannot know that a sentence is confidential, so read a draft before you copy it.

Summaries and drafts are produced by fixed rules on your computer. With the default setting no model is called. They repeat sentences from the session and can be rough or wrong. A summary keeps **The agent reported** apart from **Seen in the record**, and the **Not in the record** line says what the record does not show. A mark such as "Tests passed" or "Pushed" means that command is in the record and did not fail. It does not mean the work is right, and a push is not a deploy.

## Where it is kept

One encrypted SQLite file under the current user's local data folder, in `com.vibemon.crew/buddy`. The key is held by macOS Keychain or Windows user DPAPI. If the store cannot be opened, the app says so in the toolbar and keeps nothing for that run.

Summaries older than the period you choose (7, 30 or 90 days) are removed the next time sessions are read. At most 1,500 sessions are kept. Removing a project from the folder list deletes its summary, drafts, notes and corrections. **Erase Vibemon data on this Mac** deletes the store. None of this touches the original session files, which belong to Claude Code and Codex.

Operating-system backups, file metadata and clipboard history are outside this encryption.

## What leaves the app

With the default settings, nothing is sent over a network except update checks. The features below send data only after you turn them on. The crate that reads sessions has no network client, the screens have no network permission, and a test fails the build if either changes.

### Update checks

A build from the release workflow asks one fixed address whether a newer version exists: a plain request for `latest.json`, with no cookies, account, identifier or query. It does this about every six hours and shortly after starting while **Settings → Update → Check and download automatically** is on (the default), and whenever you press **Check now**. With the setting off it makes no request on its own, except that a version already told it must update keeps checking until it has. The server sees your IP address and the request, as with any web page.

Whether this computer is offered a new version early is decided on the computer, from a random number stored in `update.json` beside the store. That file also keeps the last minimum version. Neither is sent, and erasing your data draws a new number. Update packages come from the same address, and the app installs one only if it carries the release signature for exactly the announced version. Builds you make yourself have no update address and make no request.

### Draft rewriting

**Settings → Writing engine** is **Built-in rules** by default. If you choose Claude Code or Codex and press **Rewrite with …** on a draft, Vibemon starts that program from its usual install folder, in an empty temporary folder, with tools and your own settings turned off. It hands over the project's masked name, title, state, summary, **Not in the record** and next-step lines and up to 6 masked work entries. It does not send files, source code, paths or session transcripts. The program sends that text to its own service, Anthropic for Claude Code or OpenAI for Codex, under the account you are signed in with, and that service's terms apply. The answer is masked again and cut to the channel's length before it replaces the draft. The previous text can be restored with **Restore previous text**.

### Vibemon account

Only builds made with Vibemon's server address can sign in. **Vibemon account** opens Google or GitHub sign-in in your browser and receives the result on a one-time local address (`127.0.0.1`). The session is kept in its own encrypted record in the store above. It is left out of exports and diagnostic files, and erasing your data or signing out removes it. Signing in registers this computer as "Mac" or "PC", never its own name.

While you are signed in and collection is not paused, the projects you set to sync (off by default for each project) are uploaded to the Vibemon server when they change and at least every five minutes. An upload holds, for at most 50 projects: the masked name, title, state, summary, **Not in the record** and next-step lines, branch name, counts, the last 30 work entries (masked title and report text), and drafts that pass the masking check. Folder paths, notes, corrections and session transcripts are not uploaded. Signing out removes this computer from the server.

While you are signed in and at least one project is set to sync, what is open now is sent as well, so that your phone can show it and tell you once when a session has been stopped for you for over a minute. For an open session in a project set to sync it sends the masked title, the tool, the state (working, needs approval, asked a question, stopped, finished, running in the background), when that state began, whether it was seen directly or read from the record, whether its terminal has taken input since, and whether a script started it. Every other open session, in a project that does not sync or in a folder you did not select, is sent only as part of three numbers: how many wait, how many work, and how many have sat open for over a day. Nothing that was asked or answered is sent, nor what an approval is for. It goes out when something changes and otherwise every two to five minutes. The server keeps only the latest message from this computer and removes it when you sign out. While collection is paused, or once no project syncs any more, one message says the app stopped looking and nothing follows it. The app first asks the server whether it takes these messages; if it does not, nothing is sent and the question is asked again an hour later. The notification on your phone names the project and the kind of wait (an approval, a question, a stop), never a session's title or text, and the phone app's notification settings turn it off.

### SNS posting

**Social accounts** links an X or Threads account through Tellscene, a posting service run by the same company. You sign in to X or Threads in your browser. The account's token is stored at Tellscene. The Vibemon server and this app never receive it; they keep only the handle and the connection state.

A post is sent only after you open **Review before posting**, turn on **I'm ready to post this.** and press **Approve and post** or **Approve and schedule**. The app then sends that text, the channel, a request id and an optional time to the Vibemon server, which passes them to Tellscene for posting. Images are not posted. A scheduled post can be cancelled until it goes out, and **Disconnect** cancels that account's scheduled posts. **Open in Threads** and **Open in X** need no account. They open the service's own writing page in your browser with the text filled in, and you post it there.

Other data leaves only when you act:

| Action | What is written |
| --- | --- |
| **Copy post**, **Copy summary**, **Copy settings** | The shown text, to the system clipboard. Other apps and clipboard sync can read it. |
| **Save PNG** | A card or cover image, to the file you pick. A card has counts only. A cover has the project name and draft title. |
| **Export summaries** | A JSON file with project names, summaries and counts. No paths, drafts, notes or session text. |
| **Export diagnostics file** | Version, platform and counts. No names, paths or text. |
| A notification | "Something to post from …" with the project name and one of two fixed reasons (shipped, or done and tested), or the weekly reminder. No session text. |
| A notification that a session waits | The project name and one of three fixed sentences (it needs your approval, it asked a question, it stopped until you look), once per wait after it has lasted a minute. With several at once, only how many. No session text. **Settings → Tell me when a session waits for me** turns it off. |

## Not in this build

Team spaces, post statistics, image posts and an MCP server are shown as not connected. They do nothing, send nothing, and store no credentials. Without Vibemon's server address in the build, the account, sync and SNS posting features above are shown as not available and send nothing. The **Assistant preview** page shows what an assistant would receive for the scope you pick; it is a preview on your computer only.

The repository still contains the earlier engine (CLI probes, relay, service clients) as library code and bundled helper files. The app in this version does not start or call them.
