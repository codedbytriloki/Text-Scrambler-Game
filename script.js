const words = ["javascript", "developer","function","react","coding","variable","frontend","backend"];

let originalWord = "";
let scrambled = "";

const scrambledWordEl = document.getElementById("scrambled-word");
const userInputEl = document.getElementById("user-input");
const timerEl = document.getElementById("timer");
const submitBtn = document.getElementById("submit-btn");
const nextWord = document.getElementById("next-word");
const resultMsg = document.getElementById("result-msg");

function scrambleWord(word){
  return word.split("").sort(() => Math.random() - 0.5).join("");
}

let timer;
let timeLeft = 30;

function startTimer(){
  clearInterval(timer);
  timeLeft = 30;
  timerEl.textContent = `${timeLeft}s`;

  timer = setInterval(() => {
    timeLeft--;
    timerEl.textContent =  `${timeLeft}s`;

    if(timeLeft <= 0){
      clearInterval(timer);
      resultMsg.textContent = "Time's up! Try next word."
      resultMsg.style.color = 'orange';
      setTimeout(() =>{
        loadedWord();
      },3000)
      }
  },1000)
}


function loadedWord(){
  startTimer();
  userInputEl.value = '';
  resultMsg.textContent = '';

  originalWord = words[Math.floor(Math.random() * words.length)];
  scrambled = scrambleWord(originalWord)

  while(scrambled === originalWord){
    scrambleWord(originalWord)
  }

  scrambledWordEl.textContent = scrambled;
}

 submitBtn.addEventListener('click', () => {
  const guess = userInputEl.value.trim().toLowerCase();

  if(guess === originalWord){
    resultMsg.textContent = "Corrent! Great Job!";
    resultMsg.style.color = 'rgb(8, 107, 74)';
    clearInterval(timer);
  }
  else{
    resultMsg.textContent = "Wrong! Try Again.";
    resultMsg.style.color = 'red'; 
  }
 })

 nextWord.addEventListener('click', () => {
  loadedWord();
  startTimer();
 })

 window.addEventListener('load',loadedWord);




