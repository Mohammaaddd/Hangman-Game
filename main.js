// Letters
const letters = "abcdefghijklmnopqrstuvwxyz";

//Get Array From Letters
let lettersArray = Array.from(letters);

//Select Letters container
let lettersCantainer = document.querySelector(".letters");

//Generate letters
lettersArray.forEach((letter) => {
  //Create span
  let span = document.createElement("span");

  //Create letter text node
  let theLetter = document.createTextNode(letter);

  //Append the letter to the span
  span.appendChild(theLetter);

  //add class to span
  span.className = "letter-box";

  //append span to the letters container
  lettersCantainer.appendChild(span);
});

// object of words + categories
const words = {
  programming: [
    "php",
    "javascript",
    "go",
    "scala",
    "fortran",
    "r",
    "mysql",
    "python",
  ],
  movies: [
    "Prestige",
    "Inception",
    "Parasite",
    "Interstellar",
    "Whiplash",
    "Momento",
    "Coco",
    "Up",
  ],
  games: [
    "Mario",
    "Zelda",
    "Persona",
    "Celeste",
    "Megaman",
    "A hat in time",
    "Donkey Kong",
  ],
  countries: ["Syria", "Palestine", "Yemen", "Egypt", "Bahrain", "Qatar"],
};

//get random property
let allKeys = Object.keys(words);

//random number deoend on keys length
let randomPropNumber = Math.floor(Math.random() * allKeys.length);

//category
let randomPropName = allKeys[randomPropNumber];

//category words
let randomPropValue = words[randomPropName];

//random number depend on words
let randomValueNumber = Math.floor(Math.random() * randomPropValue.length);

//chosen word
let randomValueValue = randomPropValue[randomValueNumber];

//set category info
document.querySelector(".game-info .category span").innerHTML = randomPropName;

//select letters guess element
let lettersGuessContainer = document.querySelector(".letters-guess");

//convert chosen word to array
let lettersAndSpace = Array.from(randomValueValue);

//create spans for the word
lettersAndSpace.forEach((letter) => {
  //create empty span
  let emptySpan = document.createElement("span");

  //if letter is space
  if (letter === " ") {
    //add class to the span
    emptySpan.className = "with-space";
  }

  //append spans to letters guess container
  lettersGuessContainer.appendChild(emptySpan);
});

//select guess spans
let guessSpans = document.querySelectorAll(".letters-guess span");

//set wrong attempts counter
let wrongAttempts = 0;

//select the draw element
let theDraw = document.querySelector(".hangman-draw");

//handle clicking on letters
document.addEventListener("click", (e) => {
  //set the chose status
  let theStatus = false;

  if (e.target.className === "letter-box") {
    e.target.classList.add("clicked");

    //get clicked letter
    let theClickedLetter = e.target.innerHTML.toLowerCase();

    //console.log(lettersAndSpace); //the chosen word array

    lettersAndSpace.forEach((wordLetter, wordIndex) => {
      //if the clicked letter equal to one of the chosen word letter
      if (wordLetter.toLowerCase() == theClickedLetter) {
        //set status to true
        theStatus = true;

        //loop on all guess spans
        guessSpans.forEach((span, spanIndex) => {
          if (wordIndex === spanIndex) {
            span.innerHTML = theClickedLetter;
          }
        });
      }
    });

    //outside the loop

    //if letter is wrong
    if (!theStatus) {
      //increment the attempts
      wrongAttempts++;

      //add class
      theDraw.classList.add(`wrong-${wrongAttempts}`);

      //play fail sound
      document.getElementById("fail").play();

      if (wrongAttempts === 8) {
        endGame();

        lettersCantainer.classList.add("finished");
      }
    } else {
      //play correct sound
      document.getElementById("success").play();
    }
  }
});

//end game func
function endGame() {
  //create popup div
  let div = document.createElement("div");

  //create text
  let divText = document.createTextNode(
    `Game Over, The Word Is ${randomValueValue.toUpperCase()}`,
  );

  //append text to div
  div.appendChild(divText);

  //add class to div
  div.className = "popup";

  //append to body
  document.body.appendChild(div);
}
