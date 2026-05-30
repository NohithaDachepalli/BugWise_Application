const vscode = require('vscode');

function getConfig() {
  const config = vscode.workspace.getConfiguration('bugwise');
  return {
    config,
    baseUrl: String(config.get('baseUrl') || '').trim().replace(/\/+$/, ''),
    apiToken: String(config.get('apiToken') || config.get('apiKey') || '').trim(),
    defaultPriority: String(config.get('defaultPriority') || 'Medium'),
    reporterName: String(config.get('reporterName') || '').trim(),
    reporterEmail: String(config.get('reporterEmail') || '').trim(),
  };
}

let reportInFlight = false;

async function ensureConfigured() {
  const settings = getConfig();

  if (settings.baseUrl && settings.apiToken) {
    return settings;
  }

  const answer = await vscode.window.showWarningMessage(
    'BugWise is not configured yet.',
    'Configure Now'
  );

  if (answer === 'Configure Now') {
    await configureConnection();
  }

  const refreshed = getConfig();
  return refreshed.baseUrl && refreshed.apiToken ? refreshed : null;
}

async function configureConnection() {
  const { config, baseUrl, apiToken, reporterName, reporterEmail } = getConfig();

  const nextBaseUrl = await vscode.window.showInputBox({
    prompt: 'Enter your deployed BugWise URL',
    placeHolder: 'https://your-app.onrender.com',
    value: baseUrl,
    ignoreFocusOut: true,
    validateInput: (value) => {
      if (!value.trim()) {
        return 'A deployment URL is required.';
      }

      try {
        const url = new URL(value.trim());
        if (!/^https?:$/.test(url.protocol)) {
          return 'Use an http or https URL.';
        }
      } catch (_error) {
        return 'Enter a valid URL.';
      }

      return null;
    },
  });

  if (!nextBaseUrl) {
    return;
  }

  const nextApiToken = await vscode.window.showInputBox({
    prompt: 'Enter your BugWise personal access token',
    password: true,
    value: apiToken,
    ignoreFocusOut: true,
    validateInput: (value) => (!value.trim() ? 'A personal access token is required.' : null),
  });

  if (!nextApiToken) {
    return;
  }

  const nextReporterName = await vscode.window.showInputBox({
    prompt: 'Optional reporter name',
    value: reporterName,
    ignoreFocusOut: true,
  });

  const nextReporterEmail = await vscode.window.showInputBox({
    prompt: 'Optional reporter email',
    value: reporterEmail,
    ignoreFocusOut: true,
  });

  await config.update('baseUrl', nextBaseUrl.trim().replace(/\/+$/, ''), vscode.ConfigurationTarget.Global);
  await config.update('apiToken', nextApiToken.trim(), vscode.ConfigurationTarget.Global);
  await config.update('reporterName', (nextReporterName || '').trim(), vscode.ConfigurationTarget.Global);
  await config.update('reporterEmail', (nextReporterEmail || '').trim(), vscode.ConfigurationTarget.Global);

  vscode.window.showInformationMessage(
    'BugWise connection saved. You can create or revoke tokens in BugWise under Extension Tokens.'
  );
}

