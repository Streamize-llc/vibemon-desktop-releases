# What Vibemon reads, stores and sends

This describes the desktop client in this repository, version 0.10. You sign in with a Vibemon account before you use an official build; signing in by itself reads no records and sends none. It reads coding-session files that are already on your computer and keeps a masked summary of the projects you choose. Official builds check for updates and report errors as described under **What leaves the app**. Looking for ideas, account sync and publishing are each off until you turn them on.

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
| Token counts in today's records, for plugins that show money or memory | The same session files, only those of selected projects that changed since midnight, and the end of the files of open sessions | Only while such a plugin is on a board or shown in a terminal |
| Commits of the last eight days, for plugins that show changed lines | The Git history of the folders of selected projects, through your own `git`, without running anything a repository has set up | Only while such a plugin is on a board or shown in a terminal, checked every 30 seconds and counted again when the repository changed or after 15 minutes |

Money is what the tokens would cost at the public list price. It is worked out on your computer from a price list inside the app. From these records Vibemon takes only the model, the token counts, the number of web searches, the speed and the time of each answer, and which project it belongs to. From Git it takes only the number of lines and commits for each day, never code, commit messages or authors. Git also names the changed files; Vibemon looks at a name only to leave out files a program writes, such as lock files, and does not keep it. To leave out what other people made, it reads the email addresses Git has noted beside your own steps in that folder and hands them to your own `git` as a filter. They are not kept, shown or sent.

The files are opened read-only. Vibemon does not read Claude Code's or Codex's login files or tokens, does not change their settings or hooks, and does not approve anything on their behalf. It runs one of them only to write posts, after you agree, and to make an app when you press the button for it (see **Ideas and drafts**).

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
- a summary, ideas for posts with their drafts for X and Threads, the titles of ideas already suggested, your edits, your introduction of each product, its address, goal, tone, words to keep out and places to post, when you opened a post, said it went up and answered somebody, the last 80 posts that went out with their text, your notes and your corrections;
- the apps you made: what you said to make them, their looks, what you ticked and typed in them, their alerts, and the last 40 pieces of work they handed to a session with its state;
- your settings.

Before any text is kept or shown, paths under your home folder, e-mail addresses and credential-shaped strings are replaced with `[hidden]` or `[email]`. Source code, diffs, tool output, file contents and full transcripts are not kept. Masking follows patterns. It cannot know that a sentence is confidential, so read a draft before you copy it.

