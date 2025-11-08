// UI event bindings

document.getElementById("undoBtn").addEventListener("click", () => {
    if (strokeHistory.length === 0) return;
    const lastStroke = strokeHistory.pop();
    undoneStack.push(lastStroke);
    emitUndo(lastStroke.id);
    redrawFromHistory(strokeHistory);
});

document.getElementById("redoBtn").addEventListener("click", () => {
    if (undoneStack.length === 0) return;
    const redoStroke = undoneStack.pop();
    strokeHistory.push(redoStroke);
    emitRedo(redoStroke.id);
    applyStroke(redoStroke);
});

document.getElementById("clearBtn").addEventListener("click", () => {
    strokeHistory = [];
    undoneStack = [];
    emitClear();
    clearCanvas();
});

// Update online user indicator
function updateUserCount(users) {
    document.getElementById("userCount").textContent = `Users online: ${users.length}`;
}
