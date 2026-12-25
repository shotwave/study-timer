const TIMER_MODES = {
    focus: 25,
    short: 5,
    long: 15,
};

const timerDisplay = document.getElementById('timer');
const startButton = document.getElementById('start-btn');
const resetButton = document.getElementById('reset-btn');
const modeDisplay = document.getElementById('timer-mode');

let currentMode = 'focus';
let timerInterval = null;
let timeLeft = TIMER_MODES.focus * 60;
let isRunning = false;
let endTime = null;

function updateDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
   
    timerDisplay.textContent = 
        String(minutes).padStart(2, '0') + ':' + String(seconds).padStart(2, '0');
    
    startButton.textContent = isRunning ? 'Pause' : 'Start';

    modeDisplay.textContent =
        currentMode === "focus"
            ? "☀️ Focus Time"
            : currentMode === "short"
            ? "🍵 Short Break"
            : "🌙 Long Break";
    
    }

    function selectMode(mode) {
        pauseTimer();
        currentMode = mode;
        timeLeft = TIMER_MODES[mode] * 60;
        updateDisplay();
    }

    function startTimer() {
        if (isRunning) {
            pauseTimer();
            return;
        }

        isRunning = true;
        endTime = Date.now() + timeLeft * 1000;

        startButton.textContent = 'Pause';
        timerInterval = setInterval(() => {
            timeLeft = Math.max(
                0,
                Math.ceil((endTime - Date.now()) / 1000)
            );

            updateDisplay();

            if (timeLeft <= 0) {
                completeSession();
            }
        }, 250);
    }

    function pauseTimer() {
        if (!isRunning) return;

        isRunning = false;
        clearInterval(timerInterval);
        timerInterval = null;
        endTime = null;
        updateDisplay();
    }

    function resetTimer() {
        pauseTimer();
        timeLeft = TIMER_MODES[currentMode] * 60;
        updateDisplay();
    }

    function completeSession() {
        pauseTimer();
        if (currentMode === 'focus') {
            console.log('Focus session completed! Time for a break.');
            selectMode('short');
        } else {
            selectMode('focus');
        }
        alert(
            currentMode === 'short'
            ? "Focus session complete! Time for a break 🌱"
            : "Break complete! Ready to focus again?"
        );
    }

    startButton.addEventListener('click', startTimer);
    resetButton.addEventListener('click', resetTimer);
    document.querySelectorAll(".timer-modes button").forEach(button => {

    button.addEventListener("click", () => {

        const minutes = Number(button.dataset.time);

        const mode = Object.keys(TIMER_MODES).find(
            key => TIMER_MODES[key] === minutes
        );

        if (mode) {
            selectMode(mode);
        }

    });

});

updateDisplay();
