import { io } from "socket.io-client";
import { SOCKET_URL } from "../utils/constants";

let socket = null;

export function connectSocket({ userId, role }) {
  if (socket?.connected) return socket;
  socket = io(SOCKET_URL, {
    transports: ["websocket"],
    autoConnect: true,
    reconnection: true,
  });
  socket.on("connect", () => {
    console.log("✅ Socket connected:", socket.id);

    socket.emit("join", {
      userId,
      role,
    });
  });

  socket.on("disconnect", () => {
    console.log("❌ Socket disconnected");
  });

  socket.on("connect_error", (err) => {
    console.log("🚨 Socket error:", err.message);
  });
  return socket;
}

export function getSocket() {
  return socket;
}

export function disconnectSocket() {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
}
