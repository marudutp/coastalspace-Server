import http from "node:http";
import express from "express";
import { Server } from "colyseus";
import { WebSocketTransport } from "@colyseus/ws-transport";
import { WorldRoom } from "./rooms/WorldRoom.js";

const app = express();
const server = http.createServer(app);

try {
    const gameServer = new Server({
        transport: new WebSocketTransport({ server })
    });

    gameServer.define("world", WorldRoom);

    const PORT = 2567;
    server.listen(PORT, () => {
        console.log("COASTALSPACE server running on", PORT);
    });
} catch (err) {
    console.error("BOOT ERROR:", err);
}
