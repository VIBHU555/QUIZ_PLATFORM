function splitStoredName(fullName) {
    var cleanName = (fullName || '').trim();
    var parts;

    if (!cleanName) {
        return {
            first: '',
            middle: '',
            last: ''
        };
    }

    parts = cleanName.split(/\s+/);

    if (parts.length === 1) {
        return {
            first: parts[0],
            middle: '',
            last: ''
        };
    }

    return {
        first: parts[0],
        middle: parts.slice(1, -1).join(' '),
        last: parts[parts.length - 1]
    };
}

function fillExistingDetails() {
    var fields = splitStoredName(sessionStorage.getItem('studentName'));
    var firstName = document.getElementById('firstName');
    var middleName = document.getElementById('middleName');
    var lastName = document.getElementById('lastName');
    var emailInput = document.getElementById('emailInput');
    var phoneInput = document.getElementById('phoneInput');
    var actionButton = document.querySelector('.start-btn');

    if (firstName) {
        firstName.value = fields.first;
    }
    if (middleName) {
        middleName.value = fields.middle;
    }
    if (lastName) {
        lastName.value = fields.last;
    }
    if (emailInput) {
        emailInput.value = sessionStorage.getItem('studentEmail') || '';
    }
    if (phoneInput) {
        phoneInput.value = sessionStorage.getItem('studentPhone') || '';
    }
    if (actionButton && sessionStorage.getItem('studentName')) {
        actionButton.textContent = 'Save Details';
    }
}

function startQuiz() {
    var first = document.getElementById('firstName').value.trim();
    var middle = document.getElementById('middleName').value.trim();
    var last = document.getElementById('lastName').value.trim();
    var email = document.getElementById('emailInput').value.trim();
    var phone = document.getElementById('phoneInput').value.trim();
    var fullName;
    var returnPath;

    if (!first) {
        alert('Please enter your first name!');
        return;
    }
    if (!last) {
        alert('Please enter your last name!');
        return;
    }
    if (!email || !email.includes('@') || !email.includes('.')) {
        alert('Please enter a valid email address!');
        return;
    }
    if (!phone || phone.length < 10 || isNaN(phone)) {
        alert('Please enter a valid 10-digit contact number!');
        return;
    }

    fullName = middle ? first + ' ' + middle + ' ' + last : first + ' ' + last;

    sessionStorage.setItem('studentName', fullName);
    sessionStorage.setItem('studentEmail', email);
    sessionStorage.setItem('studentPhone', phone);

    returnPath = sessionStorage.getItem('returnAfterLogin') || 'Quiz Generator.html';
    sessionStorage.removeItem('returnAfterLogin');
    window.location.href = returnPath;
}

document.addEventListener('DOMContentLoaded', fillExistingDetails);

document.addEventListener('keydown', function (event) {
    if (event.key === 'Enter') {
        startQuiz();
    }
});
