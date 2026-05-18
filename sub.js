(function () {
    function updateGreeting() {
        var name = sessionStorage.getItem('studentName');
        var heading = document.getElementById('greetHeading');

        if (!heading) {
            return;
        }

        heading.textContent = name ? 'Hi ' + name + '!' : 'Hi there!';
    }

    function installQuizSubmission() {
        if (typeof window.answers !== 'object' || !window.answers) {
            return;
        }

        window.calculateScore = function () {
            var keys = Object.keys(window.answers);
            var unanswered = [];
            var correct = 0;
            var wrong = 0;

            keys.forEach(function (questionKey) {
                var selected = document.querySelector('input[name="' + questionKey + '"]:checked');

                if (!selected) {
                    unanswered.push(questionKey.replace('q', 'Q'));
                    return;
                }

                if (selected.value === window.answers[questionKey]) {
                    correct++;
                } else {
                    wrong++;
                }
            });

            if (unanswered.length > 0) {
                alert('Please answer all questions before submitting. Missing: ' + unanswered.join(', '));
                return;
            }

            sessionStorage.setItem('quizResult', JSON.stringify({
                studentName: sessionStorage.getItem('studentName') || '',
                subject: window.SUBJECT || 'Quiz',
                difficulty: window.DIFFICULTY || 'Level',
                total: window.TOTAL || keys.length,
                correct: correct,
                wrong: wrong,
                skipped: 0
            }));

            window.location.href = 'result.html';
        };
    }

    document.addEventListener('DOMContentLoaded', function () {
        updateGreeting();

        if (typeof window.initProfileBadge === 'function') {
            window.initProfileBadge();
        }

        installQuizSubmission();
    });
}());
