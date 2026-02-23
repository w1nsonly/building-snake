// Creating a black border within our canvas
let canvas = document.getElementById("gameCanvas") // the HTML drawing canvas (drawing board)
let ctx = canvas.getContext("2d") // 2d drawing context of the canvas (pen)
canvas.style.border = "1px solid black"

// Representing our snake
// Each x coordinate is 10 apart
let snake = [ 
    {x: 150, y: 150}, // head
    {x: 140, y: 150}, 
    {x: 130, y: 150}, 
    {x: 120, y: 150},
    {x: 110, y: 150} // tail
];

let score = 0;
let changingDirection = false;

// Velocity
let dx = 10
let dy = 0

// draws rectangle
function drawSnakePart(snakePart) {
    ctx.fillStyle = 'lightgreen';
    ctx.strokeStyle = 'darkgreen';
    ctx.fillRect(snakePart.x, snakePart.y, 10, 10); // Fill Rectangle (starting X position, starting Y position, width, height)
    ctx.strokeRect(snakePart.x, snakePart.y, 10, 10) // Draws border outline of the rectangle
}

function changeDirection(event) {
    // If using event.keyCode and key. Arrow keys return numbers if using keyCode
    // const LEFT_KEY = 37;
    // const RIGHT_KEY = 39;
    // const UP_KEY = 38;
    // const DOWN_KEY = 40;

    if (changingDirection) return;
    changingDirection = true;

    // If using event.key which is modern replacement
    const LEFT_KEY = "ArrowLeft";
    const RIGHT_KEY = "ArrowRight";
    const UP_KEY = "ArrowUp";
    const DOWN_KEY = "ArrowDown";

    const keyPressed = event.key
    const goingLeft = dx === -10;
    const goingRight = dx === 10;
    const goingUp = dy === -10;
    const goingDown = dy === 10;

    if (keyPressed == LEFT_KEY && !goingRight) {
        console.log(keyPressed)
        dx = -10;
        dy = 0;
    } 
    if (keyPressed == RIGHT_KEY && !goingLeft) {
        console.log(keyPressed)
        dx = 10;
        dy = 0;
    }
    if (keyPressed == UP_KEY && !goingDown) {
        console.log(keyPressed)
        dx = 0;
        dy = -10;
    } 
    if (keyPressed == DOWN_KEY && !goingUp) {
        console.log(keyPressed)
        dx = 0;
        dy = 10;
    }
}
// Generating food for the snake
// Need two numbers; one for X coordinate, one for Y coordinate
function randomTen(min, max) {
    let num = Math.round((Math.random() * (max-min) + min) / 10) * 10;
    return num;
}

function createFood() {
    foodX = randomTen(0, gameCanvas.width - 10);
    foodY = randomTen(0, gameCanvas.height - 10);

    snake.forEach(function isFoodOnSnake(part) {
        const foodIsOnSnake = part.x == foodX && part.y == foodY;
        if (foodIsOnSnake) {
            createFood();
        }
    });
}

function drawFood() {
    ctx.fillStyle = 'red'; 
    ctx.strokeStyle = 'darkred'; 
    ctx.fillRect(foodX, foodY, 10, 10); 
    ctx.strokeRect(foodX, foodY, 10, 10);
}

function drawSnake() {
    snake.forEach(drawSnakePart);
}

function advanceSnake() {
    const head = {x: snake[0].x + dx, y: snake[0].y + dy};
    snake.unshift(head);
    // Growing the snake
    const didEatFood = snake[0].x == foodX && snake[0].y == foodY
    if (didEatFood) { // If snake ate food, we create a new food and skip the popping part
        score += 10
        let updateScore = document.getElementById("score");
        updateScore.innerHTML = score
        createFood()
    } else { // If snake didn't eat food, we pop it meaning the snake size stays the same
        snake.pop()
    }
}

function didGameEnd() {
    // Checks if the head of snake hit hitself
    // Starts at 4 because reallistically the snake body is too small to hitself at the start
    for (let i = 4; i < snake.length; i++) {
        const didCollide = snake[i].x === snake[0].x && snake[i].y === snake[0].y
        if (didCollide) {
            return true
        }
    }
    const hitLeftWall = snake[0].x < 0;
    const hitRightWall = snake[0].x > gameCanvas.width - 10;
    const hitTopWall = snake[0].y < 0;
    const hitBottomWall = snake[0].y > gameCanvas.height - 10;

    return hitLeftWall || hitRightWall || hitTopWall || hitBottomWall
}

// Clear canvas function
function clearCanvas() {
    ctx.fillStyle = '#0a0a0f';
    ctx.strokeStyle = '#39ff14';
    ctx.fillRect(0, 0, gameCanvas.width, gameCanvas.height)
    ctx.strokeRect(0, 0, gameCanvas.width, gameCanvas.height)
}

function main() {
    if (didGameEnd()) return showDeathScreen();
    setTimeout(
        function onTick() {
            changingDirection = false;
            clearCanvas(); // clears the canvas
            drawFood();
            advanceSnake(); // moves the snake forward
            drawSnake(); // redraws the snake
            main(); // repeats the process which makes an infinite loop
    }, 100); // repeats after ever 100ms

}
createFood()
main();
document.addEventListener('keydown', changeDirection)


// Add these two functions at the bottom of snake.js
function showDeathScreen() {
    const modal = document.getElementById("deathModal");
    const finalScore = document.getElementById("finalScore");
    finalScore.innerHTML = "FINAL SCORE: " + score;
    modal.classList.add("visible");
}

function restartGame() {
    // Reset all variables
    snake = [
        {x: 150, y: 150},
        {x: 140, y: 150},
        {x: 130, y: 150},
        {x: 120, y: 150},
        {x: 110, y: 150}
    ];
    score = 0;
    dx = 10;
    dy = 0;
    changingDirection = false;
    document.getElementById("score").innerHTML = 0;
    document.getElementById("deathModal").classList.remove("visible");
    createFood();
    main();
} 





