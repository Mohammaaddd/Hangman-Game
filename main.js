// Letters
const letters = "abcdefghijklmnopqrstuvwxyz";

//dark mode
const toggleButton = document.querySelector(".theme-toggle");

//load saved theme
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
  if (toggleButton) toggleButton.textContent = "Light";
}

//toggle theme
toggleButton.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    toggleButton.textContent = "Light";
    localStorage.setItem("theme", "dark");
  } else {
    toggleButton.textContent = "Dark";
    localStorage.setItem("theme", "light");
  }
});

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
    "Overwatch",
    "Omori",
    "Sonic",
  ],
  countries: [
    "Syria",
    "Palestine",
    "Yemen",
    "Egypt",
    "Bahrain",
    "Qatar",
    "United States",
  ],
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

      //check if the player won
      let allFilled = true;
      guessSpans.forEach((span) => {
        if (span.innerHTML === "" && !span.classList.contains("with-space")) {
          allFilled = false;
        }
      });

      if (allFilled) {
        lettersCantainer.classList.add("finished");
        document.getElementById("victory").play();
        document.getElementById("victory").volume = 0.1;
        winGame();
      }
    }
  }
});

//end game func
function endGame() {
  //create popup div
  const popup = document.createElement("div");

  //create text
  let divText = document.createTextNode(
    `Game Over, The Word Is ${randomValueValue.toUpperCase()}`,
  );

  //retry button
  const retryButton = document.createElement("button");
  retryButton.textContent = "Retry";
  retryButton.className = "retry-button";

  //restart game
  retryButton.addEventListener("click", () => {
    location.reload();
  });

  //append text to div
  popup.appendChild(divText);
  popup.appendChild(retryButton);

  //add class to div
  popup.className = "popup";

  //append to body
  document.body.appendChild(popup);
}

function winGame() {
  //create popup
  const popup = document.createElement("div");
  popup.className = "popup win";

  //text
  const text = document.createElement("p");
  text.textContent = "YOU WIN!";

  //play again button
  const playAgainButton = document.createElement("button");
  playAgainButton.textContent = "Play Again";
  playAgainButton.className = "retry-button";

  playAgainButton.addEventListener("click", () => {
    location.reload();
  });

  popup.appendChild(text);
  popup.appendChild(playAgainButton);
  document.body.appendChild(popup);
}
