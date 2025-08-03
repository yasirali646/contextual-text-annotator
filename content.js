let stickyCount = 0;

document.addEventListener("keydown", (event) => {
  const activeTag = document.activeElement.tagName;
  if (["INPUT", "TEXTAREA"].includes(activeTag)) return;
  const key = event.key.toLowerCase();

  if (key === "h") {
    formatSelectedText("highlight");
  } else if (key === "u") {
    formatSelectedText("underline");
  } else if (key === "s") {
    formatSelectedText("strikethrough");
  } else if (key === "p") {
    makeStickyNote();
   console.log("Sticky note created with selected text.");
  }
});

function formatSelectedText(type) {
  const selection = window.getSelection();
  if (!selection || selection.toString().trim() === "") return;

  const range = selection.getRangeAt(0);
  const span = document.createElement("span");

  if (type === "highlight") {
    span.style.backgroundColor = "yellow";
  } else if (type === "underline") {
    span.style.textDecoration = "underline";
  } else if (type === "strikethrough") {
    span.style.textDecoration = "line-through";
  }

  span.className = "text-formatter";

  try {
    range.surroundContents(span);
    selection.removeAllRanges();
  } catch (e) {
    console.warn("Cannot apply style to selected text:", e);
  }
}

function makeStickyNote() {
  const selection = window.getSelection();
  const text = selection.toString().trim();
  if (!text) return;

  const sticky = document.createElement("div");
  sticky.className = "sticky-note";
  sticky.textContent = text;

  // Append temporarily to measure height
  sticky.style.visibility = "hidden";
  sticky.style.top = "0px";
  sticky.style.left = "0px";
  document.body.appendChild(sticky);

  // Find total height of existing stickies
  const existingStickies = document.querySelectorAll(".sticky-note");
  let totalHeight = 10; // start with 10px top spacing
for (let i = 0; i < existingStickies.length - 1; i++) {
    const note = existingStickies[i];
    const rect = note.getBoundingClientRect();
    totalHeight += rect.height + 10; // 10px gap after each
}

  // Set final position & make visible
  sticky.style.top = `${totalHeight}px`;
  sticky.style.left = "10px";
  sticky.style.visibility = "visible";
}
