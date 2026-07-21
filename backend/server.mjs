import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import http from "http";
import { Server } from "socket.io";

import connectDB from "./config/db.mjs";

import authRoutes from "./routes/authRoutes.mjs";
import donationRoutes from "./routes/donationRoutes.mjs";
import requestRoutes from "./routes/requestRoutes.mjs";
import notificationRoutes from "./routes/notificationRoutes.mjs";
import adminRoutes from "./routes/adminRoutes.mjs";

dotenv.config();

// Connect MongoDB
connectDB();

const app = express();

const server = http.createServer(app);

// Socket.IO setup
export const io = new Server(server, {
    cors: {
        origin: ["https://foodbridge-tau.vercel.app"],
        methods: [
            "GET",
            "POST",
            "PUT",
            "PATCH",
            "DELETE",
        ],
    },
});

// Export online users
export const onlineUsers = new Map();

// Middleware
app.use(cors());

app.use(express.json());

app.use(
    express.urlencoded({
        extended: true,
    })
);

// Socket connection
io.on("connection", (socket) => {
    console.log(
        `✅ User connected: ${socket.id}`
    );

    socket.on("join", (userData) => {
        const { userId, role } =
            userData;

        onlineUsers.set(
            userId,
            socket.id
        );

        socket.join(userId);

        socket.join(role);

        console.log(
            `${userId} joined as ${role}`
        );

        console.log(
            "Online users:",
            onlineUsers.size
        );
    });

    socket.on("disconnect", () => {
        console.log(
            `❌ Disconnected: ${socket.id}`
        );

        for (const [
            userId,
            socketId,
        ] of onlineUsers.entries()) {
            if (
                socketId === socket.id
            ) {
                onlineUsers.delete(
                    userId
                );
                break;
            }
        }
    });
});

// API routes
app.use(
    "/api/auth",
    authRoutes
);

app.use(
    "/api/donations",
    donationRoutes
);

app.use(
    "/api/requests",
    requestRoutes
);

app.use(
    "/api/notifications",
    notificationRoutes
);

app.use(
    "/api/admin",
    adminRoutes
);

// Health check
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message:
            "FoodBridge API is running 🚀",
    });
});

// 404
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message:
            "Route not found",
    });
});

// Error handler
app.use(
    (
        err,
        req,
        res,
        next
    ) => {
        console.error(
            err.stack
        );

        res.status(500).json({
            success: false,
            message:
                err.message ||
                "Internal server error",
        });
    }
);

const PORT =
    process.env.PORT || 3000;

server.listen(PORT, () => {
    console.log(
        `Server running on http://localhost:${PORT}`
    );
});