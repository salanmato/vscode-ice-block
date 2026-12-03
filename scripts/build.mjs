// Ice Block — VS Code theme generator.
// Edit the palettes below and run `npm run build` to regenerate themes/*.json.
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

// Core swatches (same as the Obsidian theme)
const S = {
  slate: "#5F6173",
  red: "#CC3C1C",
  blue: "#212B99",
  lavender: "#C7C9DA",
  lime: "#A9E71B",
  ice: "#EFF1F9",
};

// Role tokens per mode. Derived tones (marked *) exist only where a core
// swatch would be unreadable as code text on that background.
const LIGHT = {
  type: "light",
  name: "Ice Block Light",
  bg: S.ice,
  bgAlt: "#E5E8F4",
  bgRaised: S.lavender,
  fg: S.blue,
  fgMuted: S.slate,
  border: S.blue,
  accent: S.lime,
  onAccent: S.blue,
  danger: S.red,
  selection: "#A9E71B73",
  selectionWeak: "#A9E71B40",
  lineHighlight: "#E5E8F4",
  cursor: S.blue,
  syntax: {
    comment: S.slate,
    keyword: S.blue,
    func: "#4651D1", // * lighter royal blue
    string: "#4A7400", // * dark lime
    number: S.red,
    type: S.red,
    punct: S.slate,
    variable: S.blue,
    property: "#3A44B8", // * mid royal blue
    tag: S.blue,
    attr: S.red,
    heading: S.blue,
    link: "#4A7400",
  },
  ansi: {
    black: S.blue, red: S.red, green: "#4A7400", yellow: "#8A6A00",
    blue: S.blue, magenta: "#7A2FB0", cyan: "#00708A", white: S.slate,
  },
};

const DARK = {
  type: "dark",
  name: "Ice Block Dark",
  bg: "#535567", // * slate, 2 shades darker
  bgAlt: "#484A5B",
  bgRaised: "#3D3F4E",
  fg: S.ice,
  fgMuted: S.lavender,
  border: S.lavender,
  accent: S.lime,
  onAccent: S.slate,
  danger: "#FF8A70", // * alert red, lifted for slate background
  selection: "#A9E71B59",
  selectionWeak: "#A9E71B33",
  lineHighlight: "#484A5B",
  cursor: S.lime,
  syntax: {
    comment: S.lavender,
    keyword: S.lime,
    func: "#D7F59A", // * light lime
    string: "#C3C8FF", // * royal blue tint
    number: "#FFB4A3", // * alert red tint
    type: S.lime,
    punct: S.lavender,
    variable: S.ice,
    property: "#DDE0F0", // * ice/lavender mix
    tag: S.lime,
    attr: "#FFB4A3",
    heading: S.lime,
    link: S.lime,
  },
  ansi: {
    black: "#2E303C", red: "#FF8A70", green: S.lime, yellow: "#F2D46B",
    blue: "#AEB4FF", magenta: "#E0A8FF", cyan: "#8FE3F0", white: S.ice,
  },
};

