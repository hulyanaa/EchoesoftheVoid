// Timer per level
let timer = 30; // 30 seconds per level
let timerInterval;

// Level Data with story-driven scenarios
const levels = [
  {
    text: "Level 1: Alarms blare as Stardust's engine fails. You spot two critical panels: the power grid is sparking, and oxygen is slowly leaking. Which will you fix first?",
    choices: ["Stabilize the power grid", "Repair the oxygen leak"],
    correct: 0
  },
  {
    text: "Level 2: Oxygen levels are dropping, but a mysterious signal pulses on the communications console. What do you do?",
    choices: ["Follow the signal instructions", "Ignore the signal and focus on oxygen"],
    correct: 1
  },
  {
    text: "Level 3: The AI warns of hull breaches near the outer hull. Meteoroids are approaching. What is your immediate action?",
    choices: ["Seal the hull sections", "Divert power to shields"],
    correct: 0
  },
  {
    text: "Level 4: A distorted memory log of your past missions flickers. You need to stabilize memory core or eject corrupted logs. Choose quickly.",
    choices: ["Stabilize memory core", "Eject corrupted logs"],
    correct: 0
  },
  {
    text: "Level 5: Communications are critical. You see a chance to send distress signal or reroute all power to life support. Decide.",
    choices: ["Send distress signal", "Boost life support power"],
    correct: 0
  },
  {
    text: "Level 6: Hull stress indicators spike; a nearby anomaly shakes the ship. You must act fast.",
    choices: ["Reinforce hull plating", "Engage emergency thrusters"],
    correct: 0
  },
  {
    text: "Level 7: Life support system fluctuates. AI proposes diverting energy from minor systems to stabilize oxygen. Do you follow?",
    choices: ["Divert energy to oxygen", "Keep systems running normally"],
    correct: 0
  },
  {
    text: "Level 8: External anomaly detected. Sensors show gravitational distortion. What is your move?",
    choices: ["Engage emergency protocol", "Ignore anomaly"],
    correct: 0
  },
  {
    text: "Level 9: Core instability triggers self-destruct warning. You can stabilize the core or eject the escape pod.",
    choices: ["Stabilize the core", "Eject escape pod"],
    correct: 0
  },
  {
    text: "Level 10: Final decision: The Memory Core or Escape Pod? Your legacy is at stake.",
    choices: ["Upload Memory Core (Duty)", "Launch Escape Pod (Survival)"],
    correct: 0
  }
];

// Variables
let currentLevel = 0;

// DOM Elements
const introScreen = document.getElementById('intro-screen');
const gameScreen = document.getElementById('game-screen');
const narrative = document.getElementById('narrative');
const choicesDiv = document.getElementById('choices');
const endingScreen = document.getElementById('ending-screen');
const endingText = document.getElementById('ending-text');
const startBtn = document.getElementById('start-btn');
const restartBtn = document.getElementById('restart-btn');
const timerDisplay = document.getElementById('timer');

// Audio Elements
const bgMusic = new Audio('audio/bg_music.mp3');
bgMusic.loop = true;
bgMusic.volume = 0.5;

const correctSound = new Audio('audio/correct.mp3');
const wrongSound = new Audio('audio/wrong.mp3');
const timerSound = new Audio('audio/timer_tick.mp3');

// Event Listeners
startBtn.addEventListener('click', startGame);
restartBtn.addEventListener('click', restartGame);

// Start Game
function startGame() {
  introScreen.style.display = 'none';
  endingScreen.style.display = 'none';
  gameScreen.style.display = 'block';
  currentLevel = 0;

  // Start background music
  bgMusic.currentTime = 0;
  bgMusic.play();

  startLevel();
}

// Restart Game
function restartGame() {
  startGame();
}

// Start a Level
function startLevel() {
  resetTimer();
  showScenario();
}

// Display Current Scenario and Choices
function showScenario() {
  const lvl = levels[currentLevel];
  narrative.textContent = lvl.text;
  choicesDiv.innerHTML = '';
  lvl.choices.forEach((choiceText, index) => {
    const btn = document.createElement('button');
    btn.textContent = choiceText;
    btn.classList.add('choice');
    btn.onclick = () => selectChoice(index);
    choicesDiv.appendChild(btn);
  });
}

// Handle Choice Selection
function selectChoice(choiceIndex) {
  const correct = levels[currentLevel].correct;
  if(choiceIndex === correct) {
    correctSound.play();
    currentLevel++;
    if(currentLevel < levels.length) {
      startLevel(); // Reset timer for next level
    } else {
      endGame("Congratulations! You completed the mission!");
    }
  } else {
    wrongSound.play();
    narrative.textContent += " Wrong choice! Try again before time runs out.";
  }
}

// Reset Timer
function resetTimer() {
  clearInterval(timerInterval);
  timer = 30; // 30 seconds per level
  updateTimerDisplay();
  timerInterval = setInterval(() => {
    timer--;
    updateTimerDisplay();

    // Play ticking sound in last 10 seconds
    if(timer <= 10 && timer > 0) {
      timerSound.currentTime = 0;
      timerSound.play();
    }

    if(timer <= 0) {
      clearInterval(timerInterval);
      endGame("Time's up! Mission failed.");
    }
  }, 1000);
}

// Update Timer Display
function updateTimerDisplay() {
  const minutes = Math.floor(timer / 60).toString().padStart(2, '0');
  const seconds = (timer % 60).toString().padStart(2, '0');
  timerDisplay.textContent = `${minutes}:${seconds}`;
}

// End Game
function endGame(message) {
  clearInterval(timerInterval);
  bgMusic.pause(); // Stop music
  gameScreen.style.display = 'none';
  endingScreen.style.display = 'block';
  endingText.textContent = message;
}
