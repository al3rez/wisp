# Wisp

<p align="center">
  <img src="resources/wisp/wisp.svg" alt="Wisp logo" width="180">
</p>

<p align="center">
  A focused desktop workspace for local coding agents.<br>
  Claude Code and Codex CLI sessions in a single app.
</p>

<p align="center">
  <a href="https://github.com/al3rez/wisp/releases">Releases</a> ·
  <a href="#about">About</a> ·
  <a href="#building">Building</a> ·
  <a href="https://github.com/al3rez/wisp/issues">Issues</a>
</p>

## About

Wisp is a standalone desktop Agents workspace built from the Code - OSS source tree. It gives Claude Code and Codex CLI a dedicated desktop window while keeping the sessions, credentials, and subscriptions configured in those CLIs.

Wisp keeps the useful agent workflow in one place: conversation history, terminals, permissions, changesets, MCP servers, skills, plugins, and remote hosts over SSH.

Wisp does not require GitHub Copilot sign-in or a Copilot Pro subscription. Claude Code and Codex CLI remain separate products with their own authentication and terms.

## Install

Download the latest build from [Releases](https://github.com/al3rez/wisp/releases). Windows provides a user installer, Linux provides a `.deb` and portable archive, and macOS provides Intel and Apple Silicon `.dmg` and `.zip` builds.

The Windows and macOS builds are currently unsigned, so Windows SmartScreen or macOS Gatekeeper may show a warning on first launch.

## Building

Release artifacts are built automatically by GitHub Actions when a `v*` tag is pushed.

### Requirements

- Windows, macOS, or Linux
- Node.js 24.18 or newer
- Claude Code CLI for Claude sessions
- Codex CLI for Codex sessions

### Build and run

```bash
git clone https://github.com/al3rez/wisp.git
cd wisp
npm install
npm run agents-build
npm run wisp
```

The legacy `npm run agents` command remains available as an alias.

## Development

```bash
npm run typecheck-client
npm run agents-build
```

The desktop bundle is written to `out/`. Local runtime data is stored under `.build/` and is ignored by Git.

## Project Status

Wisp is an experimental personal distribution focused on local CLI agents. The agent-host integration and remote-host workflows are still evolving.

## License and Attribution

Wisp modifications are released under the MIT License. This repository contains substantial Code - OSS source code and retains the upstream copyright notices, `LICENSE.txt`, and `ThirdPartyNotices.txt` required by the included dependencies.

Wisp is an independent distribution and is not Visual Studio Code, GitHub Copilot, Anthropic, or OpenAI.
