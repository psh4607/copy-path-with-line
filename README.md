# Copy Path With Line

VS Code extension that copies the relative file path with line number(s) to clipboard.

## Format

- Single line: `@src/app/page.tsx#7`
- Multiple lines: `@src/app/page.tsx#5-10`

## Usage

1. Place cursor on a line or select multiple lines
2. Press `Cmd+I` (macOS)
3. Path is copied to clipboard, status bar shows confirmation

## Keybinding

Add to your `keybindings.json`:

```json
{
  "key": "cmd+i",
  "command": "copyPathWithLine.copy",
  "when": "editorTextFocus"
}
```

## Install

Symlink to VS Code extensions directory:

```bash
ln -sf /path/to/copy-path-with-line ~/.vscode/extensions/copy-path-with-line
```

Then restart VS Code.

## License

MIT
