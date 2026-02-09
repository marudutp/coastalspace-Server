import express from "express";
import https from "https";
import fs from "fs";
import path from "path";
import { Server } from "colyseus";
import { monitor } from "@colyseus/monitor";
import { WorldRoom } from "./rooms/WorldRoom.js";

const app = express();
// import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// optional: static client build
app.use(express.static(path.join(__dirname, "public")));

const options = {
    key: fs.readFileSync("./cert/localhost+3-key.pem"),
    cert: fs.readFileSync("./cert/localhost+3.pem"),
};

const httpsServer = https.createServer(options, app);

const gameServer = new Server({
    server: httpsServer,
});

gameServer.define("world", WorldRoom);

app.use("/colyseus", monitor());

const PORT = 2567;

httpsServer.listen(PORT, () => {
    console.log(`✅ Colyseus marudut HTTPS running on ${PORT}`);
});