function colors(p) {
  const t = "#00000000";
  return {
    // Base
    "foreground": p.fg,
    "descriptionForeground": p.fgMuted,
    "disabledForeground": p.fgMuted + "99",
    "errorForeground": p.danger,
    "focusBorder": p.border,
    "contrastBorder": t,
    "widget.border": p.border,
    "widget.shadow": "#00000040",
    "selection.background": p.selection,
    "icon.foreground": p.fg,
    "sash.hoverBorder": p.accent,
    "textLink.foreground": p.syntax.link,
    "textLink.activeForeground": p.danger,
    "textCodeBlock.background": p.bgRaised,
    "textBlockQuote.background": p.bgAlt,
    "textBlockQuote.border": p.border,
    "textPreformat.foreground": p.fg,
    "textPreformat.background": p.bgRaised,
    "textSeparator.foreground": p.border,

    // Buttons — lime block, like mod-cta
    "button.background": p.accent,
    "button.foreground": p.onAccent,
    "button.hoverBackground": p.accent,
    "button.border": p.border,
    "button.secondaryBackground": p.bg,
    "button.secondaryForeground": p.fg,
    "button.secondaryHoverBackground": p.bgAlt,
    "checkbox.background": p.bg,
    "checkbox.border": p.border,
    "checkbox.foreground": p.fg,
    "checkbox.selectBackground": p.accent,
    "checkbox.selectBorder": p.border,

    // Inputs
    "input.background": p.type === "light" ? p.bg : p.bgAlt,
    "input.foreground": p.fg,
    "input.border": p.border,
    "input.placeholderForeground": p.fgMuted,
    "inputOption.activeBackground": p.accent,
    "inputOption.activeForeground": p.onAccent,
    "inputOption.activeBorder": p.border,
    "inputValidation.errorBackground": p.bg,
    "inputValidation.errorBorder": p.danger,
    "inputValidation.warningBackground": p.bg,
    "inputValidation.warningBorder": p.danger,
    "inputValidation.infoBackground": p.bg,
    "inputValidation.infoBorder": p.border,
    "dropdown.background": p.type === "light" ? p.bg : p.bgAlt,
    "dropdown.border": p.border,
    "dropdown.foreground": p.fg,
    "dropdown.listBackground": p.bg,

    // Badges & progress
    "badge.background": p.accent,
    "badge.foreground": p.onAccent,
    "activityBarBadge.background": p.accent,
    "activityBarBadge.foreground": p.onAccent,
    "progressBar.background": p.accent,

    // Scrollbars — flat blocks
    "scrollbar.shadow": t,
    "scrollbarSlider.background": p.type === "light" ? S.lavender + "CC" : p.bgRaised + "CC",
    "scrollbarSlider.hoverBackground": p.type === "light" ? S.lavender : p.bgRaised,
    "scrollbarSlider.activeBackground": p.type === "light" ? S.blue : S.lime,

    // Activity bar
    "activityBar.background": p.bg,
    "activityBar.foreground": p.fg,
    "activityBar.inactiveForeground": p.fgMuted,
    "activityBar.border": p.border,
    "activityBar.activeBorder": p.accent,
    "activityBar.activeBackground": p.bgAlt,
    "activityBarTop.foreground": p.fg,
    "activityBarTop.activeBorder": p.accent,
    "activityBarTop.inactiveForeground": p.fgMuted,

    // Side bar
    "sideBar.background": p.bg,
    "sideBar.foreground": p.fg,
    "sideBar.border": p.border,
    "sideBarTitle.foreground": p.fg,
    "sideBarSectionHeader.background": p.bg,
    "sideBarSectionHeader.foreground": p.fg,
    "sideBarSectionHeader.border": p.border,

    // Lists — active item = raised block with border
    "list.activeSelectionBackground": p.type === "light" ? S.lavender : p.bgAlt,
    "list.activeSelectionForeground": p.type === "light" ? S.blue : S.lime,
    "list.activeSelectionIconForeground": p.type === "light" ? S.blue : S.lime,
    "list.inactiveSelectionBackground": p.type === "light" ? S.lavender + "99" : p.bgAlt + "AA",
    "list.inactiveSelectionForeground": p.fg,
    "list.hoverBackground": p.bgAlt,
    "list.hoverForeground": p.fg,
    "list.focusOutline": p.border,
    "list.focusAndSelectionOutline": p.border,
    "list.inactiveFocusOutline": p.border + "66",
    "list.highlightForeground": p.type === "light" ? S.red : S.lime,
    "list.focusHighlightForeground": p.type === "light" ? S.red : S.lime,
    "list.errorForeground": p.danger,
    "list.warningForeground": p.type === "light" ? "#8A6A00" : "#F2D46B",
    "list.dropBackground": p.selectionWeak,
    "tree.indentGuidesStroke": p.border + "55",
    "tree.inactiveIndentGuidesStroke": p.border + "22",

    // Title bar & command center
    "titleBar.activeBackground": p.bg,
    "titleBar.activeForeground": p.type === "light" ? S.blue : S.lime,
    "titleBar.inactiveBackground": p.bg,
    "titleBar.inactiveForeground": p.fgMuted,
    "titleBar.border": p.border,
    "commandCenter.background": p.bg,
    "commandCenter.foreground": p.fg,
    "commandCenter.border": p.border,
    "commandCenter.activeBorder": p.border,
    "commandCenter.activeBackground": p.bgAlt,

    // Menus
    "menu.background": p.bg,
    "menu.foreground": p.fg,
    "menu.border": p.border,
    "menu.selectionBackground": p.accent,
    "menu.selectionForeground": p.onAccent,
    "menu.selectionBorder": p.border,
    "menu.separatorBackground": p.border,
    "menubar.selectionBackground": p.bgAlt,
    "menubar.selectionForeground": p.fg,

    // Quick input / widgets
    "quickInput.background": p.bg,
    "quickInput.foreground": p.fg,
    "quickInputTitle.background": p.bgAlt,
    "quickInputList.focusBackground": p.accent,
    "quickInputList.focusForeground": p.onAccent,
    "quickInputList.focusIconForeground": p.onAccent,
    "pickerGroup.border": p.border,
    "pickerGroup.foreground": p.type === "light" ? S.red : S.lime,
    "editorWidget.background": p.bg,
    "editorWidget.foreground": p.fg,
    "editorWidget.border": p.border,
    "editorSuggestWidget.background": p.bg,
    "editorSuggestWidget.border": p.border,
    "editorSuggestWidget.foreground": p.fg,
    "editorSuggestWidget.selectedBackground": p.accent,
    "editorSuggestWidget.selectedForeground": p.onAccent,
    "editorSuggestWidget.selectedIconForeground": p.onAccent,
    "editorSuggestWidget.highlightForeground": p.type === "light" ? S.red : S.lime,
    "editorSuggestWidget.focusHighlightForeground": p.onAccent,
    "editorHoverWidget.background": p.bg,
    "editorHoverWidget.border": p.border,
    "editorHoverWidget.foreground": p.fg,
    "editorHoverWidget.statusBarBackground": p.bgAlt,
    "notifications.background": p.bg,
    "notifications.foreground": p.fg,
    "notifications.border": p.border,
    "notificationCenterHeader.background": p.bgAlt,
    "notificationToast.border": p.border,
    "notificationLink.foreground": p.syntax.link,

    // Editor groups & tabs — flat, sharp, lime active indicator
    "editorGroup.border": p.border,
    "editorGroup.dropBackground": p.selectionWeak,
    "editorGroupHeader.tabsBackground": p.bg,
    "editorGroupHeader.tabsBorder": p.border,
    "editorGroupHeader.noTabsBackground": p.bg,
    "tab.activeBackground": p.bg,
    "tab.activeForeground": p.type === "light" ? S.blue : S.lime,
    "tab.activeBorder": p.bg,
    "tab.activeBorderTop": p.accent,
    "tab.inactiveBackground": p.type === "light" ? "#E3E5EF" : "#4A4C5C",
    "tab.inactiveForeground": p.fgMuted,
    "tab.border": p.border,
    "tab.hoverBackground": p.bgAlt,
    "tab.hoverForeground": p.fg,
    "tab.unfocusedActiveForeground": p.fg,
    "tab.unfocusedActiveBorderTop": p.border,
    "tab.unfocusedInactiveForeground": p.fgMuted,
    "tab.lastPinnedBorder": p.border,
    "tab.dragAndDropBorder": p.accent,
    "breadcrumb.background": p.bg,
    "breadcrumb.foreground": p.fgMuted,
    "breadcrumb.focusForeground": p.fg,
    "breadcrumb.activeSelectionForeground": p.fg,
    "breadcrumbPicker.background": p.bg,

    // Editor
    "editor.background": p.bg,
    "editor.foreground": p.fg,
    "editorLineNumber.foreground": p.fgMuted + "99",
    "editorLineNumber.activeForeground": p.type === "light" ? S.blue : S.lime,
    "editorCursor.foreground": p.cursor,
    "editor.selectionBackground": p.selection,
    "editor.inactiveSelectionBackground": p.selectionWeak,
    "editor.selectionHighlightBackground": p.selectionWeak,
    "editor.selectionHighlightBorder": p.border + "66",
    "editor.wordHighlightBackground": p.selectionWeak,
    "editor.wordHighlightStrongBackground": p.selection,
    "editor.findMatchBackground": p.accent + "AA",
    "editor.findMatchBorder": p.border,
    "editor.findMatchHighlightBackground": p.accent + "44",
    "editor.findRangeHighlightBackground": p.bgAlt,
    "editor.lineHighlightBackground": p.lineHighlight,
    "editor.lineHighlightBorder": t,
    "editor.rangeHighlightBackground": p.bgAlt,
    "editorIndentGuide.background1": p.border + "22",
    "editorIndentGuide.activeBackground1": p.border + "88",
    "editorRuler.foreground": p.border + "44",
    "editorWhitespace.foreground": p.fgMuted + "55",
    "editorBracketMatch.background": p.accent + "55",
    "editorBracketMatch.border": p.border,
    "editorBracketHighlight.foreground1": p.fg,
    "editorBracketHighlight.foreground2": p.type === "light" ? S.red : S.lime,
    "editorBracketHighlight.foreground3": p.syntax.string,
    "editorBracketHighlight.unexpectedBracket.foreground": p.danger,
    "editorCodeLens.foreground": p.fgMuted,
    "editorLink.activeForeground": p.danger,
    "editorError.foreground": p.danger,
    "editorWarning.foreground": p.type === "light" ? "#B07A00" : "#F2D46B",
    "editorInfo.foreground": p.type === "light" ? S.blue : "#AEB4FF",
    "editorHint.foreground": p.fgMuted,
    "editorGutter.background": p.bg,
    "editorGutter.addedBackground": p.type === "light" ? "#6FA300" : S.lime,
    "editorGutter.modifiedBackground": p.type === "light" ? S.blue : "#AEB4FF",
    "editorGutter.deletedBackground": p.danger,
    "editorOverviewRuler.border": p.border,
    "editorOverviewRuler.findMatchForeground": p.accent,
    "editorOverviewRuler.selectionHighlightForeground": p.accent,
    "editorOverviewRuler.errorForeground": p.danger,
    "editorStickyScroll.background": p.bg,
    "editorStickyScroll.border": p.border,
    "editorStickyScrollHover.background": p.bgAlt,
    "editorInlayHint.background": p.bgAlt,
    "editorInlayHint.foreground": p.fgMuted,
    "minimap.background": p.bg,
    "minimap.selectionHighlight": p.accent,
    "minimapSlider.background": p.bgRaised + "66",

    // Diff
    "diffEditor.insertedTextBackground": p.accent + "40",
    "diffEditor.insertedLineBackground": p.accent + "22",
    "diffEditor.removedTextBackground": S.red + "35",
    "diffEditor.removedLineBackground": S.red + "1A",
    "diffEditor.border": p.border,

    // Panel & terminal
    "panel.background": p.bg,
    "panel.border": p.border,
    "panelTitle.activeForeground": p.type === "light" ? S.blue : S.lime,
    "panelTitle.activeBorder": p.accent,
    "panelTitle.inactiveForeground": p.fgMuted,
    "panelSection.border": p.border,
    "panelSectionHeader.background": p.bgAlt,
    "terminal.background": p.bg,
    "terminal.foreground": p.fg,
    "terminal.border": p.border,
    "terminal.selectionBackground": p.selection,
    "terminalCursor.foreground": p.cursor,
    "terminal.ansiBlack": p.ansi.black,
    "terminal.ansiRed": p.ansi.red,
    "terminal.ansiGreen": p.ansi.green,
    "terminal.ansiYellow": p.ansi.yellow,
    "terminal.ansiBlue": p.ansi.blue,
    "terminal.ansiMagenta": p.ansi.magenta,
    "terminal.ansiCyan": p.ansi.cyan,
    "terminal.ansiWhite": p.ansi.white,
    "terminal.ansiBrightBlack": p.fgMuted,
    "terminal.ansiBrightRed": p.ansi.red,
    "terminal.ansiBrightGreen": p.ansi.green,
    "terminal.ansiBrightYellow": p.ansi.yellow,
    "terminal.ansiBrightBlue": p.ansi.blue,
    "terminal.ansiBrightMagenta": p.ansi.magenta,
    "terminal.ansiBrightCyan": p.ansi.cyan,
    "terminal.ansiBrightWhite": p.type === "light" ? S.blue : "#FFFFFF",

    // Status bar — flat, bordered, lime only for remote/debug
    "statusBar.background": p.bg,
    "statusBar.foreground": p.fg,
    "statusBar.border": p.border,
    "statusBar.focusBorder": p.border,
    "statusBar.noFolderBackground": p.bg,
    "statusBar.noFolderForeground": p.fg,
    "statusBar.debuggingBackground": S.red,
    "statusBar.debuggingForeground": S.ice,
    "statusBarItem.remoteBackground": p.accent,
    "statusBarItem.remoteForeground": p.onAccent,
    "statusBarItem.hoverBackground": p.bgAlt,
    "statusBarItem.hoverForeground": p.fg,
    "statusBarItem.prominentBackground": p.accent,
    "statusBarItem.prominentForeground": p.onAccent,
    "statusBarItem.errorBackground": S.red,
    "statusBarItem.errorForeground": S.ice,

    // Git decorations
    "gitDecoration.addedResourceForeground": p.type === "light" ? "#4A7400" : S.lime,
    "gitDecoration.untrackedResourceForeground": p.type === "light" ? "#4A7400" : S.lime,
    "gitDecoration.modifiedResourceForeground": p.type === "light" ? "#3A44B8" : "#AEB4FF",
    "gitDecoration.deletedResourceForeground": p.danger,
    "gitDecoration.conflictingResourceForeground": p.danger,
    "gitDecoration.ignoredResourceForeground": p.fgMuted + "99",

    // Peek view
    "peekView.border": p.border,
    "peekViewEditor.background": p.bgAlt,
    "peekViewResult.background": p.bg,
    "peekViewTitle.background": p.bgAlt,
    "peekViewEditor.matchHighlightBackground": p.accent + "66",
    "peekViewResult.matchHighlightBackground": p.accent + "66",
    "peekViewResult.selectionBackground": p.accent,
    "peekViewResult.selectionForeground": p.onAccent,

    // Keybinding labels — little iceland-style badges
    "keybindingLabel.background": p.bgRaised,
    "keybindingLabel.foreground": p.fg,
    "keybindingLabel.border": p.border,
    "keybindingLabel.bottomBorder": p.border,

    // Settings & welcome
    "settings.headerForeground": p.type === "light" ? S.blue : S.lime,
    "settings.modifiedItemIndicator": p.accent,
    "welcomePage.tileBackground": p.bgAlt,
    "welcomePage.tileBorder": p.border,
    "walkThrough.embeddedEditorBackground": p.bgAlt,
  };
}

