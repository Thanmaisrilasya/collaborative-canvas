class DrawingState {
    constructor() {
        this.history = [];
        this.undoStack = [];
        this.users = new Set();
    }

    addStroke(stroke) {
        this.history.push(stroke);
    }

    undo(opId) {
        const index = this.history.findIndex(stroke => stroke.id === opId);
        if (index !== -1) {
            const removed = this.history.splice(index, 1)[0];
            this.undoStack.push(removed);
        }
    }

    redo(opId) {
        const index = this.undoStack.findIndex(stroke => stroke.id === opId);
        if (index !== -1) {
            const stroke = this.undoStack.splice(index, 1)[0];
            this.history.push(stroke);
            return stroke;
        }
    }

    clear() {
        this.history = [];
        this.undoStack = [];
    }
}

module.exports = DrawingState;
