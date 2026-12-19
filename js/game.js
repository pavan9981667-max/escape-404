
const questionBank = [
    [
        {
            q: "What is the output of 5 + 3 * 2 in C?",
            a: ["11"],
            h: "Multiplication happens before addition."
        },
        {
            q: "What is the output of 20 / 4 in C?",
            a: ["5"],
            h: "Divide 20 by 4."
        },
        {
            q: "Which operator checks equality in C?",
            a: ["=="],
            h: "It uses two equal signs."
        },
        {
            q: "What is the output of 15 % 4 in C?",
            a: ["3"],
            h: "The % operator gives the remainder."
        },
        {
            q: "What is the output of 7 + 2 * 3 in C?",
            a: ["13"],
            h: "Follow operator precedence."
        }
    ],
    [
        {
            q: "What is the output of 10 % 3 in C?",
            a: ["1"],
            h: "Find the remainder."
        },
        {
            q: "Which loop executes at least once in C?",
            a: ["do while", "do-while", "do while loop"],
            h: "Its condition is checked after execution."
        },
        {
            q: "Which keyword stops a loop immediately?",
            a: ["break"],
            h: "It terminates the loop."
        },
        {
            q: "What is the output of 5 > 3?",
            a: ["1"],
            h: "True is represented by 1 in C."
        },
        {
            q: "Which statement skips the current loop iteration?",
            a: ["continue"],
            h: "It moves to the next iteration."
        }
    ],
    [
        {
            q: "Which symbol ends a C statement?",
            a: [";"],
            h: "A semicolon."
        },
        {
            q: "Which function displays output in C?",
            a: ["printf"],
            h: "It starts with print."
        },
        {
            q: "Which header file is needed for printf()?",
            a: ["stdio.h"],
            h: "Standard input-output header."
        },
        {
            q: "Which format specifier is used for an integer?",
            a: ["%d"],
            h: "It begins with percentage."
        },
        {
            q: "Which symbol is used to access the address of a variable?",
            a: ["&"],
            h: "It is called the address-of operator."
        }
    ],
    [
        {
            q: "Which keyword declares an integer in C?",
            a: ["int"],
            h: "It is a three-letter keyword."
        },
        {
            q: "Which data type stores a single character?",
            a: ["char"],
            h: "It is short for character."
        },
        {
            q: "Which keyword declares a constant?",
            a: ["const"],
            h: "It prevents modification of a variable."
        },
        {
            q: "Which data type stores decimal values?",
            a: ["float"],
            h: "It represents floating-point values."
        },
        {
            q: "Which keyword is used to return a value from a function?",
            a: ["return"],
            h: "It sends a result back."
        }
    ],
    [
        {
            q: "What is the starting function of a C program?",
            a: ["main", "main()"],
            h: "It is commonly written as int main()."
        },
        {
            q: "Which function reads formatted input in C?",
            a: ["scanf"],
            h: "It is commonly paired with printf."
        },
        {
            q: "Which keyword creates a loop that repeats while a condition is true?",
            a: ["while"],
            h: "It is also the name of the loop."
        },
        {
            q: "What is the index of the first element in a C array?",
            a: ["0"],
            h: "C arrays use zero-based indexing."
        },
        {
            q: "Which keyword is used to define a structure?",
            a: ["struct"],
            h: "It groups different data types."
        }
    ]
];

let rooms = [];
let currentRoom = 0;
let lives = 3;
let score = 0;
let timeLeft = 300;
let timerInterval;
let gameOver = false;
let hintUsed = false;

const answerInput = document.getElementById("answer");
const submitButton = document.getElementById("submit");
const hintButton = document.getElementById("hintButton");
const message = document.getElementById("message");
const hintDisplay = document.getElementById("hint");

function shuffle(array) {
    return array.sort(() => Math.random() - 0.5);
}

function prepareGame() {
    rooms = questionBank.map((bank, index) => ({
        title: `ROOM 0${index + 1}: ${[
            "PASSWORD VAULT",
            "LOGIC CHAMBER",
            "CODE LABORATORY",
            "HIDDEN LIBRARY",
            "FINAL TERMINAL"
        ][index]}`,
        questions: shuffle([...bank])
    }));

    rooms = shuffle(rooms);
}

function loadRoom() {
    const room = rooms[currentRoom];
    const question = room.questions[0];

    document.getElementById("roomTitle").textContent = room.title;
    document.getElementById("story").textContent =
        "The security system is active. Solve the challenge to proceed.";
    document.getElementById("question").textContent = question.q;

    document.getElementById("progressBar").style.width =
        ((currentRoom / rooms.length) * 100) + "%";

    answerInput.value = "";
    message.textContent = "";
    hintDisplay.textContent = "";
    hintUsed = false;
}

function updateStats() {
    document.getElementById("timer").textContent =
        String(Math.floor(timeLeft / 60)).padStart(2, "0") + ":" +
        String(timeLeft % 60).padStart(2, "0");

    document.getElementById("lives").textContent =
        "❤️ ".repeat(lives).trim() || "NONE";

    document.getElementById("score").textContent = score;
}

function startTimer() {
    clearInterval(timerInterval);

    timerInterval = setInterval(() => {
        if (gameOver) return;

        timeLeft--;
        updateStats();

        if (timeLeft <= 0) {
            endGame(false, "TIME'S UP!");
        }
    }, 1000);
}

function checkAnswer() {
    if (gameOver) return;

    const userAnswer = answerInput.value.trim().toLowerCase();
    const question = rooms[currentRoom].questions[0];

    if (!userAnswer) {
        message.textContent = "ENTER AN ANSWER FIRST!";
        return;
    }

    if (question.a.map(a => a.toLowerCase()).includes(userAnswer)) {
        score += hintUsed ? 50 : 100;
        updateStats();

        message.style.color = "#00ff88";
        message.textContent = "ACCESS GRANTED!";

        submitButton.disabled = true;
        hintButton.disabled = true;

        setTimeout(() => {
            currentRoom++;

            if (currentRoom >= rooms.length) {
                endGame(true, "YOU ESCAPED!");
            } else {
                submitButton.disabled = false;
                hintButton.disabled = false;
                loadRoom();
            }
        }, 1000);

    } else {
        lives--;
        updateStats();

        message.style.color = "#ff4444";
        message.textContent = "ACCESS DENIED! ONE LIFE LOST.";

        answerInput.value = "";

        if (lives <= 0) {
            endGame(false, "NO LIVES LEFT!");
        }
    }
}

function showHint() {
    if (gameOver) return;

    hintDisplay.textContent =
        "HINT: " + rooms[currentRoom].questions[0].h;

    hintUsed = true;
}

function endGame(won, title) {
    gameOver = true;
    clearInterval(timerInterval);

    document.getElementById("game").hidden = true;
    document.querySelector(".stats").hidden = true;

    document.getElementById("result").hidden = false;
    document.getElementById("resultTitle").textContent = title;
    document.getElementById("resultText").textContent =
        "Final score: " + score;
}

function restartGame() {
    currentRoom = 0;
    lives = 3;
    score = 0;
    timeLeft = 300;
    gameOver = false;

    document.getElementById("game").hidden = false;
    document.querySelector(".stats").hidden = false;
    document.getElementById("result").hidden = true;

    submitButton.disabled = false;
    hintButton.disabled = false;

    prepareGame();
    updateStats();
    loadRoom();
    startTimer();
}

submitButton.addEventListener("click", checkAnswer);
hintButton.addEventListener("click", showHint);

answerInput.addEventListener("keydown", event => {
    if (event.key === "Enter") checkAnswer();
});

prepareGame();
updateStats();
loadRoom();
startTimer();
