// Temporary access to another meeting site only after a toolbar click.
chrome.action.onClicked.addListener(async ({id: tabId}) => {
  try {
    await chrome.scripting.executeScript({target: {tabId}, files: ['roll.js']})
    await chrome.action.setBadgeText({tabId, text: ''})
  } catch {
    await chrome.action.setBadgeText({tabId, text: '!'})
  }
})
