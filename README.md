# Wisp

<p align="center">
  <img src="resources/wisp/wisp.svg" alt="Wisp" width="160">
</p>

<p align="center">A standalone desktop workspace for Claude Code and Codex CLI agents.</p>

Wisp is an open-source, agents-first desktop application based on the Code - OSS source tree. It keeps the useful Agents window experience while running native Claude Code and Codex CLI sessions with the credentials and subscriptions already configured in those CLIs.

## What Wisp Does

- Creates and resumes Claude Code sessions without requiring GitHub Copilot sign-in.
- Creates and resumes Codex CLI sessions through the native Codex app-server.
- Shows agent history, changesets, terminals, permissions, MCP servers, skills, and plugins in one workspace.
- Supports remote agent hosts over SSH.
- Uses the existing Claude Code and Codex CLI configuration on the machine.
- Keeps optional MCP integrations from taking down an entire chat when one server is unavailable.

Wisp does not provide Claude or Codex accounts. Install and authenticate the CLIs separately, then Wisp uses their local authentication.

## Requirements

- Windows, macOS, or Linux
- Node.js 24.18 or newer
- A working Claude Code CLI installation for Claude sessions
- A working Codex CLI installation for Codex sessions

## Run From Source

```bash
git clone https://github.com/al3rez/wisp.git
cd wisp
npm install
npm run agents-build
npm run wisp
```

The legacy `npm run agents` command remains available as an alias.

On Windows, Wisp can also be launched directly with:

```powershell
npm run wisp
```

## Authentication

Wisp uses the native CLI authentication flows:

- Claude sessions use the credentials configured by Claude Code.
- Codex sessions use the credentials and configuration configured by Codex CLI.
- GitHub Copilot Pro is not required for the standalone Wisp Agents window.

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

Wisp is an independent distribution and is not Visual Studio Code, GitHub Copilot, Anthropic, or OpenAI. Claude Code and Codex CLI are separate products with their own terms and authentication requirements.
