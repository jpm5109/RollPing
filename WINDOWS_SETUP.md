# RollPing on Windows 10 and 11

Use an up-to-date desktop version of Google Chrome or Brave. RollPing runs in your browser, so choose the browser option when joining a meeting.

## Install once

1. [Download RollPing](https://github.com/jpm5109/rollping/archive/refs/heads/main.zip). In File Explorer, open **Downloads**, right-click the ZIP and choose **Extract All…**.
2. Choose a permanent folder such as **Documents → RollPing** and click **Extract**. Open the extracted folder. If you see a folder called **rollping-main**, open that too. Look for **manifest.json** beside **roll.js**. Windows may hide the file extensions.
3. In your browser address bar, enter `chrome://extensions/` for Chrome or `brave://extensions/` for Brave. Turn on **Developer mode**.
4. Click **Load unpacked**, choose the folder that directly contains **manifest.json**, then click **Select Folder**. Keep the extracted files there. You can delete the ZIP.
5. Confirm that **RollPing** is enabled and disable any older copy. Repeat in the other browser if you use both.

## Check before class

1. Open Google Meet or Webex in a browser tab. Reload the page if it was already open before installation.
2. Enable English captions and open chat. Confirm the intended recipient. Enter your full name, the complete reply and the teacher’s exact speaker label.
3. Click **Pick teacher’s caption**, then click the teacher’s spoken words. Select **Pick empty chat box** and click the empty message field.
4. Click **Test only** to check the caption preview without sending anything. Press **Off** when done.
5. When attendance begins, click **Start · 15 min**. Keep the tab visible and check chat for delivery. Press **Off** when attendance ends.

[See the full setup guide](QUICK_SETUP.md) for other sites and repeat sessions.

## Troubleshooting

- **Manifest missing** — Extract the ZIP first and select the inner folder containing manifest.json.
- **Developer mode unavailable** — A school or workplace may restrict extensions. Ask its administrator before installing.
- **Panel missing** — Check the extension is enabled in the same browser profile and that the meeting is running in a tab.
- **Updating** — Extract the new version into the same folder, click RollPing’s reload icon on the extensions page and refresh the meeting tab.
- **Uninstalling** — Choose **Remove** on the extensions page before deleting the folder.

## Optional developer tests

Only contributors need these steps. With Python 3.12 and Node.js installed, open PowerShell in the repository folder and run the commands below. The tests use a simulated meeting in Chromium.

```powershell
node --check roll.js
node --check background.js
py -3.12 -m venv .venv
.\.venv\Scripts\python.exe -m pip install playwright==1.56.0
.\.venv\Scripts\python.exe -m playwright install chromium
.\.venv\Scripts\python.exe tests\test_sessions.py
```
