let time = 0;
let intervalId;
let isRunning = false;
let laps = [];

const display = document.getElementById('display');
const startBtn = document.getElementById('start');
const stopBtn = document.getElementById('stop');
const resetBtn = document.getElementById('reset');
const lapBtn = document.getElementById('lap');
const lapList = document.getElementById('lap-list');
const clearHistoryBtn = document.getElementById('clear-history');

function updateDisplay() {
    let minutes = Math.floor(time / 6000);
    let seconds = Math.floor((time % 6000) / 100);
    let centiseconds = time % 100;

    display.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}:${centiseconds.toString().padStart(2, '0')}`;
}

function formatTime(t) {
    let minutes = Math.floor(t / 6000);
    let seconds = Math.floor((t % 6000) / 100);
    let centiseconds = t % 100;
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}:${centiseconds.toString().padStart(2, '0')}`;
}

function loadLaps() {
    const stored = localStorage.getItem('stopwatchLaps');
    if (stored) {
        laps = JSON.parse(stored);
    }
}

function saveLaps() {
    localStorage.setItem('stopwatchLaps', JSON.stringify(laps));
}

function displayLaps() {
    lapList.innerHTML = '';
    laps.forEach((lapTime, index) => {
        const li = document.createElement('li');
        li.textContent = `Lap ${index + 1}: ${formatTime(lapTime)}`;
        lapList.appendChild(li);
    });
}

startBtn.addEventListener('click', () => {
    if (!isRunning) {
        isRunning = true;
        intervalId = setInterval(() => {
            time++;
            updateDisplay();
        }, 10);
    }
});

stopBtn.addEventListener('click', () => {
    if (isRunning) {
        isRunning = false;
        clearInterval(intervalId);
    }
});

resetBtn.addEventListener('click', () => {
    isRunning = false;
    clearInterval(intervalId);
    time = 0;
    updateDisplay();
});

lapBtn.addEventListener('click', () => {
    if (time > 0) {
        laps.push(time);
        saveLaps();
        displayLaps();
    }
});

clearHistoryBtn.addEventListener('click', () => {
    laps = [];
    saveLaps();
    displayLaps();
});

// Initial setup
loadLaps();
displayLaps();
updateDisplay();