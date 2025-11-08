# System Architecture — Collaborative Drawing Canvas

This document explains how the drawing data flows between client and server
and how undo/redo/clear actions are synchronized across all users.

---

# How It Works


(User draws on canvas)
       ↓
canvas.js captures the stroke
       ↓
websocket.js sends data to server via WebSocket
       ↓
server.js receives stroke data
       ↓
Broadcasts drawing data to all users
       ↓
Other clients update their canvas


---

# Components Overview

| File | Role |
|------|------|
| `index.html` | UI (canvas + controls/buttons) |
| `style.css` | Styling layout of canvas and toolbar |
| `canvas.js` | Handles drawing, tracks mouse movements |
| `websocket.js` | Opens WebSocket connection using Socket.IO |
| `main.js` | Handles button clicks (undo, redo, clear) |
| `server.js` | Manages connections & broadcasting drawing events |
| `rooms.js` | Tracks users connected & room management |
| `drawing-state.js` | Stores strokes for undo/redo operations |

---

# Stroke Data Structure

Each stroke sent to server is stored like:

json
{
  "id": "stroke-123",
  "color": "#ff0000",
  "size": 5,
  "points": [
    { "x": 120, "y": 300 },
    { "x": 121, "y": 305 }
  ]
}


---

# Undo / Redo Logic


Undo button clicked
      ↓
main.js sends event "undo" to server
      ↓
server removes last stroke from stroke history
      ↓
server broadcasts updated stroke list to all users
      ↓
all canvases re-render strokes


Redo works exactly the same, but instead adds back a removed stroke.

---

# Clear Canvas Logic

```
Clear button clicked
      ↓
main.js sends "clearCanvas" event
      ↓
server wipes stroke history
      ↓
server notifies all clients
      ↓
all canvases clear


---

 # Why WebSockets?

REST API doesn't push live updates,
WebSockets provide **realtime bi-directional communication**.

---

# Summary

- Server keeps track of history of strokes.
- Clients update instantly when new strokes arrive.
- Undo/Redo/Clear are **synchronized for all users**.
