const DrawingState = require("./drawing-state");

class RoomManager {
    constructor() {
        this.rooms = new Map();
        this.userRoomMap = new Map();
    }

    ensureRoom(roomId) {
        if (!this.rooms.has(roomId)) {
            this.rooms.set(roomId, new DrawingState());
        }
    }

    addUser(roomId, userId) {
        this.ensureRoom(roomId);
        this.userRoomMap.set(userId, roomId);
        this.rooms.get(roomId).users.add(userId);
    }

    removeUser(userId) {
        const roomId = this.userRoomMap.get(userId);
        if (!roomId) return;
        this.rooms.get(roomId).users.delete(userId);
        this.userRoomMap.delete(userId);
        return roomId;
    }

    getUsers(roomId) {
        return [...this.rooms.get(roomId).users];
    }

    getUserRoom(userId) {
        return this.userRoomMap.get(userId);
    }

    addStroke(roomId, stroke) {
        this.rooms.get(roomId).addStroke(stroke);
    }

    removeStroke(roomId, opId) {
        this.rooms.get(roomId).undo(opId);
    }

    restoreStroke(roomId, opId) {
        return this.rooms.get(roomId).redo(opId);
    }

    getOperations(roomId) {
        return this.rooms.get(roomId).history;
    }

    clear(roomId) {
        this.rooms.get(roomId).clear();
    }
}

module.exports = RoomManager;
