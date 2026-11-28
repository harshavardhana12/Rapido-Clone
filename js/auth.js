
document.querySelectorAll('.toggle-pass').forEach(b => {

    b.addEventListener('click', () => {

        const i = document.getElementById(b.dataset.target);

        i.type = i.type === 'password' ? 'text' : 'password';

        b.textContent = i.type === 'password' ? '👁' : '🙈';

    });

});


// Login Form
const loginForm = document.getElementById('loginForm');

if (loginForm) {

    loginForm.addEventListener('submit', e => {

        e.preventDefault();

        const f = loginForm;
        const msg = document.getElementById('loginMsg');

        let ok = true;

        const set = (el, m) => {

            el.closest('.field').classList.add('error');

            el.closest('.field').querySelector('.error-text').textContent = m;

            ok = false;

        };

        document.querySelectorAll('#loginForm .field').forEach(x => {
            x.classList.remove('error');
        });

        msg.className = 'msg';

        if (!f.identifier.value.trim()) {

            set(f.identifier, 'Email or mobile number is required.');

        } else if (
            !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.identifier.value.trim()) &&
            !/^[6-9]\d{9}$/.test(f.identifier.value.trim())
        ) {

            set(f.identifier, 'Enter a valid email or 10-digit mobile number.');

        }

        if (!f.password.value) {

            set(f.password, 'Password is required.');

        } else if (f.password.value.length < 8) {

            set(f.password, 'Password must be at least 8 characters.');

        }

        if (ok) {

            msg.className = 'msg success';

            msg.textContent = '✅ Login successful! Redirecting to home...';

            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1800);

        } else {

            msg.className = 'msg error';

            msg.textContent = '⚠ Please correct the highlighted fields.';

        }

    });

}


// Signup Form
const signupForm = document.getElementById('signupForm');

if (signupForm) {

    signupForm.addEventListener('submit', e => {

        e.preventDefault();

        const f = signupForm;
        const msg = document.getElementById('signupMsg');

        let ok = true;

        const set = (el, m) => {

            el.closest('.field').classList.add('error');

            el.closest('.field').querySelector('.error-text').textContent = m;

            ok = false;

        };

        document.querySelectorAll('#signupForm .field').forEach(x => {
            x.classList.remove('error');
        });

        msg.className = 'msg';

        if (!f.fullname.value.trim()) {

            set(f.fullname, 'Full name is required.');

        }

        if (!f.phone.value.trim()) {

            set(f.phone, 'Mobile number is required.');

        } else if (!/^[6-9]\d{9}$/.test(f.phone.value.trim())) {

            set(f.phone, 'Enter a valid 10-digit mobile number.');

        }

        if (!f.email.value.trim()) {

            set(f.email, 'Email is required.');

        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.value.trim())) {

            set(f.email, 'Enter a valid email.');

        }

        if (!f.password.value) {

            set(f.password, 'Password is required.');

        } else if (
            f.password.value.length < 8 ||
            !/[A-Za-z]/.test(f.password.value) ||
            !/\d/.test(f.password.value)
        ) {

            set(
                f.password,
                'Use at least 8 characters with letters and numbers.'
            );

        }

        if (!f.confirm.value) {

            set(f.confirm, 'Please confirm your password.');

        } else if (f.confirm.value !== f.password.value) {

            set(f.confirm, 'Passwords do not match.');

        }

        if (ok) {

            msg.className = 'msg success';

            msg.textContent = '🎉 Account created successfully! Redirecting to login...';

            setTimeout(() => {
                window.location.href = 'login.html';
            }, 1800);

        } else {

            msg.className = 'msg error';

            msg.textContent = '⚠ Please correct the highlighted fields.';

        }

    });

}
