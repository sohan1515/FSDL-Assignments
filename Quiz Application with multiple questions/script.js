// Shuffle function
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

// Randomize questions on load
window.addEventListener('load', function() {
    const form = document.getElementById('quizForm');
    const questions = Array.from(document.querySelectorAll('.question'));
    shuffleArray(questions);
    questions.forEach(q => form.appendChild(q));
});

let timeLeft = 600; // 10 minutes in seconds
let timerInterval;
const timerElement = document.getElementById('time');
let userName = '';

function updateTimer() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    timerElement.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
    if (timeLeft > 0) {
        timeLeft--;
        timerInterval = setTimeout(updateTimer, 1000);
    } else {
        // Time up, auto submit
        handleFinalSubmit();
    }
}

// Start quiz
document.getElementById('startBtn').addEventListener('click', function() {
    userName = document.getElementById('nameInput').value.trim();
    if (!userName) {
        alert('Please enter your name.');
        return;
    }
    document.getElementById('startForm').style.display = 'none';
    document.getElementById('quiz').style.display = 'block';
    updateTimer();
});

// Progress bar
function updateProgress() {
    const totalQuestions = 5;
    let answered = 0;
    for (let i = 1; i <= totalQuestions; i++) {
        if (document.querySelector(`input[name="q${i}"]:checked`)) {
            answered++;
        }
    }
    const progress = (answered / totalQuestions) * 100;
    document.getElementById('progressBar').style.width = progress + '%';
}

// Listen for radio changes
document.querySelectorAll('input[type="radio"]').forEach(radio => {
    radio.addEventListener('change', updateProgress);
});

// Submit button
document.getElementById('submitBtn').addEventListener('click', function() {
    document.getElementById('quizForm').style.display = 'none';
    document.getElementById('review').style.display = 'block';
    populateReview();
});

// Populate review
function populateReview() {
    const reviewContent = document.getElementById('reviewContent');
    reviewContent.innerHTML = '';
    const questions = document.querySelectorAll('.question');
    questions.forEach((q, index) => {
        const category = q.dataset.category;
        const questionText = q.querySelector('h3').textContent;
        const selected = q.querySelector('input:checked');
        const selectedText = selected ? selected.nextSibling.textContent : 'Not answered';
        const div = document.createElement('div');
        div.className = 'review-question';
        div.innerHTML = `<strong>${category}:</strong> ${questionText}<br><em>Your answer: ${selectedText}</em>`;
        reviewContent.appendChild(div);
    });
}

// Back button
document.getElementById('backBtn').addEventListener('click', function() {
    document.getElementById('review').style.display = 'none';
    document.getElementById('quizForm').style.display = 'block';
});

// Final submit
document.getElementById('finalSubmit').addEventListener('click', handleFinalSubmit);

function handleFinalSubmit() {
    const correctAnswers = {
        q1: 'Paris',
        q2: 'Mars',
        q3: '4',
        q4: 'Harper Lee',
        q5: 'Pacific'
    };

    let score = 0;
    const totalQuestions = 5;

    for (let i = 1; i <= totalQuestions; i++) {
        const selectedOption = document.querySelector(`input[name="q${i}"]:checked`);
        if (selectedOption && selectedOption.value === correctAnswers[`q${i}`]) {
            score++;
        }
    }

    // Store history
    const history = JSON.parse(localStorage.getItem('quizHistory') || '[]');
    const attempt = {
        name: userName,
        score: score,
        date: new Date().toLocaleString()
    };
    history.push(attempt);
    localStorage.setItem('quizHistory', JSON.stringify(history));

    // Clear timer
    clearTimeout(timerInterval);

    // Show result
    document.getElementById('score').textContent = score;
    displayHistory();
    document.getElementById('result').style.display = 'block';
    document.getElementById('review').style.display = 'none';
    document.getElementById('quiz').style.display = 'none';
}

// Display history
function displayHistory() {
    const history = JSON.parse(localStorage.getItem('quizHistory') || '[]');
    const historyDiv = document.getElementById('history');
    historyDiv.innerHTML = '';
    if (history.length === 0) {
        historyDiv.innerHTML = '<p>No previous attempts.</p>';
        return;
    }
    history.forEach(attempt => {
        const div = document.createElement('div');
        div.innerHTML = `<strong>${attempt.name}</strong> scored ${attempt.score}/5 on ${attempt.date}`;
        historyDiv.appendChild(div);
    });
}