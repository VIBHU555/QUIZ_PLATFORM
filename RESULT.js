document.addEventListener('DOMContentLoaded', function () {
    var rawData = sessionStorage.getItem('quizResult');
    var data = rawData ? JSON.parse(rawData) : null;
    var studentName = sessionStorage.getItem('studentName') || (data && data.studentName) || '';
    var nameHeading = document.getElementById('studentPerformanceName');
    var emailLine = document.getElementById('studentPerformanceEmail');
    var message = '';
    var correct;
    var wrong;
    var skipped;
    var total;
    var pct;

    if (nameHeading) {
        nameHeading.textContent = studentName ? 'Performance of ' + studentName : 'Performance Overview';
    }

    if (emailLine) {
        emailLine.textContent = '';
        emailLine.style.display = 'none';
    }

    if (!data) {
        document.getElementById('subjectInfo').textContent = 'No quiz data found.';
        document.getElementById('bigScore').textContent = '--';
        document.getElementById('correctCount').textContent = '0';
        document.getElementById('wrongCount').textContent = '0';
        document.getElementById('skippedCount').textContent = '0';
        document.getElementById('accuracyLabel').textContent = 'Please complete a quiz first.';
        document.getElementById('motivMessage').textContent = 'Please complete a quiz first to see your results here.';
        return;
    }

    correct = data.correct;
    wrong = data.wrong;
    skipped = data.skipped;
    total = data.total;
    pct = Math.round((correct / total) * 100);

    document.getElementById('subjectInfo').textContent = data.subject + ' - ' + data.difficulty + ' Level';
    document.getElementById('bigScore').textContent = pct + '%';
    document.getElementById('correctCount').textContent = correct;
    document.getElementById('wrongCount').textContent = wrong;
    document.getElementById('skippedCount').textContent = skipped;
    document.getElementById('accuracyLabel').textContent = correct + ' out of ' + total + ' answered correctly';

    setTimeout(function () {
        document.getElementById('accuracyBar').style.width = pct + '%';
    }, 200);

    if (pct === 100) {
        message = 'Perfect score! You nailed it!';
    } else if (pct >= 80) {
        message = 'Great job! You really know this topic well.';
    } else if (pct >= 60) {
        message = 'Nice work! A little more practice and you will ace it.';
    } else if (pct >= 40) {
        message = 'Keep going! Review the topic and try again.';
    } else {
        message = 'Do not give up! Everyone starts somewhere. Try again!';
    }

    document.getElementById('motivMessage').textContent = message;
});
