const homeScoreElement = document.getElementById('home-score');
const guestScoreElement = document.getElementById('guest-score');
const buttons = document.querySelectorAll('.score-btn');
const timerElement = document.querySelector('.timer-el');
const roundElement = document.getElementById('round-el');
const startButton = document.getElementById('start-el');
const rounds = 4;
const roundDuration = 10; // 12 minutes in seconds
let currentRound = 1;


const startTimer = () => {
    let timeLeft = roundDuration;
    timerElement.textContent = formatTime(timeLeft); 
    startButton.disabled = true;
    startButton.removeEventListener('click', startTimer);  

    const timerInterval = setInterval(() => {
        timeLeft--;
        timerElement.textContent = formatTime(timeLeft);

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            startButton.disabled = false;

            // Logic for end of round would go here
            if (currentRound < rounds) {
                currentRound++;
                timerElement.textContent = "0:10";
                roundElement.textContent = currentRound;
                startButton.textContent = `Round ${currentRound}`;
                startButton.addEventListener('click', start);
            } else {
                startButton.textContent = 'New Game';
                roundElement.textContent = '1';
                homeScoreElement.textContent = '0';
                guestScoreElement.textContent = '0';
                currentRound = 1;
                startButton.addEventListener('click', start);
            }
        }
    }, 1000);
};

const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes}:${secs < 10 ? '0' : ''}${secs}`;
}


const start = () => {
    roundElement.textContent = currentRound;
    startButton.textContent = 'Round ' + currentRound;
    startButton.removeEventListener('click', start);
    startTimer();
    buttons.forEach(button => {
        button.addEventListener('click', () => {
            buttonActions(button);
    });
});
};

startButton.addEventListener('click', start);


const buttonActions = (button) => {   
        const [team, , operation] = button.id.split('-');
        const scoreElement = team === 'home' ? homeScoreElement : guestScoreElement;
        let currentScore = parseInt(scoreElement.textContent);  
        currentScore += parseInt(operation);
        scoreElement.textContent = currentScore;
}



