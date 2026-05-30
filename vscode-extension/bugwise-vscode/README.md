# BugWise VS Code Extension

Report bugs from VS Code directly to your deployed BugWise app.

## Features

- Submit a bug report from the command palette
- Include the active file, workspace, language, and selected text
- Check recent bugs created through the extension
- Open your live BugWise dashboard quickly

## Recommended setup

Create a personal access token in BugWise under `Extension Tokens`, then use that token in the extension.

## Legacy shared-secret setup

Your deployed BugWise app can still define these environment variables for private testing:

```env
BUGWISE_EXTENSION_API_KEY=choose-a-long-random-secret
BUGWISE_EXTENSION_USER_ID=extension-user
BUGWISE_EXTENSION_REPORTER_NAME=VS Code Extension
BUGWISE_EXTENSION_REPORTER_EMAIL=extension@bugwise.local
```

Only `BUGWISE_EXTENSION_API_KEY` is required for the legacy shared-secret mode.

## Extension setup

1. Open this folder in VS Code: `vscode-extension/bugwise-vscode`
2. Run `npm install`
3. Press `F5` to launch an Extension Development Host
4. In BugWise, create a token under `Extension Tokens`
5. Run `BugWise: Configure Connection` from the command palette
6. Enter:
   - your deployed app URL
   - your personal access token from BugWise

## Commands

- `BugWise: Configure Connection`
- `BugWise: Report Bug`
- `BugWise: Show Recent Bugs`
- `BugWise: Open Dashboard`

## Packaging

You can package and publish it like a normal VS Code extension:

```bash
npm install -g @vscode/vsce
vsce package
```
