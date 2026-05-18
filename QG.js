var pageMap = {
    maths_easy: 'maths_easy.html',
    maths_medium: 'maths_medium.html',
    maths_hard: 'maths_hard.html',
    az900_easy: 'az900_easy.html',
    az900_medium: 'az900_medium.html',
    az900_hard: 'az900_hard.html',
    c_easy: 'c_easy.html',
    c_medium: 'c_medium.html',
    c_hard: 'c_hard.html',
    python_easy: 'python_easy.html',
    python_medium: 'python_medium.html',
    python_hard: 'python_hard.html',
    js_easy: 'js_easy.html',
    js_medium: 'js_medium.html',
    js_hard: 'js_hard.html'
};

function applyPresetSelections() {
    var params = new URLSearchParams(window.location.search);
    var subject = params.get('subject');
    var difficulty = params.get('difficulty');
    var name = sessionStorage.getItem('studentName');

    if (name) {
        var nameInput = document.getElementById('nameInput');
        if (nameInput && !nameInput.value.trim()) {
            nameInput.value = name;
        }
    }

    if (subject) {
        var subjectSelect = document.getElementById('subjectSelect');
        if (subjectSelect) {
            subjectSelect.value = subject;
        }
    }

    if (difficulty) {
        var difficultySelect = document.getElementById('difficultySelect');
        if (difficultySelect) {
            difficultySelect.value = difficulty;
        }
    }
}

function goToQuiz() {
    var enteredName = document.getElementById('nameInput').value.trim();
    var storedName = sessionStorage.getItem('studentName');
    var name = enteredName || storedName || '';
    var subject = document.getElementById('subjectSelect').value;
    var difficulty = document.getElementById('difficultySelect').value;

    if (!name) {
        alert('Please enter your name or log in first!');
        return;
    }
    if (!subject) {
        alert('Please select a subject!');
        return;
    }
    if (!difficulty) {
        alert('Please select a difficulty level!');
        return;
    }

    sessionStorage.setItem('studentName', name);

    var key = subject + '_' + difficulty;
    alert('Starting ' + subject.toUpperCase() + ' - ' + difficulty + ' quiz. Good luck, ' + name + '!');
    window.location.href = pageMap[key];
}

document.addEventListener('DOMContentLoaded', function () {
    applyPresetSelections();

    var btn = document.getElementById('startBtn');
    if (btn) {
        btn.addEventListener('click', goToQuiz);
    }
});
