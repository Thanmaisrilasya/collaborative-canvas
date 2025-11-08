// WebSocket (socket.io) connection handler

const socket = io(); // auto connects to same server origin

let myUserId = null;

// Join default room
socket.emit("join", { roomId: "default" });

// Receive initialization (existing strokes + users)
socket.on("init", ({ operations, users }) => {
    myUserId = socket.id;
    redrawFromHistory(operations);
    updateUserCount(users);
});

// Receive stroke from other users
socket.on("stroke", (data) => {
    applyStroke(data);
});

// Undo broadcast
socket.on("revoke", (opId) => {
    removeStroke(opId);
});

// Redo broadcast
socket.on("restore", (stroke) => {
    applyStroke(stroke);
});

// Clear canvas
socket.on("clear", () => {
    clearCanvas();
});

// Cursor location of other users
socket.on("cursor", ({ id, pos }) => {
    drawCursor(id, pos);
});

// Update users online count
socket.on("users", (users) => {
    updateUserCount(users);
});

// Send cursor positions
function emitCursorPosition(x, y) {
    socket.emit("cursor", { x, y });
}

// Send brush stroke
function emitStroke(stroke) {
    socket.emit("stroke", stroke);
}

// Undo action
function emitUndo(opId) {
    socket.emit("undo", { opId });
}

// Redo action
function emitRedo(opId) {
    socket.emit("redo", { opId });
}

// Clear action
function emitClear() {
    socket.emit("clear");
}
