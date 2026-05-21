const canvas = document.getElementById('ball-game');
const ctx = canvas.getContext("2d");
let raf;
let keyW = false;
let keyA = false;
let keyD = false;
const groundLevel = 275;
const ball = {
    x: 50,
    y: groundLevel,
    vx: 2,
    vy: 0,
    jumpVelocity: -10,
    gravity: 0.5, 
    radius: 25,
    color: "blue",
    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2, true);
        ctx.closePath();
        ctx.fillStyle = this.color;
        ctx.fill();
    }
}
const platform = {
    x: 300,
    y: groundLevel - 8,
    width: 200,
    height: 20,
    color: "red",
    draw() {
        ctx.fillStyle = this.color
        ctx.fillRect(this.x, this.y, this.width, this.height);
    }
}
function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ball.draw();
    platform.draw();
    if (keyA) {
        ball.x = Math.max(ball.x - ball.vx, ball.radius);
    }
    if (keyD) {
        ball.x = Math.min(ball.x + ball.vx, canvas.width - ball.radius);
    }
    if (keyW) {
        ball.vy += ball.gravity;
        ball.y += ball.vy;
        if (ball.y >= groundLevel) {
            ball.y = groundLevel;
            ball.vy = 0;
            keyW = false;
        }
    }
    ball.y = Math.min(ball.y + ball.gravity, canvas.height - ball.radius);
    raf = window.requestAnimationFrame(draw)

}

document.addEventListener("keydown", (event) => {
    const keyName = event.key;
    const wasMoving = keyA || keyD || keyW;
    if (keyName == 'a') keyA = true;
    if (keyName == 'd') keyD = true;
    if (keyName == 'w' && !keyW) {
        ball.vy = ball.jumpVelocity;
        keyW = true;
    }
    if (!wasMoving && (keyA || keyD || keyW) && !raf) {
        raf = window.requestAnimationFrame(draw)
    }
})
document.addEventListener("keyup", (event) => {
    const keyName = event.key;
    if (keyName == 'a') keyA = false;
    if (keyName == 'd') keyD = false;
    if (!keyA && !keyD && !keyW) {
        window.cancelAnimationFrame(raf)
        raf = null;
    }
})
ball.draw();
platform.draw();