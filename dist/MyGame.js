import { Game, GameFramework } from "./index.js";
export class Rectangle {
    constructor(x, y, color, speed) {
        this.width = 50;
        this.height = 50;
        this.x = x;
        this.y = y;
        this.color = color;
        this.speed = speed;
    }
    update(deltaTime) {
        this.x += deltaTime * this.speed;
        this.y += deltaTime * this.speed * (550 / 750);
        if (this.x > 800 - this.width) {
            this.x = 0;
            this.y = 0;
        }
    }
    render(ctx) {
        ctx.fillStyle = this.color;
        ctx.fillRect(this.x, this.y, this.width, this.height);
    }
}
export class Circle {
    constructor(x, y, color, speed) {
        this.width = 50;
        this.height = 50;
        this.radius = 25;
        this.x = x;
        this.y = y;
        this.color = color;
        this.speed = speed;
    }
    update(deltaTime) {
        this.x += deltaTime * this.speed;
        if (this.x > 800 - this.width) {
            this.x = 0;
        }
    }
    render(ctx) {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x + this.radius, this.y + this.radius, this.radius, 0, Math.PI * 2);
        ctx.fill();
    }
}
export class MyGame extends Game {
    constructor() {
        super(...arguments);
        this.rectangles = [];
        this.circles = [];
    }
    init() {
        this.rectangles = [];
        this.circles = [];
        const colors = [
            "red",
            "blue",
            "green",
            "orange",
            "purple",
            "yellow",
            "pink",
            "brown"
        ];
        // 8 Rechtecke erstellen
        for (let i = 0; i < 8; i++) {
            this.rectangles.push(new Rectangle(i * 100, i * 100 * (550 / 750), colors[i], 100));
        }
        // 2 Kreise erstellen
        for (let i = 0; i < 2; i++) {
            this.circles.push(new Circle(100 + i * 300, 150 + i * 300, "black", 150));
        }
    }
    update(deltaTime) {
        const objects = [
            ...this.rectangles,
            ...this.circles
        ];
        for (const object of objects) {
            object.update?.(deltaTime);
        }
    }
    render(ctx) {
        const objects = [
            ...this.rectangles,
            ...this.circles
        ];
        for (const object of objects) {
            object.render?.(ctx);
        }
    }
}
if (typeof document !== "undefined") {
    const game = new MyGame();
    const framework = new GameFramework(game, 800, 600, "canvas");
    framework.start();
}
