import { Server } from "socket.io";
import http from "node:http";
import express from "express";

const app = express();
const httpServer = http.createServer(app);
app.use(express.static("public"));

const io = new Server(httpServer, {
    cors: {
        origin: "*",
    },
});

let drawHistory = [];

io.on("connection", (socket) => {
    console.log("connected:", socket.id);

    socket.emit("history", drawHistory);

    socket.on("clear-history", () => {
        drawHistory = [];
        socket.broadcast.emit("clear-history", drawHistory);
    });

    socket.on("draw", (data) => {
        data.id = socket.id;
        drawHistory.push(data);
        socket.broadcast.emit("draw", data);
    });

    socket.on("disconnect", (data) => {
        console.log("disconnected:", socket.id);
    });
});

httpServer.listen(3000, () => {
    console.log(
        `Go to http://localhost:${httpServer.address().port}`
    );
});