function tokenColors(p) {
  const s = p.syntax;
  return [
    { scope: ["comment", "punctuation.definition.comment", "string.comment"], settings: { foreground: s.comment, fontStyle: "italic" } },
    { scope: ["keyword", "storage", "storage.type", "storage.modifier", "keyword.control", "keyword.operator.new", "keyword.operator.expression", "keyword.operator.logical.python"], settings: { foreground: s.keyword, fontStyle: "bold" } },
    { scope: ["keyword.operator", "punctuation", "meta.brace", "punctuation.separator", "punctuation.terminator"], settings: { foreground: s.punct } },
    { scope: ["string", "string.quoted", "string.template", "punctuation.definition.string"], settings: { foreground: s.string } },
    { scope: ["constant.character.escape", "string.regexp"], settings: { foreground: s.number } },
    { scope: ["constant.numeric", "constant.language", "constant.language.boolean", "constant.other", "support.constant"], settings: { foreground: s.number } },
    { scope: ["entity.name.function", "support.function", "meta.function-call entity.name.function", "variable.function"], settings: { foreground: s.func } },
    { scope: ["entity.name.type", "entity.name.class", "entity.other.inherited-class", "support.type", "support.class", "storage.type.primitive", "entity.name.namespace"], settings: { foreground: s.type, fontStyle: "italic" } },
    { scope: ["variable", "variable.other", "meta.definition.variable"], settings: { foreground: s.variable } },
    { scope: ["variable.parameter", "meta.parameter"], settings: { foreground: s.variable, fontStyle: "italic" } },
    { scope: ["variable.language", "variable.language.this", "variable.language.self"], settings: { foreground: s.keyword, fontStyle: "italic" } },
    { scope: ["variable.other.property", "variable.other.object.property", "support.variable.property", "meta.object-literal.key", "entity.name.tag.yaml", "support.type.property-name"], settings: { foreground: s.property } },
    { scope: ["entity.name.tag", "meta.tag"], settings: { foreground: s.tag, fontStyle: "bold" } },
    { scope: ["entity.other.attribute-name"], settings: { foreground: s.attr, fontStyle: "italic" } },
    { scope: ["entity.name.decorator", "meta.decorator", "punctuation.decorator"], settings: { foreground: s.number } },
    { scope: ["invalid", "invalid.illegal"], settings: { foreground: p.danger, fontStyle: "underline" } },

    // CSS
    { scope: ["entity.other.attribute-name.class.css", "entity.other.attribute-name.id.css"], settings: { foreground: s.func } },
    { scope: ["support.type.property-name.css"], settings: { foreground: s.property } },
    { scope: ["keyword.other.unit"], settings: { foreground: s.number } },

    // Markdown — uppercase headings aren't possible, so heavy bold instead
    { scope: ["markup.heading", "entity.name.section", "punctuation.definition.heading.markdown"], settings: { foreground: s.heading, fontStyle: "bold" } },
    { scope: ["markup.bold"], settings: { fontStyle: "bold" } },
    { scope: ["markup.italic"], settings: { fontStyle: "italic" } },
    { scope: ["markup.strikethrough"], settings: { fontStyle: "strikethrough" } },
    { scope: ["markup.underline.link", "string.other.link", "markup.link"], settings: { foreground: s.link, fontStyle: "underline" } },
    { scope: ["markup.inline.raw", "markup.fenced_code", "markup.raw"], settings: { foreground: s.func } },
    { scope: ["markup.quote"], settings: { foreground: s.comment, fontStyle: "italic" } },
    { scope: ["markup.list punctuation.definition.list.begin"], settings: { foreground: s.number, fontStyle: "bold" } },
    { scope: ["markup.inserted"], settings: { foreground: p.type === "light" ? "#4A7400" : S.lime } },
    { scope: ["markup.deleted"], settings: { foreground: p.danger } },
    { scope: ["markup.changed"], settings: { foreground: s.func } },
  ];
}

function semanticTokenColors(p) {
  const s = p.syntax;
  return {
    "namespace": { foreground: s.type },
    "class": { foreground: s.type, italic: true },
    "interface": { foreground: s.type, italic: true },
    "enum": { foreground: s.type, italic: true },
    "type": { foreground: s.type, italic: true },
    "typeParameter": { foreground: s.type, italic: true },
    "function": s.func,
    "method": s.func,
    "property": s.property,
    "enumMember": s.number,
    "parameter": { foreground: s.variable, italic: true },
    "variable.readonly": s.number,
    "variable.defaultLibrary": s.type,
    "decorator": s.number,
  };
}

function theme(p) {
  return {
    $schema: "vscode://schemas/color-theme",
    name: p.name,
    type: p.type,
    semanticHighlighting: true,
    colors: colors(p),
    tokenColors: tokenColors(p),
    semanticTokenColors: semanticTokenColors(p),
  };
}

mkdirSync(join(root, "themes"), { recursive: true });
for (const [file, p] of [["ice-block-light", LIGHT], ["ice-block-dark", DARK]]) {
  const out = join(root, "themes", `${file}-color-theme.json`);
  writeFileSync(out, JSON.stringify(theme(p), null, 2) + "\n");
  console.log("wrote", out);
}
