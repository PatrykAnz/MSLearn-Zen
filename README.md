# MSLearn-Zen

Browser extension that makes Microsoft Learn easier to read: it hides everything you don't need while studying and applies a dark theme.

> Unofficial personal project, not affiliated with Microsoft.

## What it does

With Zen mode on:

- hides the navigation bar, the footer and the feedback prompts
- switches Learn to its dark theme with a near-black background (high contrast stays as it is)
- works on training, credentials and Azure documentation pages (tested in English and Polish)

The navigation bar stays visible when you are signed out, because Learn saves your progress only after you sign in.

| Zen off | Zen on |
|---|---|
| ![Learn page with navigation bar and light theme](before.webp) | ![The same page without the navigation bar, dark theme](after.webp) |

## Install (Chrome, Edge)

1. Clone this repository, or download it with **Code > Download ZIP** and unpack it
2. Open `chrome://extensions` and turn on **Developer mode**
3. Click **Load unpacked** and select the folder
4. Reload any Learn tabs that were already open

## Use

Click the extension icon and press **Zen Mode**. The setting applies to all open Learn tabs at once and is remembered.

## Permissions

Only `storage`, to remember whether Zen mode is on. The extension collects and sends nothing.
