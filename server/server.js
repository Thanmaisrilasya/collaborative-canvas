const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const path = require("path");
const RoomManager = require("./rooms");

const app = express();
app.use(express.static(path.join(__dirname, "..", "client")));

const server = http.createServer(app);
const io = new Server(server);

const rooms = new RoomManager();

io.on("connection", (socket) => {
    socket.on("join", ({ roomId }) => {
        socket.join(roomId);
        rooms.addUser(roomId, socket.id);
        socket.emit("init", {
            operations: rooms.getOperations(roomId),
            users: rooms.getUsers(roomId),
        });

        io.to(roomId).emit("users", rooms.getUsers(roomId));
    });

    socket.on("stroke", (stroke) => {
        const roomId = rooms.getUserRoom(socket.id);
        rooms.addStroke(roomId, stroke);
        socket.to(roomId).emit("stroke", stroke);
    });

    socket.on("undo", ({ opId }) => {
        const roomId = rooms.getUserRoom(socket.id);
        rooms.removeStroke(roomId, opId);
        io.to(roomId).emit("revoke", opId);
    });

    socket.on("redo", (opId) => {
        const roomId = rooms.getUserRoom(socket.id);
        const redoStroke = rooms.restoreStroke(roomId, opId);
        io.to(roomId).emit("restore", redoStroke);
    });

    socket.on("clear", () => {
        const roomId = rooms.getUserRoom(socket.id);
        rooms.clear(roomId);
        io.to(roomId).emit("clear");
    });

    socket.on("cursor", (pos) => {
        const roomId = rooms.getUserRoom(socket.id);
        socket.to(roomId).emit("cursor", { id: socket.id, pos });
    });

    socket.on("disconnect", () => {
        const roomId = rooms.removeUser(socket.id);
        io.to(roomId).emit("users", rooms.getUsers(roomId));
    });
});

server.listen(3000, () => console.log("✅ Server running on http://localhost:3000"));
