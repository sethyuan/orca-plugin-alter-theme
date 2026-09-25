# Alternative Theme

**English** | [中文](./README.zh.cn)

An [Orca Note](https://github.com/sethyuan/orca-note) plugin that ships a few alternative styles for built-in elements. Every style is optional and can be toggled independently, so you can adopt only the ones you like.

## Features

| Setting              | What it changes                                                     |
| -------------------- | ------------------------------------------------------------------- |
| **Inline Reference** | Alternative style for inline references.                            |
| **Inline Code**      | Alternative style for inline code.                                  |
| **Headings**         | Alternative heading sizes, hover level badges, and section spacing. |

## Installation

Install the plugin from the plugin marketplace, or install it manually:

1. Download the zip file from the [releases page](https://github.com/sethyuan/orca-plugin-alter-theme/releases) and extract it into Orca Note's `plugins` directory.
2. Start/restart Orca Note.
3. Open **Settings → Plugins**, find **alter-theme**, and enable it.

## Development Setup

1. Place this project's folder into Orca Note's `plugins` directory (Orca Note's directory lives under your user's documents folder, e.g. `/Users/username/Documents/orca` or `C:\Users\username\Documents\orca`).
2. Run `pnpm install` and then `pnpm build` in the project root.
3. Start/restart Orca Note, then enable the plugin under **Settings → Plugins**.