Summaries are produced by fixed rules on your computer. No model is called for them. They repeat sentences from the session and can be rough or wrong. Posts are written only by the Claude Code or Codex you choose, after you agree (see [Ideas and drafts](#ideas-and-drafts)). A summary keeps **The agent reported** apart from **Seen in the record**, and the **Not in the record** line says what the record does not show. A mark such as "Tests passed" or "Pushed" means that command is in the record and did not fail. It does not mean the work is right, and a push is not a deploy.

## Where it is kept

One encrypted SQLite file under the current user's local data folder, in `com.vibemon.crew/buddy`. The key is held by macOS Keychain or Windows user DPAPI. If the store cannot be opened, the app says so in the toolbar and keeps nothing for that run.

Summaries older than the period you choose (7, 30 or 90 days) are removed the next time sessions are read. At most 1,500 sessions are kept. While an app you made shows earlier days, one short line for each day is kept longer, up to a year: project names, times, the number of sessions and failed tests, and up to twelve session titles. You can turn that off in the settings of that app, and it goes when the app is deleted. Removing a project from the folder list deletes its summary, drafts, notes, corrections and those days. **Erase Vibemon data on this Mac** deletes the store. None of this touches the original session files, which belong to Claude Code and Codex.

Operating-system backups, file metadata and clipboard history are outside this encryption.

## What leaves the app

Official builds can check for updates and send diagnostic reports even before sign-in. The crate that reads sessions has no network client, the screens have no network permission, and a test fails the build if either changes.

### Error and crash reports

Official macOS and Windows builds send technical failures to VibeMon's error service at `events.streamize.net`. A report includes a random event ID, time, app version, operating system, CPU architecture, affected component and error category. It can include a server status code, numeric code location or native exception code. The receiving service sees the network connection.

Reports omit your account, project names, session text, prompts, drafts, file paths, command output, screenshots, raw error messages, access tokens and memory dumps. A private queue under `com.vibemon.crew/errors` allows retries after a crash or network failure. The app keeps up to 32 reports and discards reports older than seven days on its next check. You can remove the queue while the app is closed.

Debug builds, the demo, smoke tests, memory-only mode, command-line tools and builds without the distributor's error endpoint do not send reports.

### Update checks

A build from the release workflow asks one fixed address whether a newer version exists: a plain request for `latest.json`, with no cookies, account, identifier or query. It does this about every six hours and shortly after starting while **Settings → Update → Check and download automatically** is on (the default), and whenever you press **Check now**. With the setting off it makes no request on its own, except that a version already told it must update keeps checking until it has. The server sees your IP address and the request, as with any web page.

Whether this computer is offered a new version early is decided on the computer, from a random number stored in `update.json` beside the store. That file also keeps the last minimum version and which versions you have seen or put off. None of it is sent, and erasing your data draws a new number. Update packages come from the same address, and the app installs one only if it carries the release signature for exactly the announced version. Builds you make yourself have no update address and make no request.

### Ideas and drafts

Looking for ideas is off until you choose products on the marketing page and press **Start**. That page says what is handed over. **Look for a post once a day** in a product's settings stops it. While it is on, Vibemon starts the Claude Code or Codex you chose, at most once a day by itself and only when there is new finished work, and whenever you press **Look now**, **Read it now** or **Look at earlier work**. A product that already has a post waiting or up this week is not read again by itself. It starts that program from its usual install folder, in an empty temporary folder, with tools and your own settings turned off.

It hands over, only for the projects you chose for posts and introduced, and the folders you counted to them:

- up to 260 characters of each request you typed in the last seven days, or in the last 90 days when you press **Look at earlier work**, and up to 700 characters of what the tool reported back, at most 60,000 characters in all, with how many days ago it was and whether tests passed, a commit was made or a deploy ran;
- the introduction, goal, tone and words to keep out of each product and the titles of ideas already suggested;
- the tone you chose, your writing sample, the lines of your work type you confirmed, and each channel's purpose, audience, topics to prefer or avoid and the background you gave it.

It does not send files, source code, paths, branch names or session transcripts. Everything was masked before it was stored, as described above, and is not checked again by a person. The program sends that text to its own service, Anthropic for Claude Code or OpenAI for Codex, under the account you are signed in with, and that service's terms apply. It uses a little of that account's allowance. Nothing of this goes to a Vibemon server.

An answer is kept only if it names the records it was written from, uses no number that is not in them or in your introduction, and holds nothing that looks like a path, an address or a key.

A few other buttons use the same program, each only when you press it. **Change it** and **Rewrite** hand over the draft, the records behind it, your introduction, your tone and what you asked for. **Write an answer** hands over the post you pasted, your introduction, your writing sample and up to six recent requests; the pasted post is not kept. **Write for it** hands over the draft and the records behind it, to tell the same story for another place. **Write a post from this** hands over the one request you chose. **Start** and **Write it with AI**, beside a product's introduction, read what that product's folders say about it: the start of the README, `PRD.md` and `CLAUDE.md` or `AGENTS.md`, the description in `package.json`, and the title and description of `index.html`. It hands over that text, masked and at most 24,000 characters, with the titles of recent work. It reads no code, and nothing is kept until you save it or agree.

### Apps you make

**Make your own** starts the Claude Code or Codex account you picked, only when you press the button, in the same way as above: an empty temporary folder and no tools. It hands over what you said about this app, the app as it is now, the names of its alerts and of the fields it keeps, and the part you pointed at. It does not hand over your projects, sessions or what you typed in the app. When the app's own check finds something cut off or too small, it hands that back to be repaired, at most twice, with the words that stand at that place, which can be a session's title. An app runs in a closed frame without network access and gets the facts it shows from Vibemon.

You can also make one from inside your own Claude Code or Codex. **Use Vibemon in Claude Code or Codex** in the settings comes switched on. When the first setup is finished, or after an update once you have read what is new, it adds one command (`/vibemon`, or `$vibemon` in Codex) and one connection named `vibemon-plugin` to the settings of each of those tools on this computer. It takes both out again when you switch it off or erase your data, and once switched off it stays off. Deleting the app does not remove them, so switch it off first. A command file of your own with that name is left alone. `/vibemon handoff` is answered by that session itself and sends nothing to this app. Until you type the command, nothing is sent through it. When you type the command, that session gets the rules for drawing an app, an example page, a picture of a board and an example week, all of them made up. It sends back a page, and this app gives it photographs of that page drawn with the same made-up week, never with yours. When you ask it to change an app you made, it also gets the names of the apps you made and, of that one, its page, its alerts, your last four requests for it and the kind of each thing it keeps, never what is kept. The session talks to this app over a local connection that only your user on this computer can open. Vibemon sends none of this to a server; what the session itself sends to Anthropic or OpenAI is under your account there.

Work an app hands to a session is typed into that session through its own tool, after you saw who gets it and the exact words, or at once if you chose not to be asked for this app.

An app tells you something only after you allowed it for that app. With a Vibemon account the alert also goes to your own phone when **Phone** is on: the app's name and the words of the alert, and for those with a date the time, up to 60 ahead. The server removes a coming one when you turn it off, all of them when you sign out, and one it told about four days later.

### GitHub and Vercel

Plugins that show checks, deploys or stars ask GitHub and Vercel through the `gh` and `vercel` programs you installed and signed in to yourself. Vibemon starts them without a shell, only for projects you selected, at most every five minutes, and only while such a plugin is on a board or shown in a terminal. GitHub is asked by the owner and name of the repository, taken from the Git settings of the project, and about its checks only when it has a `.github/workflows` folder. Vercel is asked by the project and team id in the project's `.vercel` folder. Vibemon never reads the login files of these programs, and never sees or keeps your tokens. The programs use the sign-in they already have and may renew it, as they do whenever you run them. Vibemon never opens a sign-in page: when one is needed, the plugin says so. It keeps the name, the result and the time of the newest checks and deploys, and the number of stars of public repositories. Turn it off with **Ask GitHub and Vercel** in Settings, under Projects and records.

### Vibemon account

Only builds made with Vibemon's server address can sign in. **Vibemon account** opens Google sign-in in your browser and receives the result on a one-time local address (`127.0.0.1`). With **Continue with Apple** no page is opened: the app asks the Vibemon server for six digits and shows them, you type them in the Vibemon app on a phone that is already signed in, and the phone asks you before it lets this computer in. For that the app sends whether this is a Mac or a PC and a fingerprint of a random secret it keeps; the server also keeps a scrambled form of your network address, to stop anyone from asking for numbers over and over, and clears such requests after a day. The number works once, for five minutes. The session is kept in its own encrypted record in the store above. It is left out of exports and diagnostic files, and erasing your data or signing out removes it. Signing in registers this computer as "Mac" or "PC", never its own name.

While you are signed in and collection is not paused, the projects you set to sync (off by default for each project) are uploaded to the Vibemon server when they change and at least every five minutes. An upload holds, for at most 50 projects: the masked name, title, state, summary, **Not in the record** and next-step lines, branch name, counts, the last 30 work entries (masked title and report text), and drafts that pass the masking check. Folder paths, notes, corrections and session transcripts are not uploaded. Signing out removes this computer from the server.

While you are signed in and at least one project is set to sync, what is open now is sent as well, so that your phone can show it and tell you once when a session has been stopped for you for over a minute. For an open session in a project set to sync it sends the masked title, the tool, the state (working, needs approval, asked a question, stopped, finished, running in the background), when that state began, whether it was seen directly or read from the record, whether its terminal has taken input since, and whether a script started it. Every other open session, in a project that does not sync or in a folder you did not select, is sent only as part of three numbers: how many wait, how many work, and how many have sat open for over a day. Nothing that was asked or answered is sent, nor what an approval is for. It goes out when something changes and otherwise every two to five minutes. The server keeps only the latest message from this computer and removes it when you sign out. While collection is paused, or once no project syncs any more, one message says the app stopped looking and nothing follows it. The app first asks the server whether it takes these messages; if it does not, nothing is sent and the question is asked again an hour later. The notification on your phone names the project and the kind of wait (an approval, a question, a stop), never a session's title or text, and the phone app's notification settings turn it off.

With the same two conditions, a still picture of each tile on **My board** is sent so that your phone can show the board. A picture is the shown text and shapes without scripts, counted again from the projects set to sync only; a tile that reads one project that does not sync is left out. What you typed or ticked in a plugin, such as a list of things to do, is in its picture when it shows there. The name and line of your work type, your writing sample line, and each connected social account's stated purpose, audience and number of chosen projects go with it. It is sent when something on the board changed, at most every four minutes and once right after you change the board. The server keeps only the latest pictures from this computer and removes them when you sign out. When no project is set to sync any more, or you turn the last one off, one empty message clears them.

With the same two conditions, an app you made yourself is sent as well when it is on **My board** and has a big view, so that it opens full screen on your phone. That is its page as your coding tool drew it, its name, the colors of your theme, what it shows (counted again from the projects set to sync only, with the next step of each of those projects but without report texts, and with up to sixty earlier days when it shows those), what you ticked and typed in it, and the words and state of the last 40 pieces of work it handed to a session. What you typed in an app goes as you typed it: it is not masked. An app that shows your own requests to a coding tool is never sent, and neither are the conversation an app was made in and its earlier looks. It is sent when you change something in it, and when what it shows changed at most every ten minutes. What you change in it on the phone waits on the server until this computer has taken it, and is then removed there. **Open it on my phone** in the app's settings turns this off for one app. The server keeps only the latest version from this computer, for your own account and never for a team, and removes it when you turn that off, take the app off your board or sign out.

With the same two conditions, the week of each product you chose for posts is sent when its project is set to sync (**On my phone** in the product's settings is the same switch), so that your phone can show the post and what is left. It holds this week's post for Threads and X with its title, label, why it was picked and a picture idea, what the posts are for, why there is nothing to post when there is not, the name of a new release, the product's address, up to three search phrases, what you marked this week, which of the last weeks had a post, and the titles, places and times of the last six posts you marked as posted. A post that does not pass the masking check stays on this computer, and the phone says so. Your introduction, writing sample, words to keep out, other post ideas and answers are not sent. What you mark on the phone (opened, posted, answered, read, skipped) and a post you change there wait on the server until this computer takes them, and are then removed. The server keeps only the latest week from this computer and removes it when you turn the switch off or sign out.

When a plugin that shows money, changed lines, checks, deploys or stars is on your phone or on a team's board, only the rows of the projects that are synced or shared with that team go with it.

### SNS posting

**Social accounts** links an X or Threads account through Tellscene, a posting service run by the same company. You sign in to X or Threads in your browser. The account's token is stored at Tellscene. The Vibemon server and this app never receive it; they keep only the handle and the connection state.

A post is sent only after you open **Review before posting**, turn on the switch that says you reviewed the account, the text, the picture if there is one, and the time, and press **Approve and post** or **Approve and schedule**. The app then sends that text, the channel, a request id and an optional time to the Vibemon server, which passes them to Tellscene for posting. If the post has a title picture and the account takes pictures, **Review before posting** shows it and the app sends it too: the picture and one line of text that says what is on it (the project name and the draft title). The Vibemon server keeps the picture only until the post is out, refused or cancelled. A post you added no picture to sends none. A scheduled post can be cancelled until it goes out, and **Disconnect** cancels that account's scheduled posts.

One day and seven days after a post sent this way went up, the Vibemon server asks Tellscene once for its numbers (views, likes, replies, reposts, quotes and shares, as far as the network gives them), keeps them with the post and shows them to you. They are not read for posts you made on the network's own page.

**Open in Threads** and **Open in X** need no account. They open the service's own writing page in your browser with the text filled in, and you post it there. The other places open their own writing page, and the text goes to your clipboard. **Find someone** opens the place's own search page in your browser with the words shown on the button. For posts you make on those pages, Vibemon does not see what you find, whether a post went up or how it did; it only keeps what you tell it.

Other data leaves only when you act:

| Action | What is written |
| --- | --- |
| **Copy post**, **Copy summary**, **Copy settings** | The shown text, to the system clipboard. Other apps and clipboard sync can read it. |
| **Save PNG** | A card or cover image, to the file you pick. A card has counts only. A cover has the project name and draft title. |
| **Export summaries** | A JSON file with project names, summaries and counts. No paths, drafts, notes or session text. |
| **Export diagnostics file** | Version, platform and counts. No names, paths or text. |
| A notification | "This week's post for …" with the product name and the title of the draft, or the weekly reminder. With **Hide project names in notifications** on, neither. No session text. |
| A notification that a session waits | The project name and one of three fixed sentences (it needs your approval, it asked a question, it stopped until you look), once per wait after it has lasted a minute. With several at once, only how many. No session text. **Settings → Tell me when a session waits for me** turns it off. |

## What a team sees

If you create or join a team, the people in it see your name and, for each project you turn on for that team, its name, the titles of sessions that work or wait, how long they wait, and when the project last moved. For a product you tell people about, they also see one word for where it stands this week (a post is ready, one answer left, done), never the post, its title or its address. Every project starts off for every team. Turning one on also sets it to sync, because a team sees only what syncs. The team's board stores which plugins it shows; for a plugin you made it stores a still picture counted from the projects that team may see, with what you typed or ticked in it when it shows that, marked as yours. Turning a project off, leaving, or being removed takes your part away. Nobody in a team sees conversations, code, file names or your own board. Creating a team sends its name; joining sends the invite code. Until the Vibemon server offers teams, the app shows them as not connected and sends only the question whether they exist.

## What other coders see

**Live coders** lists people who code now, so that you can greet them and talk. Other people see you there only after you choose how to appear: with your city, with your country only, or not at all. The city is the one of the time zone you pick. Your location is never asked for.

While you appear, they see your name, that place, the coding tool you use and when it last worked. That time comes from the number of working sessions this computer already sends, or from the coding events of your account. They never see a project, a session, a file, a conversation with a tool or any code. If you do not appear and greet someone, that one person sees your name and your country.

Nobody can write to you before you greeted each other. What you write to someone goes to the Vibemon server, which keeps it so that both of you can read it, and to that person. It is not encrypted end to end. The server also keeps on which days both of you coded since you met, and shows that number to the two of you. A notice on a phone never holds what was written.

**Leave** ends a conversation for you. **Hide** makes the two of you invisible to each other. **Report** also hides, and keeps the last 20 messages of the person you reported for us to look at. The other one gets no notice of any of these; after you leave, they can write again only once you have both said hello again. The app asks the server for the list and for new messages while that page is open. So that the sidebar can show a new greeting, it also asks for the list once after it starts, and then about once a minute while others can see you or **Live coders** is on your board. It asks only while the window is visible. If you never chose to appear and the card is not on your board, it stops after that first time.

## What Claude can read

Nothing, until you connect it. **MCP connection** opens Claude in your browser; you add Vibemon there, sign in with your Vibemon account on vibemon.dev and agree. From then on, when you ask Claude about your work, Claude asks the Vibemon server and gets an answer from what this computer has already synced: which sessions wait for you and for how long, this week's post of a product and what was posted, what was done today, where it stands and the next step. That text goes to Anthropic, under the Claude account you connected, and its terms apply.

Every project starts off. Claude gets only the ones you turn on, while connecting or later on **MCP connection**, and for the rest no more than how many of their sessions wait, without a name. Turning one on also sets it to sync, because Claude reads only what syncs. It never gets conversations, code, folder paths or what an approval is for, and it can change nothing. The server writes down which app was told what kind of thing, how many, when, and the project's name if it was one, and removes that after 90 days. It does not receive or keep your question. **Disconnect Claude** ends the connection at once and leaves the projects you chose as they were; turning a project's sync off takes it back.

## What the terminal shows

Nothing, until you type `vibemon` there. **Use Vibemon in the terminal** in the settings comes switched on, and once switched off it stays off. When the first setup is finished, or after an update once you have read what is new, the app puts a command named `vibemon` in a folder where your terminals look for commands. The settings show which one. That is a folder of your user account, or on a Mac `/opt/homebrew/bin` or `/usr/local/bin` when you can write there without a password. If the app cannot tell which folders those are, it starts your login shell for up to four seconds to ask for that list, which runs your own shell startup files. It uses only the list of folders and does not keep it. It never changes your shell files; if a line is needed, it shows the line and you add it.

While the app is open, that command asks it over a private connection on this computer that only your user account can use. It gets the scripts of your dot plugins, what they keep, and the records they draw: project names, titles of sessions, next steps, times, limits, estimated cost, changed lines, checks, deploys and stars, and earlier days when a plugin you are looking at shows them. What you typed to your tools goes along only when a plugin you are looking at uses it. The connection does not leave this computer. What you change in the terminal is saved in the app like a change on your board, and syncs like one.

With a wish behind it, or as `vibemon new`, the command starts your own Claude Code or Codex in that terminal, under your account and in the folder you are in, and gives it the wish. To choose between them it looks for the command of Vibemon in their folders and at when each was last used; it does not read what you typed there. What the tool then does is up to you and its own settings.

Turning it off, or erasing everything, removes the command. So does uninstalling Vibemon on Windows. On a Mac, turn it off before you move the app to the Trash, or delete the command yourself. A file of that name that Vibemon did not make is never replaced or removed.

## Not in this build

Uploading a plugin to the market is shown as not connected. It does nothing, sends nothing, and stores no credentials. Without Vibemon's server address in the build, the account, sync, SNS posting, live coder and Claude features above are shown as not available and send nothing. A build you make from this source has no such address: it opens without signing in, never looks for updates, reports no errors and keeps everything on your computer.

The repository still contains the earlier engine (CLI probes, relay, service clients) as library code and bundled helper files. The app in this version does not start or call them.
