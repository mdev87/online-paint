import { io, Socket } from "socket.io-client";
import type { DrawData } from "../types/DrawData";
import { Paint } from "../Paint";

export class DrawingSynchronizer {
    private socket: Socket;
    private lastPoints: Record<string, [number, number]> = {};
    private isNewLine = false;

    constructor(socketIOAddr: string, private paint: Paint, private currentColor: () => string) {
        this.socket = io(socketIOAddr);
        this.setupListeners();
        this.setupEvents();
    }

    private setupEvents() {
        const startLine = () => { this.isNewLine = true };
        this.paint.canvas.addEventListener('mousedown', startLine);
        this.paint.canvas.addEventListener('touchstart', startLine);

        this.paint.whenDrawing = (point) => {
            this.socket.emit("draw", {
                x: point[0],
                y: point[1],
                isNewLine: this.isNewLine,
                color: this.currentColor()
            });

            this.isNewLine = false;
        };
    }

    private drawLine(data: DrawData) {
        this.paint.isCurrentUserDrawing = false;
        this.paint.ctx.strokeStyle = data.color;
        this.paint.ctx.lineWidth = this.paint.strokeWidth;
        this.paint.ctx.lineCap = "round";
        this.paint.ctx.lineJoin = "round";
        this.paint.ctx.beginPath();

        if (data.isNewLine) {
            this.paint.ctx.moveTo(data.x, data.y);
        } else {
            this.paint.ctx.moveTo(...this.lastPoints[data.id]);
        }
        this.paint.ctx.lineTo(data.x, data.y);
        this.paint.ctx.stroke();

        this.lastPoints[data.id] = [data.x, data.y];
    }


    private setupListeners() {
        this.socket.on("draw", (data: DrawData) => this.drawLine(data));
        this.socket.on("history", (history: DrawData[]) => {
            history.forEach((data) => this.drawLine(data));
        });
        this.socket.on("clear-history", () => this.paint.clearPaint());
    }

    public clearCanvasAndBroadcast() {
        this.paint.clearPaint();
        this.socket.emit("clear-history");
    }
}
