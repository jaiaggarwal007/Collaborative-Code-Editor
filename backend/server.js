const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json()); 

const executeRoute = require("./routes/execute"); 
app.use("/api", executeRoute);                     

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
  },
});

// roomId -> { code, users: { socketId -> username } }
const rooms = {};

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  // Join a room
  socket.on("join-room", ({ roomId, username }) => {
    socket.join(roomId);

    if (!rooms[roomId]) {
      rooms[roomId] = { code: "", users: {} };
    }

    rooms[roomId].users[socket.id] = username;

    // Send current code to the new user
    socket.emit("init-code", rooms[roomId].code);

    // Broadcast updated user list to room
    io.to(roomId).emit("room-users", Object.values(rooms[roomId].users));

    console.log(`${username} joined room ${roomId}`);
  });

  // Code change — last write wins
  socket.on("code-change", ({ roomId, code }) => {
    if (rooms[roomId]) {
      rooms[roomId].code = code;
    }
    socket.to(roomId).emit("code-update", code);
  });

  // Chat message
  socket.on("send-message", ({ roomId, username, message }) => {
    io.to(roomId).emit("receive-message", { username, message });
  });

  // Disconnect
  socket.on("disconnecting", () => {
    for (const roomId of socket.rooms) {
      if (rooms[roomId]) {
        delete rooms[roomId].users[socket.id];
        io.to(roomId).emit("room-users", Object.values(rooms[roomId].users));
      }
    }
  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});

const PORT = 3001;
server.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});