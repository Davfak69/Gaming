//This is a test game that demonstrates the usage of the GameFramework and Game classes. It creates a simple game with rectangles and circles that move across the screen.
import { Game, GameFramework } from "./index.js";
import type { GameObject } from "./index.js";

export class Rectangle implements GameObject {
    public x: number;
    public y: number;
    public width: number = 50;
    public height: number = 50;

    private color: string;
    private speed: number;

    constructor(x: number, y: number, color: string, speed: number) {
        this.x = x;
        this.y = y;
        this.color = color;
        this.speed = speed;
    }

    update(deltaTime: number): void {
        this.x += deltaTime * this.speed;
        this.y += deltaTime * this.speed * (550 / 750);

        if (this.x > 800 - this.width) {
            this.x = 0;
            this.y = 0;
        }
    }

    render(ctx: CanvasRenderingContext2D): void {
        ctx.fillStyle = this.color;
        ctx.fillRect(this.x, this.y, this.width, this.height);
    }
}

export class Circle implements GameObject {
    public x: number;
    public y: number;
    public width: number = 50;
    public height: number = 50;

    private color: string;
    private speed: number;
    private radius: number = 25;

    constructor(x: number, y: number, color: string, speed: number) {
        this.x = x;
        this.y = y;
        this.color = color;
        this.speed = speed;
    }

    update(deltaTime: number): void {
        this.x += deltaTime * this.speed;

        if (this.x > 800 - this.width) {
            this.x = 0;
        }
    }

    render(ctx: CanvasRenderingContext2D): void {
        ctx.fillStyle = this.color;
        ctx.beginPath();

        ctx.arc(
            this.x + this.radius,
            this.y + this.radius,
            this.radius,
            0,
            Math.PI * 2
        );

        ctx.fill();
    }
}

export class MyGame extends Game {
    private rectangles: Rectangle[] = [];
    private circles: Circle[] = [];

    init(): void {
        this.rectangles = [];
        this.circles = [];

        const colors: string[] = [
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
            this.rectangles.push(
                new Rectangle(
                    i * 100,
                    i * 100 * (550 / 750),
                    colors[i],
                    100
                )
            );
        }

        // 2 Kreise erstellen
        for (let i = 0; i < 2; i++) {
            this.circles.push(
                new Circle(
                    100 + i * 300,
                    150 + i * 300,
                    "black",
                    150
                )
            );
        }
    }

    update(deltaTime: number): void {
        const objects: GameObject[] = [
            ...this.rectangles,
            ...this.circles
        ];

        for (const object of objects) {
            object.update?.(deltaTime);
        }
    }

    render(ctx: CanvasRenderingContext2D): void {
        const objects: GameObject[] = [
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