async function requestJson(path, options = {}) {
  const settings = await ensureConfigured();

  if (!settings) {
    return null;
  }

  const response = await fetch(`${settings.baseUrl}${path}`, {
    ...options,
    signal: AbortSignal.timeout(60000),
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${settings.apiToken}`,
      ...(options.headers || {}),
    },
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.error || `Request failed with status ${response.status}`);
  }

  return data;
}

function getEditorContext() {
  const editor = vscode.window.activeTextEditor;
  const workspaceFolder = editor ? vscode.workspace.getWorkspaceFolder(editor.document.uri) : null;
  const selectedText = editor ? editor.document.getText(editor.selection).trim() : '';

  return {
    selectedText,
    activeFile: editor ? editor.document.fileName : '',
    language: editor ? editor.document.languageId : '',
    workspaceName: workspaceFolder ? workspaceFolder.name : '',
  };
}

async function promptForReport() {
  const settings = getConfig();
  const context = getEditorContext();
  const activeFileName = context.activeFile ? context.activeFile.split(/[\\/]/).pop() : '';

  const title = await vscode.window.showInputBox({
    prompt: 'Bug title',
    placeHolder: 'Example: Save action fails on empty input',
    value: activeFileName ? `Issue in ${activeFileName}` : '',
    ignoreFocusOut: true,
    validateInput: (value) => (!value.trim() ? 'A title is required.' : null),
  });

  if (!title) {
    return null;
  }

  const descriptionSeed = context.selectedText
    ? `Selected code or error snippet:\n${context.selectedText}`
    : context.activeFile
      ? `Issue observed while working in ${context.activeFile}.`
      : '';

  const description = await vscode.window.showInputBox({
    prompt: 'Describe the bug',
    placeHolder: 'What happened, how to reproduce it, and what you expected instead',
    value: descriptionSeed,
    ignoreFocusOut: true,
    validateInput: (value) => (!value.trim() ? 'A description is required.' : null),
  });

  if (!description) {
    return null;
  }

  const priority = await vscode.window.showQuickPick(['High', 'Medium', 'Low'], {
    placeHolder: 'Select priority',
    ignoreFocusOut: true,
  });

  if (!priority) {
    return null;
  }

  const errorMessage = await vscode.window.showInputBox({
    prompt: 'Optional error message or stack trace',
    value: context.selectedText || '',
    ignoreFocusOut: true,
  });

  const expectedBehavior = await vscode.window.showInputBox({
    prompt: 'Optional expected behavior',
    ignoreFocusOut: true,
  });

  const actualBehavior = await vscode.window.showInputBox({
    prompt: 'Optional actual behavior',
    ignoreFocusOut: true,
  });

  return {
    title: title.trim(),
    description: description.trim(),
    errorMessage: (errorMessage || '').trim(),
    priority: priority || settings.defaultPriority,
    language: context.language,
    framework: '',
    expectedBehavior: (expectedBehavior || '').trim(),
    actualBehavior: (actualBehavior || '').trim(),
    os: process.platform,
    browser: 'VS Code',
    activeFile: context.activeFile,
    workspaceName: context.workspaceName,
    source: 'vscode-extension',
    reporterName: settings.reporterName,
    reporterEmail: settings.reporterEmail,
  };
}

async function reportBug() {
  if (reportInFlight) {
    vscode.window.showWarningMessage('A BugWise submission is already in progress.');
    return;
  }

  const report = await promptForReport();

  if (!report) {
    return;
  }

  reportInFlight = true;

  try {
    await vscode.window.withProgress(
      {
        location: vscode.ProgressLocation.Notification,
        title: 'Submitting bug to BugWise',
        cancellable: false,
      },
      async () => {
        const data = await requestJson('/api/extension/bugs', {
          method: 'POST',
          body: JSON.stringify(report),
        });

        const duplicateMessage =
          data.duplicateCandidate && data.duplicateCandidate.score >= 0.78
            ? ` Possible duplicate: ${data.duplicateCandidate.title} (${Math.round(
                data.duplicateCandidate.score * 100
              )}% match).`
            : '';

        const choice = await vscode.window.showInformationMessage(
          `Bug submitted successfully.${duplicateMessage}`,
          'Open Dashboard'
        );

        if (choice === 'Open Dashboard') {
          await openDashboard();
        }
      }
    );
  } finally {
    reportInFlight = false;
  }
}

async function showRecentBugs() {
  const data = await requestJson('/api/extension/bugs?limit=10');

  if (!data) {
    return;
  }

  if (!Array.isArray(data.bugs) || data.bugs.length === 0) {
    vscode.window.showInformationMessage('No bugs found for this token yet.');
    return;
  }

  const pick = await vscode.window.showQuickPick(
    data.bugs.map((bug) => ({
      label: bug.title,
      description: `${bug.status} | ${bug.priority} | ${bug.predictedSeverity}`,
      detail: bug.description,
    })),
    {
      placeHolder: 'Recent BugWise reports',
      ignoreFocusOut: true,
    }
  );

  if (pick) {
    await openDashboard();
  }
}

async function openDashboard() {
  const settings = await ensureConfigured();

  if (!settings) {
    return;
  }

  await vscode.env.openExternal(vscode.Uri.parse(`${settings.baseUrl}/my-bugs`));
}

function activate(context) {
  context.subscriptions.push(
    vscode.commands.registerCommand('bugwise.configureConnection', configureConnection),
    vscode.commands.registerCommand('bugwise.reportBug', async () => {
      try {
        await reportBug();
      } catch (error) {
        vscode.window.showErrorMessage(`BugWise report failed: ${error.message}`);
      }
    }),
    vscode.commands.registerCommand('bugwise.showRecentBugs', async () => {
      try {
        await showRecentBugs();
      } catch (error) {
        vscode.window.showErrorMessage(`Could not load BugWise bugs: ${error.message}`);
      }
    }),
    vscode.commands.registerCommand('bugwise.openDashboard', async () => {
      try {
        await openDashboard();
      } catch (error) {
        vscode.window.showErrorMessage(`Could not open BugWise: ${error.message}`);
      }
    })
  );
}

function deactivate() {}

module.exports = {
  activate,
  deactivate,
};
