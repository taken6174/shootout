let score = 0;
let multiplier = 1;
let round = 1;
let dart = 1;

let combo = 0;
let maxMultiplier = 1;

let selectedMultiplier = 1;

let opened = [];

let history = [];

let bullBonusTriggered = false;
let bullUnlocked = false;

const names = {
  1:"S",
  2:"D",
  3:"T"
};

const singleSE =
  new Audio("Single.mp3");

const sBullSE =
  new Audio("S-Bull.mp3");

const dBullSE =
  new Audio("D-Bull.mp3");

const failSE =
  new Audio("fail.mp3");

function buildButtons(){

  const grid =
    document.getElementById(
      "numberGrid"
    );

  for(let i=1;i<=20;i++){

    const btn =
      document.createElement(
        "button"
      );

    btn.className =
      "number-button";

    btn.innerText = i;

    btn.id =
      "btn-" + i;

    btn.onclick =
      ()=>hit(i);

    grid.appendChild(btn);

  }

  const bull =
    document.createElement(
      "button"
    );

  bull.className =
    "number-button";

  bull.innerText =
    "BULL";

  bull.id =
    "btn-25";

  bull.onclick =
    ()=>hit(25);

  grid.appendChild(bull);

}

function updateButtonValues(){

  for(let i=1;i<=20;i++){

    if(opened.includes(i)){

      continue;

    }

    document.getElementById(
      "btn-" + i
    ).innerText =

      i * selectedMultiplier;

  }

}

function selectMultiplier(
  value,
  button
){

  selectedMultiplier =
    value;

  document
    .querySelectorAll(
      ".multi-buttons button"
    )
    .forEach(btn=>{

      btn.classList.remove(
        "selected-multi"
      );

    });

  button.classList.add(
    "selected-multi"
  );

  updateButtonValues();

}

function hit(number){

  if(
    opened.includes(number)
    &&
    !(
      number === 25 &&
      bullUnlocked
    )
  ){

    fail();

    return;

  }

  let base = 0;

  if(number === 25){

    if(selectedMultiplier === 1){

      base = 25;

      sBullSE.currentTime = 0;
      sBullSE.play();

    }
    else{

      base = 50;

      dBullSE.currentTime = 0;
      dBullSE.play();

    }

  }
  else{

    base =
      number *
      selectedMultiplier;

    singleSE.currentTime = 0;
    singleSE.play();

  }

  const gained =
    base * multiplier;

  history.push({

    score,
    multiplier,
    round,
    dart,
    combo,
    maxMultiplier,

    opened:[...opened],

    lastScore:
      document.getElementById(
        "lastScore"
      ).innerText,

    throw1:
      document.getElementById(
        "slot1"
      ).innerText,

    throw2:
      document.getElementById(
        "slot2"
      ).innerText,

    throw3:
      document.getElementById(
        "slot3"
      ).innerText,

    selectedMultiplier,

    bullBonusTriggered,
    bullUnlocked

  });

  score += gained;

  multiplier++;

  if (multiplier>21){
  multiplier = 21;
}

  combo++;

  if(multiplier > maxMultiplier){

    maxMultiplier =
      multiplier;

  }

  if(
    number !== 25
    ||
    !bullUnlocked
  ){

    opened.push(number);

  }

  const button =
    document.getElementById(
      "btn-" + number
    );

  if(
    number !== 25
    ||
    !bullUnlocked  
  ){

    button.classList.add(
      "opened"
    );

    button.disabled = true;

  }

  const openedNumbers = 

    opened.filter(
      n => n !== 25
    ).length;

  if(
    openedNumbers === 20 &&
    !bullBonusTriggered
  ){

    triggerBullBonus();

  }

  updateHUD();

  document.getElementById(
    "lastScore"
  ).innerText =
    "+" + gained;

  updateThrowSlot(

    names[
      selectedMultiplier
    ]

    +

    (
      number === 25
      ? "BULL"
      : number
    )

  );

  showEffect(
    "+" + gained
  );

  if(combo >= 3){

    showCombo(
      combo + " COMBO"
    );

  }

  flashScreen();

  if(selectedMultiplier !== 1){

    autoSingle();

  }

  nextDart();

}

function autoSingle(){

  selectedMultiplier = 1;

  document
    .querySelectorAll(
      ".multi-buttons button"
    )
    .forEach(btn=>{

      btn.classList.remove(
        "selected-multi"
      );

    });

  document
    .getElementById(
      "m1"
    )
    .classList.add(
      "selected-multi"
    );

  updateButtonValues();

}

function fail(){

  history.push({

    score,
    multiplier,
    round,
    dart,
    combo,
    maxMultiplier,

    opened:[...opened],

    lastScore:
      document.getElementById(
        "lastScore"
      ).innerText,

    throw1:
      document.getElementById(
        "slot1"
      ).innerText,

    throw2:
      document.getElementById(
        "slot2"
      ).innerText,

    throw3:
      document.getElementById(
        "slot3"
      ).innerText,

    selectedMultiplier,

    bullBonusTriggered,
    bullUnlocked

  });

  failSE.currentTime = 0;
  failSE.play();

  combo = 0;

  document.getElementById(
    "lastScore"
  ).innerText =
    "MISS";

  updateThrowSlot(
    "OUT"
  );

  showEffect(
    "MISS"
  );

  flashScreen();

  nextDart();

}

