export class Paint {
    public canvas: HTMLCanvasElement;
    public ctx: CanvasRenderingContext2D;
    public strokeWidth = 4;
    public color = "#000000";
    public isDrawing = false;
    public isCurrentUserDrawing = true;
    public whenDrawing: (point: [number, number]) => void = () => { };

    constructor(canvas: HTMLCanvasElement, color: string) {
        this.canvas = canvas;
        this.ctx = canvas.getContext("2d")!;
        this.color = color;

        this.setupListeners();
    }

    private getPoint(e: MouseEvent | TouchEvent): [number, number] {
        if (e instanceof MouseEvent) {
            return [e.offsetX, e.offsetY];
        } else {
            const rect = this.canvas.getBoundingClientRect();
            const touch = e.targetTouches[0];
            return [touch.clientX - rect.left, touch.clientY - rect.top];
        }
    }

    private draw(point: [number, number]) {
        this.ctx.strokeStyle = this.color;
        this.ctx.lineWidth = this.strokeWidth;
        this.ctx.lineCap = "round";
        this.ctx.lineJoin = "round";
        // this.ctx.beginPath();
        // this.ctx.moveTo(point[0], point[1]);
        this.ctx.lineTo(point[0], point[1]);
        this.ctx.stroke();
    }

    private setupListeners() {
        const startDraw = (e: MouseEvent | TouchEvent) => {
            this.isDrawing = true;
            const point = this.getPoint(e);
            this.ctx.beginPath();
            this.ctx.moveTo(point[0], point[1]);
            this.draw(point);
        };

        const drawing = (e: MouseEvent | TouchEvent) => {
            if (!this.isDrawing) return;
            e.preventDefault();
            const point = this.getPoint(e);

            if (!this.isCurrentUserDrawing) {
                this.ctx.beginPath();
                this.ctx.moveTo(point[0], point[1]);
                this.isCurrentUserDrawing = true;
            }

            this.draw(point);
            this.whenDrawing(point);
        };

        const endDraw = () => {
            this.isDrawing = false;
            this.ctx.beginPath();
        };

        this.canvas.addEventListener("mousedown", startDraw);
        this.canvas.addEventListener("mousemove", drawing);
        this.canvas.addEventListener("mouseup", endDraw);
        this.canvas.addEventListener("touchstart", startDraw);
        this.canvas.addEventListener("touchmove", drawing);
        this.canvas.addEventListener("touchend", endDraw);
    }

    public clearPaint() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }
}