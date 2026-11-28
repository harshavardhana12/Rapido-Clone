
const header = document.querySelector('header');
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger?.addEventListener('click', () => {
    navLinks.classList.toggle('open');
});

document.querySelectorAll('.nav-links a').forEach(a => {
    a.addEventListener('click', () => {
        navLinks.classList.remove('open');
    });
});

window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 10);
});

const io = new IntersectionObserver(es => {
    es.forEach((e, i) => {
        if (e.isIntersecting) {
            setTimeout(() => {
                e.target.classList.add('visible');
            }, i * 70);

            io.unobserve(e.target);
        }
    });
}, {
    threshold: 0.12
});

document.querySelectorAll('.reveal').forEach(el => {
    io.observe(el);
});

const counters = document.querySelectorAll('[data-count]');

const cio = new IntersectionObserver(es => {
    es.forEach(e => {
        if (!e.isIntersecting) return;

        const el = e.target;
        const t = +el.dataset.count;

        let n = 0;
        const s = t / 70;

        const x = setInterval(() => {
            n += s;

            if (n >= t) {
                n = t;
                clearInterval(x);
            }

            el.textContent = Math.floor(n).toLocaleString('en-IN') + '+';
        }, 18);

        cio.unobserve(el);
    });
}, {
    threshold: 0.5
});

counters.forEach(c => {
    cio.observe(c);
});

// FAQ accordion
document.querySelectorAll('.faq-q').forEach(q => {
    q.addEventListener('click', () => {
        const item = q.parentElement;

        document.querySelectorAll('.faq-item').forEach(i => {
            if (i !== item) {
                i.classList.remove('open');
            }
        });

        item.classList.toggle('open');
    });
});

// Contact form
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', e => {
        e.preventDefault();

        const f = contactForm;
        const msg = document.getElementById('contactMsg');

        let ok = true;

        const set = (el, m) => {
            el.closest('.field').classList.add('error');
            el.closest('.field').querySelector('.error-text').textContent = m;
            ok = false;
        };

        document.querySelectorAll('#contactForm .field').forEach(x => {
            x.classList.remove('error');
        });

        msg.className = 'msg';

        if (!f.name.value.trim()) {
            set(f.name, 'Name is required.');
        }

        if (!f.email.value.trim()) {
            set(f.email, 'Email is required.');
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.value.trim())) {
            set(f.email, 'Enter a valid email.');
        }

        if (!f.message.value.trim()) {
            set(f.message, 'Message is required.');
        }

        if (ok) {
            msg.className = 'msg success';
            msg.textContent = '✅ Thanks! Our support team will contact you soon.';

            setTimeout(() => {
                contactForm.reset();
            }, 2500);
        } else {
            msg.className = 'msg error';
            msg.textContent = '⚠ Please correct the highlighted fields.';
        }
    });
}

window.addEventListener('error', e => {
    const t = e.target;

    if (t && t.tagName === 'IMG' && !t.dataset.fb) {
        t.dataset.fb = 1;
        t.src = 'assets/images/fallback.svg';
    }
}, true);
