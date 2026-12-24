# Portfolio website: rules for every AI

Andrew's personal portfolio about his professional life and projects. A static site on GitHub Pages: https://andrewmmless.github.io/

<!-- standard-files:start. Same text in every project. Change it in the brain repo's template/AGENTS.md first. -->
## Project files

| File | What goes in it | When to update it |
|---|---|---|
| `README.md` | For people: what this is and how to run it | When either changes |
| `AGENTS.md` | Rules, commands and layout for every AI | When Andrew sets a lasting rule or a command changes |
| `CLAUDE.md` | Loads `AGENTS.md`, plus Claude-only notes | Rarely |
| `QUEUE.md` | Only what is still open | Before starting a request, and when finishing or stopping |
| `LOG.md` | What was done and by which AI, newest first | With every finished piece of work |
| `DECISIONS.md` | Lasting choices and why, newest first | When Andrew makes a choice that affects later work |
| `docs/` | Long designs and plans | Only when something won't fit above |

Put each fact in one file. Don't create other handoff, roadmap, checkpoint or to-do files.

## Queue and log

1. **Starting:** pull, then read `QUEUE.md` and the newest few entries in `LOG.md`. If they disagree with the code, trust
   the code and fix the note.
2. **When Andrew asks for something, or mentions an idea or bug for later:** add it to `QUEUE.md` before starting, in
   their words, one item per request. Quick questions don't need an item.
3. **While working:** move the item to "In progress" with the AI and branch. If a new request arrives, queue it too;
   don't drop the old one.
4. **Finished and checked:** add a `LOG.md` entry and remove the item, in the same commit as the work. If only Andrew
   can check it, move it to "Waiting on Andrew" instead.
5. **Stopping early, or Andrew says "handoff":** write on the item what works, what's left and what already failed. Then
   commit and push.
6. **Never remove an unfinished item** unless Andrew says to drop it. End your reply with what is still open from the
   request.

Never put passwords or keys in these files. If the repo is public, keep personal details out too.

## If the brain repo isn't available
Skip this section if the `brain` repo is open in the chat.
- Keep replies short and plain. Search before opening files, and don't reread unchanged ones.
- Test before saying something works. Say what wasn't done.
- **"start":** read the queue and newest 3 log entries, check other branches for unfinished work, then recommend one next step
  and wait for an OK.
- **"handoff" or "close chat":** save open work to the queue and finished work to the log, push to a branch, then say what
  exists only in this chat.
- Push without asking, including to a live `main`, once it's tested. Ask first only if it could seriously break things (lost
  data or saves, database changes, broken login or app, anything hard to undo). Still ask before deleting anything.
<!-- standard-files:end -->

## Commands
- Run: `python3 -m http.server 8000`, then open http://localhost:8000. No build step or packages.

## Project rules
- `main` is the live site. Notes-only changes go to a work branch.
- The repo and every file in it are public. No personal details beyond what Andrew chose to show on the site.
- State only what Andrew confirmed. Don't invent jobs, skills, specs or dates.
- Layout, image sources and content notes are in `README.md`.
