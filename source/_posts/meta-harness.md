---
title: "Meta-Harness: one group chat for all your coding agents"
date: 2026-12-11 12:00:00
layout: blog
description: "I built Meta-Harness, an open-source workspace where Codex, Claude Code and Antigravity work together: an orchestrator splits the task, agents edit in parallel Git worktrees, and you review one combined diff."
tags:
  - blog
  - meta-harness
  - coding agents
  - open source
---

I use several coding agents every day. Each one is good at something different, and each lives in its own terminal with its own context. I spent a lot of my time copying context from one to another and checking that their edits didn't collide.

So I built **[Meta-Harness](https://github.com/pan2013e/meta-harness)**: a local-first workspace where Codex, Claude Code and Antigravity share one group chat. You assign the work, the agents do it in parallel, and you review the result before any of it reaches your branch.

It's open source (MIT) and available today.

<!-- more -->

![An orchestrator proposes two parallel tasks, one for Codex and one for Claude, and waits for confirmation](/assets/blog/meta-harness/workspace-chat.webp)

## The idea

Treat agents like a small team, not a single chatbot.

You talk to them the way you'd talk to colleagues in a channel:

- `@codex explain how this project starts` asks one agent.
- `@codex @claude` asks both.
- **No handle at all** lets the session's orchestrator answer, or split the task and delegate it.

When the orchestrator wants to dispatch work, it shows you the plan first, and nothing runs until you confirm.

## What makes it different

**1. Parallel work without merge chaos.** In a Git project, every agent edits in its own **Git worktree**. Two agents can refactor the backend and build the dashboard at the same time without writing over each other's files.

**2. You stay the reviewer.** Agent work stays on the session's own branch until you promote it. **Review & Promote** shows the combined diff of the session. Inspect it file by file, then merge, squash, or take an unstaged patch. You choose what lands.

![Reviewing a session's combined changes before promoting them to main](/assets/blog/meta-harness/diff-review.webp)

**3. A shared whiteboard for humans and agents.** The **Sketchboard** is a canvas of notes, checklists, code references and diagrams that both you and the agents can read and edit. Plans become checklists with an owner on each item, and you can watch them get ticked off.

![A Sketchboard with status cards and a rollout checklist assigned to @claude and @codex](/assets/blog/meta-harness/sketchboard.webp)

**4. Memory that outlives the chat.** **Project Memory** keeps durable facts about your codebase and recalls them in later sessions, so you stop re-explaining the same conventions.

**5. Everything in one window.** It has a multi-tab terminal, file browsing and editing, sandboxed previews for HTML, code, images and PDFs, side chats, and **scheduled jobs** for recurring agent tasks. When an agent proposes a job, you approve it in the chat.

## Runs where you work

- **Desktop:** Windows (Microsoft Store) and Apple Silicon Mac.
- **Server:** a Docker image for Linux ARM64/AMD64. Open it from any browser, sign in with a passkey, and keep working from your phone.
- **Remote code:** beta support for SSH workspaces and on-demand virtual worktrees for large repositories.
- **GitHub:** sign in once, then clone any repository you have access to.

It speaks the **Agent Client Protocol (ACP)**, so it drives the harnesses you already use, with your own sign-ins. There is no new model to pay for and no middleman for your code.

## Built in the open

A few details I'm proud of:

- **Safety first.** Untrusted repositories can require approval for agent actions, and the web deployment's limits are documented in a published security audit.
- **Cost transparency.** A [token economics guide](https://github.com/pan2013e/meta-harness/blob/main/docs/TOKEN-ECONOMICS.md) breaks down where each agent turn's tokens go and how prompt caching changes the bill.
- **Agents build it too.** Much of its pull request history comes from Claude and Codex branches. The Blog and Projects sections of this website were also built in a Meta-Harness session.

## Try it

**GitHub:** [github.com/pan2013e/meta-harness](https://github.com/pan2013e/meta-harness)
**Releases:** [desktop builds and Docker images](https://github.com/pan2013e/meta-harness/releases)

Open a project, type `@codex @claude`, and give them something to do. If you try it, I'd love to hear what you use it for. Issues, ideas and stars are all welcome.
