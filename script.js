const stageNameEl = document.getElementById('stageName');
const levelValueEl = document.getElementById('levelValue');
const coinValueEl = document.getElementById('coinValue');
const dragonEmojiEl = document.getElementById('dragonEmoji');
const progressTextEl = document.getElementById('progressText');
const progressValueEl = document.getElementById('progressValue');
const progressFillEl = document.getElementById('progressFill');
const logListEl = document.getElementById('logList');

const stages = [
  { name: 'Egg', emoji: '🥚', threshold: 35, description: 'A tiny egg waiting to hatch.' },
  { name: 'Hatchling', emoji: '🐣', threshold: 70, description: 'A bright little dragon with tiny wings.' },
  { name: 'Juvenile', emoji: '🐉', threshold: 120, description: 'A growing dragon ready for adventure.' },
  { name: 'Adult', emoji: '🦖', threshold: 180, description: 'A mighty dragon that dominates the sky.' },
  { name: 'Legend', emoji: '✨', threshold: 260, description: 'A radiant legend with a legendary aura.' }
];

const state = {
  stageIndex: 0,
  level: 1,
  coins: 0,
  growth: 0,
  visitBoost: 1,
  log: ['The egg is warm and ready for a first meal.']
};

function addLog(message) {
  state.log.unshift(message);
  if (state.log.length > 5) {
    state.log.pop();
  }
}

function updateUI() {
  const stage = stages[state.stageIndex];
  stageNameEl.textContent = stage.name;
  levelValueEl.textContent = state.level;
  coinValueEl.textContent = state.coins;
  dragonEmojiEl.textContent = stage.emoji;

  const progressPercent = Math.min(100, (state.growth / stage.threshold) * 100);
  progressFillEl.style.width = `${progressPercent}%`;
  progressValueEl.textContent = `${Math.round(progressPercent)}%`;
  progressTextEl.textContent = stage.description;

  logListEl.innerHTML = state.log.map((entry) => `<li>${entry}</li>`).join('');
}

function tryEvolve() {
  const stage = stages[state.stageIndex];
  if (state.growth >= stage.threshold && state.stageIndex < stages.length - 1) {
    state.stageIndex += 1;
    state.level += 1;
    state.growth = 0;
    state.coins += 45;
    addLog(`Your dragon evolved into ${stages[state.stageIndex].name}!`);
    updateUI();
  }
}

function feedDragon() {
  state.growth += 14 + state.visitBoost;
  state.coins += 6;
  addLog('You fed your dragon a glowing snack.');
  tryEvolve();
  updateUI();
}

function collectSparks() {
  state.coins += 12;
  state.growth += 7;
  addLog('You collected magical sparks from the sky.');
  tryEvolve();
  updateUI();
}

function resetGame() {
  state.stageIndex = 0;
  state.level = 1;
  state.coins = 0;
  state.growth = 0;
  state.log = ['You started a fresh dragon journey.'];
  updateUI();
}

document.getElementById('feedBtn').addEventListener('click', feedDragon);
document.getElementById('collectBtn').addEventListener('click', collectSparks);
document.getElementById('evolveBtn').addEventListener('click', tryEvolve);
document.getElementById('resetBtn').addEventListener('click', resetGame);

updateUI();
