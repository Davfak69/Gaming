import { test } from "node:test";
import assert from "node:assert/strict";
import { Rectangle, Circle, MyGame } from "../dist/MyGame.js";

// Ein einfacher Canvas-Ersatz zeichnet die Aufrufe für die Tests auf.
function draw(object) {
    const rectangles = [];
    const circles = [];
    object.render({
        fillRect(...args) { rectangles.push(args); },
        beginPath() {},
        arc(...args) { circles.push(args); },
        fill() {},
    });
    return { rectangles, circles };
}

test("Rechteck bewegt sich in 1,5 Sekunden diagonal", () => {
    const r = new Rectangle(0, 0, "red", 100);
    r.update(1.5);
    assert.equal(r.x, 150);
    assert.ok(Math.abs(r.y - 110) < 1e-9);
});

test("Rechteck springt nach Überschreiten des Randes zum Ursprung", () => {
    const r = new Rectangle(740, 540, "red", 100);
    r.update(0.25);
    assert.deepEqual([r.x, r.y], [0, 0]);
});

test("Kreis bewegt sich horizontal", () => {
    const c = new Circle(100, 150, "black", 150);
    c.update(0.5);
    assert.deepEqual([c.x, c.y], [175, 150]);
});

test("Kreis startet am rechten Rand wieder links", () => {
    const c = new Circle(600, 150, "black", 150);
    c.update(1);
    assert.deepEqual([c.x, c.y], [750, 150]);
    c.update(0.01);
    assert.deepEqual([c.x, c.y], [0, 150]);
});

test("Rechteck zeichnet 50 mal 50 Pixel", () => {
    assert.deepEqual(draw(new Rectangle(150, 110, "red", 100)).rectangles, [[150, 110, 50, 50]]);
});

test("Kreis verwendet Mittelpunkt und Radius", () => {
    assert.deepEqual(draw(new Circle(100, 150, "black", 150)).circles,
        [[125, 175, 25, 0, Math.PI * 2]]);
});

test("Spiel zeichnet acht Rechtecke und zwei Kreise", () => {
    const game = new MyGame();
    game.init();
    const frame = draw(game);
    assert.equal(frame.rectangles.length, 8);
    assert.equal(frame.circles.length, 2);
});

test("Neustart setzt alle Positionen zurück und verdoppelt keine Figuren", () => {
    const game = new MyGame();
    game.init();
    const start = draw(game);
    game.update(1);
    game.init();
    assert.deepEqual(draw(game), start);
});

test("Spiel aktualisiert jede Figur genau einmal pro Schritt", () => {
    const game = new MyGame();
    game.init();
    const before = draw(game);
    game.update(0.1);
    const after = draw(game);
    assert.deepEqual(after.rectangles.map(r => r[0]), before.rectangles.map(r => r[0] + 10));
    assert.deepEqual(after.circles.map(c => c[0]), before.circles.map(c => c[0] + 15));
});

test("Rechteck bleibt bei x = 750 noch sichtbar", () => {
    const r = new Rectangle(600, 440, "blue", 100);
    r.update(1.5);
    assert.deepEqual([r.x, r.y], [750, 550]);
});

test("Ohne verstrichene Zeit bleiben alle Figuren an ihrem Platz", () => {
    const game = new MyGame();
    game.init();
    const before = draw(game);
    game.update(0);
    assert.deepEqual(draw(game), before);
});
