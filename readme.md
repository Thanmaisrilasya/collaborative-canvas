 # Collaborative Drawing Canvas (Real-Time Whiteboard)

A real-time collaborative drawing app where multiple users can draw on a shared canvas using WebSockets (Socket.IO).  
Supports live drawing, color selection, brush size, undo, redo, clear canvas, and shows active user count.

---
 # Features

| Feature |                         | Description |

|  Live real-time drawing | All users draw on shared canvas     |
| Brush customization     | Color & brush size picker           |
|  Undo / Redo            | Restores or reverts last stroke     |
|  Clear canvas           | Clears drawing for everyone         |
|  User count             | Shows number of connected users     |
|  WebSocket based        | Uses Socket.IO (backend + frontend) |

---

 # Folder Structure


collaborative-canvas/
├── client/
│   ├── index.html
│   ├── style.css
│   ├── websocket.js
│   ├── canvas.js
│   └── main.js
├── server/
│   ├── server.js
│   ├── rooms.js
│   └── drawing-state.js
├── package.json
├── README.md
└── ARCHITECTURE.md


---

# How to Run

 # Install required packages

```sh
npm install
```

 # Run server

```sh
npm start
```

# Open browser and visit

 http://localhost:3000/

---

# Notes

- Undo/Redo works on a stroke basis, not a point basis.
- Clearing canvas clears it for **all users** connected.

---

# Technologies Used

| Component|      | Technology |

| Frontend        | HTML, CSS, JavaScript        |
| Backend         | Node.js (Express), Socket.IO |
| Communication   | WebSockets                   |

---

Developed as part of a Real-Time Systems / Cloud / Networking Assignment.
