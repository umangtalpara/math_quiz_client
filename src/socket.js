/**
 * socket.js — Socket.IO client singleton
 * 
 * A single shared socket connection is exported so all components
 * use the same socket instance, preventing multiple connections.
 * 
 * The backend URL is read from VITE_BACKEND_URL env variable,
 * making it easy to swap between local and production deployments.
 */
import { io } from "socket.io-client";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:3001";

const socket = io(BACKEND_URL, {
    // Reconnect automatically on disconnect
    reconnection: true,
    reconnectionAttempts: Infinity,
    reconnectionDelay: 1000,
    reconnectionDelayMax: 5000,
    // Timeout before considering a connection failed
    timeout: 10000,
});

export default socket;
