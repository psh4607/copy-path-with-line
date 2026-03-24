const vscode = require('vscode')

function activate(context) {
  const disposable = vscode.commands.registerCommand(
    'copyPathWithLine.copy',
    async () => {
      const editor = vscode.window.activeTextEditor
      if (!editor) return

      const relativePath = vscode.workspace.asRelativePath(editor.document.uri)
      const startLine = editor.selection.start.line + 1
      const endLine = editor.selection.end.line + 1

      const linePart =
        startLine === endLine ? `#${startLine}` : `#${startLine}-${endLine}`

      const result = `@${relativePath}${linePart}`

      await vscode.env.clipboard.writeText(result)
      vscode.window.setStatusBarMessage(`Copied: ${result}`, 2000)
    },
  )

  context.subscriptions.push(disposable)
}

function deactivate() {}

module.exports = { activate, deactivate }
