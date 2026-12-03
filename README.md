# ★ ICE BLOCK for VS Code

A sharp, neo-brutalist theme for VS Code and its forks (Antigravity, Cursor, Windsurf, VSCodium) — a port of the [Ice Block Obsidian theme](https://github.com/salanmato/obsidian-ice-block).

Two variants:

- **Ice Block Light**: Ice canvas `#EFF1F9`, Royal Blue text and borders `#212B99`, Electric Lime accents `#A9E71B`.
- **Ice Block Dark**: Slate canvas `#535567`, Ice and Lavender text, Lime keywords and highlights.

## Palette

| Name | Hex | Usage |
| :--- | :--- | :--- |
| Ice | `#EFF1F9` | Light canvas, dark-mode text |
| Royal Blue | `#212B99` | Light text, every 1px border |
| Electric Lime | `#A9E71B` | Buttons, badges, selection, active tab, keywords (dark) |
| Lavender | `#C7C9DA` | Raised surfaces, active list item, dark-mode comments |
| Slate | `#5F6173` | Dark canvas, light-mode comments |
| Alert Red | `#CC3C1C` | Numbers, types (light), errors, debugging status bar |

A few derived tones (darker lime for strings in light mode, tinted blue and red in dark mode) are used only where a core swatch is unreadable as code text. They are marked with `*` in `scripts/build.mjs`.

## Install

**From a `.vsix`** (works in VS Code, Antigravity, Cursor, Windsurf):

1. Open the Command Palette (`Ctrl+Shift+P`).
2. Run **Extensions: Install from VSIX…** and pick `ice-block-theme-0.1.2.vsix`.
3. Run **Preferences: Color Theme** and choose **Ice Block Light** or **Ice Block Dark**.

Or from a terminal: `code --install-extension ice-block-theme-0.1.2.vsix` (use `antigravity`, `cursor` or `windsurf` in place of `code`).

## Fonts (optional)

VS Code themes can't set fonts, so add these to your `settings.json` for the full Ice Block look. Install [Jura](https://fonts.google.com/specimen/Jura) and [Iceland](https://fonts.google.com/specimen/Iceland) from Google Fonts first.

```jsonc
{
  // Iceland is not monospaced; keep a real monospace font for code.
  "editor.fontFamily": "'JetBrains Mono', Consolas, monospace",
  "terminal.integrated.fontFamily": "'JetBrains Mono', Consolas, monospace",
  "markdown.preview.fontFamily": "Jura, sans-serif",
  "editor.fontLigatures": true,

  // Sharp, flat chrome
  "window.density.editorTabHeight": "compact",
  "workbench.tree.indent": 12,
  "editor.cursorStyle": "block",
  "editor.cursorBlinking": "solid"
}
```

## Develop

```sh
npm run build     # regenerate themes/*.json from scripts/build.mjs
npm run package   # build + create the .vsix
```

Press `F5` in this folder to open an Extension Development Host with the theme loaded. Edit the palettes at the top of `scripts/build.mjs`, rebuild, and the host reloads the colors.

## Publish

- **VS Code Marketplace**: `npx @vscode/vsce publish` (needs a publisher account and a Personal Access Token).
- **Open VSX** (what Antigravity, Cursor, Windsurf and VSCodium search): `npx ovsx publish ice-block-theme-0.1.2.vsix -p <token>`.

## License

MIT © 2026 salanmato
