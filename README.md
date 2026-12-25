# RollPing · v2.4

![RollPing — Answer roll call with your mic off](assets/social.png)

[![Release](https://img.shields.io/github/v/release/jpm5109/rollping)](https://github.com/jpm5109/rollping/releases/latest)
[![License](https://img.shields.io/badge/license-MIT-73ebbf)](LICENSE)

## Install in Chrome or Brave

Windows and Linux use the same ZIP. [Follow the Windows setup guide](WINDOWS_SETUP.md) for File Explorer instructions. No terminal or Python installation is needed to use RollPing.

1. [Download the current source ZIP](https://github.com/jpm5109/rollping/archive/refs/heads/main.zip) and extract it.
2. Open `chrome://extensions/` or `brave://extensions/`, enable **Developer mode**, and choose **Load unpacked**.
3. Select the folder containing manifest.json. Open the meeting in your browser and follow the [setup guide](QUICK_SETUP.md).

## How it works

Reply to a teacher's attendance call when your microphone is unavailable. This Manifest V3 extension reads visible captions and uses the meeting's chat editor. No build, API key or account is required to install it.

**[Quick setup](QUICK_SETUP.md)** · [Changes](CHANGELOG.md) · [Privacy](PRIVACY.md)

## Personalize your reply

Enter **Your full name** as it appears in captions. In **Custom reply**, type the complete message you want to send. For example, someone entering “Alex Rivera” could choose “Alex Rivera, present!” or simply “Here, thank you.” RollPing sends the text as entered, trimming surrounding spaces. Include your name in the message if you want it displayed.

Both fields start blank on each page load. Editing either turns off monitoring. Press Start when ready.

### Setup and test mode

| Enter your details | Check the caption preview |
| --- | --- |
| ![RollPing setup](assets/setup.png) | ![Test mode with live countdown](assets/test.png) |

These screenshots use a simulated meeting. Keep the tab visible. Start monitoring only while attending roll call, and verify delivery in chat.

## Controls

| Control | Behavior |
| --- | --- |
| Test only | Shows the caption preview for up to 15 minutes. Never types or sends. |
| Start | Opens a 15-minute live session. One send attempt ends it. Click again after it ends for another round. |
| Off or Escape | Cancels monitoring and pending sends. Already sent messages cannot be recalled. |
| − | Collapses or expands the settings. Monitoring continues. |

You decide when roll call begins and ends. The extension checks the selected speaker label and waits for a new full-name call to stay stable for about 1.5 seconds. It also accepts short prompts such as “Next Alex Rivera” and a separate final sentence. An unrelated standalone mention can trigger a reply while live. Spelling errors, rapidly changing captions or merged sentences can prevent a match.

## Compatibility

| Environment | How to open |
| --- | --- |
| Desktop Chrome or Brave | Load the unpacked folder in Developer mode. |
| Google Meet and Webex browser pages | The panel loads automatically. |
| Other meeting websites | Click the toolbar extension in that tab to request temporary access. Test first. |

Other sites need accessible text captions with a speaker label, an editable chat field and a recognizable English Send control. Native apps, canvas-only captions, isolated frames, closed shadow trees and chat restrictions can prevent operation. The extension cannot enable host-disabled chat. A click does not confirm delivery.

## Troubleshooting

- **Frozen preview** — If the teacher is speaking and captions move but the preview stops, pick the caption again and restart. The extension tries to reconnect to replacement rows and containers. A quiet pause may also show a warning.
- **Nothing typed** — Check for Live mode, a running timer, the exact teacher label and the full name in the preview. Select the empty chat field again if the sidebar was reopened.
- **Draft still visible** — After three seconds, check chat history before sending manually. The extension avoids choosing among ambiguous Send buttons.
- **Start seems inactive** — Off ends a running session or test. Clear any draft before restarting. Refresh after updating the extension.

## Development

The manifest registers the sites and permissions. background.js handles toolbar clicks. roll.js contains the panel, caption matching, timer and chat controls.

The following developer commands require Python 3 and Node.js. On Windows, see the [PowerShell test instructions](WINDOWS_SETUP.md#optional-developer-tests). On Linux, run these commands from the repository root.

```sh
node --check roll.js
node --check background.js
python3 -m venv .venv
. .venv/bin/activate
python -m pip install playwright
python -m playwright install chromium
python tests/test_sessions.py
```

The test uses a simulated meeting in Chromium and a virtual clock. It covers replacement captions, unrelated speech, duplicate injection, repeat sessions, Off and timeout. Live meeting layouts and individual Chrome and Brave releases still need manual checks.

[Contributing](CONTRIBUTING.md) · [Security](SECURITY.md) · [MIT license](LICENSE)
