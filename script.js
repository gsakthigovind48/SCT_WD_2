
// Get HTML elements
const display = document.getElementById("display");
const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");
const lapBtn = document.getElementById("lapBtn");
const lapList = document.getElementById("lapList");

// Stopwatch variables
let startTime = 0;
let elapsedTime = 0;
let timerInterval = null;
let lapCount = 0;

// Format time
function formatTime(time) {
    let hours = Math.floor(time / 3600000);
    let minutes = Math.floor((time % 3600000) / 60000);
    let seconds = Math.floor((time % 60000) / 1000);
    let milliseconds = Math.floor((time % 1000) / 10);

    return (
        String(hours).padStart(2, "0") + ":" +
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0") + "." +
        String(milliseconds).padStart(2, "0")
    );
}

// Update stopwatch display
function updateDisplay() {
    display.textContent = formatTime(elapsedTime);
}

// Start button
startBtn.addEventListener("click", function () {
    if (timerInterval !== null) return;

    startTime = performance.now();

    timerInterval = setInterval(function () {
        elapsedTime = performance.now() - startTime + pausedTime;
        updateDisplay();
    }, 10);

    pausedTime = elapsedTime;
});

// Pause button
let pausedTime = 0;

pauseBtn.addEventListener("click", function () {
    if (timerInterval !== null) {
        clearInterval(timerInterval);
        timerInterval = null;
        elapsedTime = performance.now() - startTime + pausedTime;
        pausedTime = elapsedTime;
        updateDisplay();
    }
});

// Reset button
resetBtn.addEventListener("click", function () {
    clearInterval(timerInterval);
    timerInterval = null;

    elapsedTime = 0;
    pausedTime = 0;
    lapCount = 0;

    lapList.innerHTML = "";
    updateDisplay();
});

// Lap button
lapBtn.addEventListener("click", function () {
    if (timerInterval === null) return;

    lapCount++;

    const li = document.createElement("li");

    li.innerHTML =
        "<span>Lap " + lapCount + "</span>" +
        "<span>" + formatTime(elapsedTime) + "</span>";

    lapList.appendChild(li);
});
