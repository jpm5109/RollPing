# RollPing · v2.3

Adapted from the saved build. This archive uses RollPing branding and the fictional name Alex Rivera for privacy.

Reply to a teacher's attendance call when your microphone is unavailable. This Manifest V3 extension reads visible captions and uses the meeting's chat editor. No build, API key or account is required to install it.

**[Quick setup](QUICK_SETUP.md)** · [Changes](CHANGELOG.md) · [Privacy](PRIVACY.md)

The personalized message is **Alex Rivera, Present ma'am**. The name and message are included in the source. Review them before making a public repository. To customize, edit the panel text, the lowercase name in the call expression and the msg constant in roll.js. Update the tests too.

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

From the repository root, run the following commands with Python 3 and Node.js installed.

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

## Publish to GitHub

Use DESCRIPTION.txt for the repository About field. Create an empty repository and run these commands inside the extracted folder, replacing YOUR_USERNAME with your GitHub username.

```sh
git init -b main
git add .
git status
git commit -m "Release RollPing v2.3"
git remote add origin https://github.com/YOUR_USERNAME/rollping.git
git push -u origin main
```

Choose a license before granting reuse rights. No license is bundled.
