export class CanvasResizer {
    constructor(private canvas: HTMLCanvasElement) {}

    public resize(): void {
        const rect = this.canvas.getBoundingClientRect();
        const marginBottom = parseFloat(window.getComputedStyle(this.canvas).marginBottom) || 0;
        const newHeight = Math.floor(window.innerHeight - rect.top - marginBottom);
        const newWidth = Math.floor(window.innerWidth - 50);

        this.canvas.height = newHeight;
        this.canvas.width = newWidth;
    }

    public attachResizeListener() {
        window.addEventListener('resize', () => this.resize());
        this.resize();
    }
}
