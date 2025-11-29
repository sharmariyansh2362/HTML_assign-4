  var quizQuestions = [
    {
        question: "What does CSS stand for?",
        answer: "cascading style sheet"
    },
    {
        question: "Which country has the highest GDP?",
        answer: "USA"
    },
    {
        question: "Which cricketer called the king of cricket?",
        answer: "virat kohli"
    },
    {
        question: "In CSS, which property is used to change the text color?",
        answer: "color"
    },
    {
        question: "Which country has the highest population?",
        answer: "india"
    }
];

function runQuiz() {
    var score = 0;

    alert("Welcome to Prompt Quizzer!\nYou will be asked " + quizQuestions.length + " questions.");

    for (var i = 0; i < quizQuestions.length; i++) {

        var userInput = prompt("Q" + (i + 1) + ": " + quizQuestions[i].question);

        if (userInput === null) {
            alert("You cancelled the quiz.");
            break;
        }

        var normalizedInput = userInput.toLowerCase().trim();
        var correctAnswer = quizQuestions[i].answer.toLowerCase().trim();

        if (normalizedInput === correctAnswer) {
            score = score + 1;
            alert("Correct! ✅");
        } else {
            alert("Wrong ❌\nCorrect answer: " + quizQuestions[i].answer);
        }
    }

    alert("Quiz finished!\nYour score: " + score + " out of " + quizQuestions.length);
}

