chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "highlightText",
    title: "Highlight Text",
    contexts: ["selection"]
  });

  chrome.contextMenus.create({
    id: "underlineText",
    title: "Underline Text",
    contexts: ["selection"]
  });

  chrome.contextMenus.create({
    id: "strikethroughText",
    title: "Strikethrough Text",
    contexts: ["selection"]
  });
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (!info.menuItemId || !tab.id) return;

  chrome.scripting.executeScript({
    target: { tabId: tab.id },
    func: applyStyle,
    args: [info.menuItemId]
  });
});

// This function runs in the page context
function applyStyle(style) {
  const selection = window.getSelection();
  if (!selection || selection.toString().trim() === "") return;

  const range = selection.getRangeAt(0);
  const span = document.createElement("span");

  span.className = "text-formatter";

  if (style === "highlightText") {
    span.style.backgroundColor = "yellow";
  } else if (style === "underlineText") {
    span.style.textDecoration = "underline";
  } else if (style === "strikethroughText") {
    span.style.textDecoration = "line-through";
  }

  try {
    range.surroundContents(span);
  } catch (e) {
    console.warn("Cannot surround selection:", e);
  }

  selection.removeAllRanges();
}
