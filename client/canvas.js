// Canvas related operations

const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const colorPicker = document.getElementById("colorPicker");
const brushSize = document.getElementById("brushSize");


let isDrawing = false;
let currentStroke = [];
let strokeHistory = []; // local history
let undoneStack = [];   // redo stack

// Auto resize canvas to fit screen
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight - 55;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

// Start drawing
canvas.addEventListener("mousedown", (e) => {
    isDrawing = true;
    currentStroke = [];
    addPoint(e);
});
canvas.addEventListener("mousemove", (e) => {
    if (!isDrawing) return;
    addPoint(e);
});
canvas.addEventListener("mouseup", endStroke);
canvas.addEventListener("mouseleave", endStroke);

// Touch events for phone/tablet
canvas.addEventListener("touchstart", (e) => {
    e.preventDefault();
    isDrawing = true;
    currentStroke = [];
    addPoint(e.touches[0]);
});
canvas.addEventListener("touchmove", (e) => {
    e.preventDefault();
    if (!isDrawing) return;
    addPoint(e.touches[0]);
});
canvas.addEventListener("touchend", endStroke);

function addPoint(e) {
    const x = e.clientX;
    const y = e.clientY - 55;

    const point = {
        x,
        y,
        color: colorPicker.value,
        size: brushSize.value,
    };

    currentStroke.push(point);
    drawLine(point);

    emitCursorPosition(x, y);
}

function endStroke() {
    if (!isDrawing) return;
    isDrawing = false;

    const strokeObject = {
        id: crypto.randomUUID(),
        points: currentStroke,
        color: colorPicker.value,
        size: brushSize.value
    };

    strokeHistory.push(strokeObject);
    emitStroke(strokeObject);
}

// Draw line segment
function drawLine(p) {
    ctx.lineWidth = p.size;
    ctx.lineCap = "round";
    ctx.strokeStyle = p.color;

    ctx.beginPath();
    const last = currentStroke[currentStroke.length - 2] || p;
    ctx.moveTo(last.x, last.y);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
}

// Reapply stroke from remote user
function applyStroke(stroke) {
    strokeHistory.push(stroke);
    redrawFromHistory(strokeHistory);
}

// Undo remove
function removeStroke(opId) {
    strokeHistory = strokeHistory.filter((s) => s.id !== opId);
    redrawFromHistory(strokeHistory);
}

function clearCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
}

// Redraw entire canvas
function redrawFromHistory(history) {
    clearCanvas();
    history.forEach(stroke => {
        stroke.points.forEach(point => {
            drawLine(point);
        });
    });
}

// Cursor indicator of other users
function drawCursor(id, pos) {
    const cursorCanvas = document.getElementById(id) || document.createElement("div");
    cursorCanvas.id = id;
    cursorCanvas.className = "user-cursor";
    cursorCanvas.style.left = pos.x + "px";
    cursorCanvas.style.top = pos.y + "px";
    document.body.appendChild(cursorCanvas);
}
