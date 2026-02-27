const player = document.getElementById("player");
const game = document.getElementById("game");
const scoreEl = document.getElementById("score");
const timeEl = document.getElementById("time");
const gameOver = document.getElementById("gameOver");

let x = 0;
let y = 0;
let score = 0;
let time = 40;

const step = 20;
const size = 400;

document.addEventListener("keydown", (e) => {
    if (time <= 0) return;

    if (e.key === "ArrowRight" && x < size - 30) x += step;
    if (e.key === "ArrowLeft" && x > 0) x -= step;
    if (e.key === "ArrowDown" && y < size - 30) y += step;
    if (e.key === "ArrowUp" && y > 0) y -= step;

    player.style.left = x + "px";
    player.style.top = y + "px";

    checkCollision();
});

function createFood() {
    const food = document.createElement("div");
    food.classList.add("food");

    food.style.left = Math.floor(Math.random() * 380) + "px";
    food.style.top = Math.floor(Math.random() * 380) + "px";

    game.appendChild(food);
}

function checkCollision() {
    const foods = document.querySelectorAll(".food");

    foods.forEach(food => {
        const fx = parseInt(food.style.left);
        const fy = parseInt(food.style.top);    

        if (Math.abs(fx - x) < 20 && Math.abs(fy - y) < 20) {
            food.remove();
            score++;
            scoreEl.textContent = score;
            createFood();
        }
    });
}

for (let i = 0; i < 5; i++) {
    createFood();
}

const timer = setInterval(() => {
    time--;
    timeEl.textContent = time;

    if (time <= 0) {
        clearInterval(timer);
        gameOver.style.display = "block";
    }
}, 1000);