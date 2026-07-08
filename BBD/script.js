const quizData = [
    { question: "هَل أَنت فَالي؟ (/≧▽≦)/" },
    { question: "هَل أَنتِ جَاهِزة لِلمُفاجَأة؟ >⩊<" },
    { question: "مُتأكدة؟ " }
];

let currentQuestionIndex = 0;

function loadQuestion() {
    const currentData = quizData[currentQuestionIndex];
    document.getElementById("questionText").innerText = currentData.question;
}

function handleAnswer(isYes) {
    if (isYes) {
        currentQuestionIndex++;
        if (currentQuestionIndex < quizData.length) {
            loadQuestion();
        } else {
            showResult();
        }
    } else {
        alert("nah...then why r u here? ヽ（≧□≦）ノ ");
    }
}

function createConfetti() {
    const wrapper = document.getElementById('confetti-wrapper');
    const colors = ['#f2d74e', '#95c3de', '#ff9a91', '#f283a2', '#75f0a0'];

    for (let i = 0; i < 60; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        const x = (Math.random() - 0.5) * 500;
        const y = (Math.random() - 0.5) * 500;
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.setProperty('--x', `${x}px`);
        confetti.style.setProperty('--y', `${y}px`);
        confetti.style.left = '50%';
        confetti.style.top = '50%';
        wrapper.appendChild(confetti);
        setTimeout(() => confetti.remove(), 2500);
    }
}

function showResult() {
    document.getElementById("quiz-section").classList.add("hidden");
    document.getElementById("result-section").classList.remove("hidden");

    document.getElementById("wishMessage").innerHTML = 
        "Hey b-day girll!!! <br>" +
        "Happy birthday!! <br>" + 
        "Hope you have a happy day, year, and life full of<br>"+
        " happiness, success, and  alot alot of love !! <br>" + 
        "with all my love,venti 🍃 ";

    document.getElementById("birthdayGif").src = "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExZzU3c3Nnbmx1anphMXcxN3IwY3V3YjdrY2xwNmE3YW50dXM4ZW14dCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/Zl7u48zLVFgLpRwq6f/giphy.gif";

    createConfetti();
}

window.onload = loadQuestion;