import type { Paint } from "../Paint";

export class ColorPicker {
    private colorItems: HTMLDivElement[] = [];

    constructor(
        private paint: Paint,
        private colorBox: HTMLDivElement,
        private currentSelectedColor: HTMLDivElement,
        private colors: string[]
    ) {}

    public render(): void {
        for (const color of this.colors) {
            const colorItem = document.createElement("div");
            colorItem.className = "color-box-item";
            colorItem.style.backgroundColor = color;

            colorItem.addEventListener("click", () => {
                this.paint.color = color;
                this.currentSelectedColor.style.backgroundColor = color;
                this.currentSelectedColor.click();
            });

            this.colorBox.appendChild(colorItem);
            this.colorItems.push(colorItem);
        }
    }
}