(function () {
    function getProfileData() {
        return {
            name: sessionStorage.getItem('studentName') || '',
            email: sessionStorage.getItem('studentEmail') || '',
            phone: sessionStorage.getItem('studentPhone') || ''
        };
    }

    function getCurrentPage() {
        var fileName = window.location.pathname.split('/').pop() || 'Quiz Generator.html';
        return fileName + window.location.search;
    }

    function ensureProfileStyles() {
        if (document.getElementById('profile-popup-styles')) {
            return;
        }

        var style = document.createElement('style');
        style.id = 'profile-popup-styles';
        style.textContent = [
            'nav .profile-trigger { width: 40px; height: 40px; margin-left: 20px; border: 1px solid #8b5cf6; border-radius: 20px; background: #2563eb; color: #ffffff; font-size: 16px; font-weight: 800; line-height: 40px; text-align: center; cursor: pointer; font-family: inherit; }',
            'nav .profile-trigger:hover { background: #1d4ed8; }',
            '.profile-popup-overlay { position: fixed; inset: 0; display: none; align-items: center; justify-content: center; padding: 24px; background: rgba(10, 15, 30, 0.6); z-index: 500; }',
            '.profile-popup-overlay.is-open { display: flex; }',
            '.profile-popup-card { width: 100%; max-width: 380px; padding: 32px 28px; border-radius: 20px; background: #ffffff; color: #1f2937; box-shadow: 0 24px 60px rgba(15, 23, 42, 0.25); text-align: center; position: relative; }',
            '.profile-popup-close { position: absolute; top: 12px; right: 12px; width: 32px; height: 32px; border: 0; border-radius: 16px; background: #eef2ff; color: #312e81; font-size: 18px; cursor: pointer; }',
            '.profile-popup-avatar { width: 72px; height: 72px; margin: 0 auto 16px; border-radius: 36px; background: #2563eb; color: #ffffff; display: flex; align-items: center; justify-content: center; font-size: 28px; font-weight: 800; }',
            '.profile-popup-name { margin-bottom: 18px; color: #111827; font-size: 24px; font-weight: 800; }',
            '.profile-popup-details { display: grid; gap: 12px; margin-bottom: 24px; text-align: left; }',
            '.profile-popup-item { padding: 12px 14px; border: 1px solid #dbe4ff; border-radius: 14px; background: #f8faff; }',
            '.profile-popup-label { display: block; margin-bottom: 4px; color: #4f46e5; font-size: 12px; font-weight: 700; letter-spacing: 1px; text-transform: uppercase; }',
            '.profile-popup-value { color: #111827; font-size: 15px; font-weight: 600; word-break: break-word; }',
            '.profile-popup-actions { display: flex; justify-content: center; gap: 12px; flex-wrap: wrap; }',
            '.profile-popup-btn { min-width: 132px; padding: 12px 18px; border: 0; border-radius: 20px; background: #2563eb; color: #ffffff; font-size: 14px; font-weight: 700; cursor: pointer; font-family: inherit; }',
            '.profile-popup-btn.secondary { background: #eef2ff; color: #312e81; }',
            '@media (max-width: 760px) { nav .profile-trigger { margin-left: 12px; } .profile-popup-card { padding: 28px 20px; } .profile-popup-name { font-size: 22px; } }'
        ].join('');
        document.head.appendChild(style);
    }

    function fillNameInput(profile) {
        var nameInput = document.getElementById('nameInput');

        if (nameInput && profile.name && !nameInput.value.trim()) {
            nameInput.value = profile.name;
        }
    }

    function ensurePopup() {
        var overlay = document.getElementById('profilePopupOverlay');
        var changeButton;
        var closeButton;

        if (overlay) {
            return overlay;
        }

        overlay = document.createElement('div');
        overlay.id = 'profilePopupOverlay';
        overlay.className = 'profile-popup-overlay';
        overlay.innerHTML = [
            '<div class="profile-popup-card" role="dialog" aria-modal="true" aria-labelledby="profilePopupName">',
            '<button type="button" class="profile-popup-close" aria-label="Close popup">X</button>',
            '<div class="profile-popup-avatar" id="profilePopupAvatar">A</div>',
            '<div class="profile-popup-name" id="profilePopupName">Profile</div>',
            '<div class="profile-popup-details">',
            '<div class="profile-popup-item"><span class="profile-popup-label">Email</span><span class="profile-popup-value" id="profilePopupEmail"></span></div>',
            '<div class="profile-popup-item"><span class="profile-popup-label">Phone</span><span class="profile-popup-value" id="profilePopupPhone"></span></div>',
            '</div>',
            '<div class="profile-popup-actions">',
            '<button type="button" class="profile-popup-btn" id="profilePopupEdit">Change Details</button>',
            '<button type="button" class="profile-popup-btn secondary" id="profilePopupCloseAction">Close</button>',
            '</div>',
            '</div>'
        ].join('');

        document.body.appendChild(overlay);

        overlay.addEventListener('click', function (event) {
            if (event.target === overlay) {
                overlay.classList.remove('is-open');
            }
        });

        closeButton = overlay.querySelector('.profile-popup-close');
        closeButton.addEventListener('click', function () {
            overlay.classList.remove('is-open');
        });

        changeButton = document.getElementById('profilePopupEdit');
        changeButton.addEventListener('click', function () {
            sessionStorage.setItem('returnAfterLogin', getCurrentPage());
            window.location.href = 'login.html';
        });

        document.getElementById('profilePopupCloseAction').addEventListener('click', function () {
            overlay.classList.remove('is-open');
        });

        return overlay;
    }

    function updatePopup(profile) {
        var overlay = ensurePopup();

        document.getElementById('profilePopupAvatar').textContent = profile.name.charAt(0).toUpperCase();
        document.getElementById('profilePopupName').textContent = profile.name;
        document.getElementById('profilePopupEmail').textContent = profile.email || 'Not added';
        document.getElementById('profilePopupPhone').textContent = profile.phone || 'Not added';

        return overlay;
    }

    function renderProfileTrigger(profile, loginLink) {
        var existingButton = loginLink.parentNode.querySelector('.profile-trigger');
        var button = existingButton || document.createElement('button');

        if (!existingButton) {
            button.type = 'button';
            button.className = 'profile-trigger';
            loginLink.parentNode.replaceChild(button, loginLink);
        }

        button.textContent = profile.name.charAt(0).toUpperCase();
        button.title = 'View profile';
        button.setAttribute('aria-label', 'Open profile details');
        button.onclick = function () {
            updatePopup(profile).classList.add('is-open');
        };
    }

    function initProfileBadge() {
        var profile = getProfileData();
        var loginLink = document.querySelector('nav .login-btn');

        fillNameInput(profile);

        if (!loginLink || !profile.name) {
            return;
        }

        ensureProfileStyles();
        renderProfileTrigger(profile, loginLink);
    }

    window.initProfileBadge = initProfileBadge;
    window.renderProfileBanner = initProfileBadge;

    document.addEventListener('DOMContentLoaded', initProfileBadge);
}());
