document.addEventListener('DOMContentLoaded', function() {

    const allboxes = document.querySelectorAll('.box'); // 30 total boxes
    const rows = document.querySelectorAll(".row"); // 6 rows
    const wordlength = 5;
    let currentRow = 0;
    let isAnimating = false;
    let currentBox = 0;
    let guessWordArray = []
    let words = []
    let word = ""
    let gameOver = false;
    let wordSet = new Set(); // making the list of words into a set

fetch('words.json')
    .then(response => response.json())
    .then(data => {
        words = data.words;
        wordSet = new Set(words.map(w => w.toUpperCase())); // build once
        word = getRandomWord().toUpperCase();
    });

    fetch('words.json')
        .then(response => response.json())
        .then(data => {
            words = data.words; // assign the loaded words
            word = getRandomWord().toUpperCase();
            console.log("Secret word:", word);
        });

    document.addEventListener("keydown", function(event) {
        if (gameOver || isAnimating || !word) return;

        const key = event.key;
        const letter = event.key.toUpperCase();
        const minBoxForCurrentRow = currentRow * wordlength;

        if (key === "Backspace" && currentBox > minBoxForCurrentRow) {
            currentBox--;
            allboxes[currentBox].textContent = "";
            guessWordArray.pop()
            return;
        }

        if (key === "Enter" && !isAnimating) {
            if (currentBox !== (currentRow + 1) * wordlength) return;
            
            const guess = guessWordArray.join("");
            
            const invalid = document.querySelector(".tryAgain.invalid");
            if (!wordSet.has(guess)) {
                invalid.classList.add("show")
                setTimeout(() => {
                    invalid.classList.remove("show");
                }, 2500); // adjust timing to taste 
                return;
            }

            const rowBoxes = rows[currentRow].querySelectorAll(".box");
            const colors = compareWords(word);


            isAnimating = true;

            rowBoxes.forEach((box, i) => {
                setTimeout(() => {
                    box.classList.add('flip');
                    setTimeout(() => {
                        box.classList.add(colors[i]);
                    }, 300);
                }, i * 300);
            });

            setTimeout(() => {
                isAnimating = false;
                currentRow++;
                
                const nice = document.querySelector(".tryAgain.nice");
                const play = document.querySelector(".tryAgain.play");
                const wrong = document.querySelector(".tryAgain.wrong")

                if (guess === word) {

                    // show "Nice Job"
                    nice.classList.add("show");

                    // after 2s → hide nice job, show play again
                    setTimeout(() => {
                        nice.classList.remove("show");
                        play.classList.add("show");
                    }, 2000);

                    return;
                }

                // current row is updated after the guess is entered, So current row being 6
                //  means user has entered the last guess and should display the correct word
                if (currentRow === 6) { 
                    setTimeout(() => {
                        wrong.textContent = `${word}`;
                        wrong.classList.add("show")   
                    }, 500);
                    setTimeout(() => {
                        wrong.classList.remove("show")
                        play.classList.add("show");
                    }, 3000);
                    return;
                }

                guessWordArray = [];
                currentBox = currentRow * wordlength;
            }, rowBoxes.length * 300);

            return;
        }
        
        enter_letters(letter);

    });

    document.querySelector(".tryAgain.play").addEventListener("click", () => {
        location.reload();
    });
    

    function enter_letters(letter) {
        const positionInRow = currentBox % wordlength;
        const maxBoxForCurrentRow = (currentRow + 1) * wordlength;

        if (/^[A-Z]$/.test(letter) && positionInRow < wordlength && currentBox < maxBoxForCurrentRow) {
            allboxes[currentBox].textContent = letter;
            guessWordArray.push(letter)
            currentBox++;
        }
    }

    function getRandomWord() {
        const index = Math.floor(Math.random() * words.length);
        return words[index];
    }

    function compareWords(word) {
    const result = Array(5).fill("gray");
    let tempWord = word.split("");

    // First pass (greens)
    for (let i = 0; i < 5; i++) {
        if (guessWordArray[i] === tempWord[i]) {
            result[i] = "green";
            tempWord[i] = null;
        }
    }
    
    //  Second pass (yellows)
    for (let i = 0; i < 5; i++) {
        if (result[i] === "green") continue;

        const index = tempWord.indexOf(guessWordArray[i]);
        if (index !== -1) {
            result[i] = "yellow";
            tempWord[index] = null;
        }
    }

    return result;
}

});// End of DOMContentLoaded