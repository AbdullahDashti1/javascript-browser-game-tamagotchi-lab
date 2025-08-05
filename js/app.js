/*-------------------------------- Constants --------------------------------*/

const state = {
    boredom: 0,
    hunger: 0,
    sleepiness: 0,
}

/*---------------------------- Variables (state) ----------------------------*/

let timer;
let gameOver;

/*------------------------ Cached Element References ------------------------*/

const boredomStatEl = document.querySelector('#boredom-stat');
const hungerStatEl = document.querySelector('#hunger-stat');
const sleepinessStatEl = document.querySelector('#sleepiness-stat');

const playBtnEl = document.querySelector('#play');
const feedBtnEl = document.querySelector('#feed');
const sleepBtnEl = document.querySelector('#sleep');

const gameMessageEl = document.querySelector('#message');
const resetBtnEl = document.querySelector('#restart');

// console.log(boredomStatEl, hungerStatEl, sleepinessStatEl);
// console.log(playBtnEl, feedBtnEl, sleepBtnEl);
// console.log(gameMessageEl);
// console.log(resetBtnEl);

/*-------------------------------- Functions --------------------------------*/

function init() {
    gameOver = false;
    timer = setInterval(runGame, 2000);

    resetBtnEl.classList.add('hidden');
    gameMessageEl.classList.add('hidden');

    state.boredom = 0;
    state.hunger = 0;
    state.sleepiness = 0;
};

function runGame() {
    updateStates();
    checkGameOver();
    render();
};

function render() {
    boredomStatEl.textContent = state.boredom;
    hungerStatEl.textContent = state.hunger;
    sleepinessStatEl.textContent = state.sleepiness;

    if (gameOver === true) {
        clearInterval(timer);
        resetBtnEl.classList.remove('hidden');
        gameMessageEl.classList.remove('hidden');
    }
};

function updateStates() {
    state.boredom += Math.floor(Math.random() * 4);
    state.hunger += Math.floor(Math.random() * 4);
    state.sleepiness += Math.floor(Math.random() * 4);
};

function checkGameOver() {
    if (state.boredom >= 10 || state.hunger >= 10 || state.sleepiness >= 10) {
        gameOver = true;
    }
}

function playBtnClick() {
    state.boredom = 0;
    render();
}

function feedBtnClick() {
    state.hunger = 0;
    render();
}

function sleepBtnClick() {
    state.sleepiness = 0;
    render();
}

init();

/*----------------------------- Event Listeners -----------------------------*/

playBtnEl.addEventListener('click', playBtnClick);
feedBtnEl.addEventListener('click', feedBtnClick);
sleepBtnEl.addEventListener('click', sleepBtnClick);
resetBtnEl.addEventListener('click', init);