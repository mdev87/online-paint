import "./style.css"
import Alpine from "alpinejs"
import { Paint } from "./Paint"
import { CanvasResizer } from "./core/CanvasResizer"
import { ColorPicker } from "./core/ColorPicker"
import { DrawingSynchronizer } from "./core/DrawingSynchronizer"

Alpine.start()

const canvas = document.getElementById("canvas") as HTMLCanvasElement;
const colorBox = document.getElementById("colorBox") as HTMLDivElement;
const currentSelectedColor = document.getElementById("currentColor") as HTMLDivElement;
const clearButton = document.getElementById("clearButton") as HTMLDivElement;

const paint = new Paint(canvas, "#000000");

const resizer = new CanvasResizer(canvas);
resizer.attachResizeListener();

const colors = ["#FF5733", "#33FF57", "#3357FF", "#F1C40F", "#9B59B6", "#1ABC9C", "#E74C3C", "#2ECC71", "#3498DB", "#E67E22", "#E84393", "#D35400", "#16A085", "#2980B9", "#8E44AD", "#C0392B", "#27AE60", "#F39C12", "#BDC3C7", "#34495E", "#7F8C8D", "#95A5A6", "#FF6B6B", "#6BCB77", "#4D96FF", "#FFC300", "#FF5733", "#C70039", "#900C3F", "#581845", "#00B894", "#00CEC9", "#0984E3", "#6C5CE7", "#FD79A8", "#E17055", "#D63031", "#74B9FF", "#55EFC4", "#81ECEC", "#000000",];
const picker = new ColorPicker(paint, colorBox, currentSelectedColor, colors);
picker.render();

const sync = new DrawingSynchronizer('http://localhost:3000',paint, () => currentSelectedColor.style.backgroundColor);
clearButton.addEventListener("click", () => sync.clearCanvasAndBroadcast());
