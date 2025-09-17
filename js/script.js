let currentGoal = 1;
let rollCount = 0;

const diceEl = document.getElementById("dice");
const currentGoalEl = document.getElementById("currentGoal");
const rollCountEl = document.getElementById("rollCount");
const statusMessageEl = document.getElementById("statusMessage");

function rollDice() {
  const roll = Math.floor(Math.random() * 6) + 1;
  rollCount++;
  rollCountEl.textContent = rollCount;
  diceEl.textContent = getDiceEmoji(roll);

  if (roll === currentGoal) {
    if (currentGoal === 6) {
      statusMessageEl.innerHTML = `🎉 Du klarade stegen på <strong>${rollCount}</strong> kast!`;
      statusMessageEl.className = "completed";
    } else {
      currentGoal++;
      currentGoalEl.textContent = currentGoal;
      statusMessageEl.textContent = `Bra! Nu ska du få ${currentGoal}.`;
    }
  } else {
    statusMessageEl.textContent = `Du fick ${roll}. Försök igen att få ${currentGoal}.`;
  }
}

function getDiceEmoji(number) {
  const diceFaces = ["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"];
  return diceFaces[number - 1];
}