function outBoard(){

  fail();

}

function nextDart(){

  dart++;

  if(dart > 3){

    dart = 1;

    round++;

    clearThrowSlots();

    if(round <= 8){

      showRound(
        "ROUND " +
        round
      );

    }

  }

  updateHUD();

  if(round > 8){

    showResult();

  }

}

function updateHUD(){

  document.getElementById(
    "score"
  ).innerText = score;

  document.getElementById(
    "multi"
  ).innerText =
    multiplier + "x";

  document.getElementById(
    "round"
  ).innerText =

    Math.min(round,8)

    +

    " / 8";

  document.getElementById(
    "open"
  ).innerText =

    opened.length

    +

    " / 20";

}

function updateThrowSlot(text){

  document.getElementById(
    "slot" + dart
  ).innerText = text;

}

function clearThrowSlots(){

  document.getElementById(
    "slot1"
  ).innerText = "-";

  document.getElementById(
    "slot2"
  ).innerText = "-";

  document.getElementById(
    "slot3"
  ).innerText = "-";

}

function showEffect(text){

  const effect =
    document.getElementById(
      "effectText"
    );

  effect.innerText = text;

  effect.classList.remove(
    "show"
  );

  void effect.offsetWidth;

  effect.classList.add(
    "show"
  );

}

function showCombo(text){

  const comboText =
    document.getElementById(
      "comboText"
    );

  comboText.innerText = text;

  comboText.classList.remove(
    "show"
  );

  void comboText.offsetWidth;

  comboText.classList.add(
    "show"
  );

}

function showRound(text){

  document.getElementById(
    "roundBanner"
  ).innerText = text;

}

function flashScreen(){

  const flash =
    document.getElementById(
      "flash"
    );

  flash.classList.remove(
    "flash-active"
  );

  void flash.offsetWidth;

  flash.classList.add(
    "flash-active"
  );

}

function triggerBullBonus(){

  bullBonusTriggered = true;

  bullUnlocked = true;

  multiplier += 0;

  combo += 5;

  if(multiplier > maxMultiplier){

    maxMultiplier =
      multiplier;

  }

  const bull =
    document.getElementById(
      "btn-25"
    );

  opened = opened.filter(
    n => n !== 25
  );

  bull.disabled = false;

  bull.classList.remove(
    "opened"
  );
  
  bull.classList.add(
    "bull-unlocked"
  );

  document.getElementById(
    "lastScore"
  ).innerText =
    "BULL BONUS";

  showEffect(
    "BULL BONUS"
  );

  showCombo(
    "BULL OPEN"
  );

  flashScreen();

}

function undo(){

  if(history.length === 0){

    return;

  }

  const state =
    history.pop();

  score =
    state.score;

  multiplier =
    state.multiplier;

  round =
    state.round;

  dart =
    state.dart;

  combo =
    state.combo;

  maxMultiplier =
    state.maxMultiplier;

  opened =
    [...state.opened];

  selectedMultiplier =
    state.selectedMultiplier;

  bullBonusTriggered =
    state.bullBonusTriggered;

  bullUnlocked =
    state.bullUnlocked;

  document
    .querySelectorAll(
      ".number-button"
    )
    .forEach(btn=>{

      btn.disabled = false;

      btn.classList.remove(
        "opened"
      );

    });

  opened.forEach(num=>{

    const btn =
      document.getElementById(
        "btn-" + num
      );

    btn.disabled = true;

    btn.classList.add(
      "opened"
    );

  });

  const bull =
    document.getElementById(
      "btn-25"
    );

  bull.classList.remove(
    "bull-unlocked"
  );

  if(bullUnlocked){

    bull.classList.add(
      "bull-unlocked"
    );

    bull.classList.remove(
      "opened"
    );

    bull.disabled = false;
  }

  document.getElementById(
    "slot1"
  ).innerText =
    state.throw1;

  document.getElementById(
    "slot2"
  ).innerText =
    state.throw2;

  document.getElementById(
    "slot3"
  ).innerText =
    state.throw3;

  document.getElementById(
    "lastScore"
  ).innerText =
    state.lastScore;

  document
    .querySelectorAll(
      ".multi-buttons button"
    )
    .forEach(btn=>{

      btn.classList.remove(
        "selected-multi"
      );

    });

  document
    .getElementById(
      "m" + selectedMultiplier
    )
    .classList.add(
      "selected-multi"
    );

  updateHUD();

  updateButtonValues();

  document.getElementById(
    "resultScreen"
  ).classList.add(
    "hidden"
  );

}

function showResult(){

  document.getElementById(
    "finalScore"
  ).innerText =
    score;

  document.getElementById(
    "finalMulti"
  ).innerText =
    maxMultiplier + "x";

  document.getElementById(
    "finalOpen"
  ).innerText =

    opened.length

    +

    " / 20";

  document.getElementById(
    "resultScreen"
  ).classList.remove(
    "hidden"
  );

}

function restartGame(){

  location.reload();

}

buildButtons();

selectMultiplier(
  1,
  document.getElementById(
    "m1"
  )
);

showRound(
  "ROUND 1"
);