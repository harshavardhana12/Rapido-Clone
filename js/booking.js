
const locations = [
    "Connaught Place, New Delhi",
    "India Gate, New Delhi",
    "Karol Bagh, New Delhi",
    "Saket, New Delhi",
    "Dwarka Sector 21, New Delhi",
    "Noida Sector 62",
    "Gurugram Cyber City",
    "Faridabad Sector 15",
    "Rajiv Chowk Metro",
    "Airport T3, New Delhi"
];

const rideTypes = {
    bike: {
        name: "Bike Taxi",
        base: 15,
        perKm: 8,
        img: "photo-1558981403-c5f9899a28bc"
    },

    auto: {
        name: "Auto Ride",
        base: 25,
        perKm: 12,
        img: "photo-1524492412937-b28074a5d7da"
    },

    cab: {
        name: "Cab Booking",
        base: 45,
        perKm: 18,
        img: "photo-1502877338535-766e1452684a"
    }
};

const distances = {
    short: {
        label: "Short ride (up to 5 km)",
        km: 4,
        min: 12
    },

    medium: {
        label: "Medium ride (5–15 km)",
        km: 10,
        min: 25
    },

    long: {
        label: "Long ride (15+ km)",
        km: 22,
        min: 45
    }
};

function initBooking(preset) {

    const form = document.getElementById('bookingForm');

    if (!form) return;

    const pickup = form.pickup;
    const drop = form.drop;
    const dist = form.distance;
    const type = form.rideType;
    const options = document.getElementById('rideOptions');

    const dl = document.getElementById('locationList');

    if (dl) {
        dl.innerHTML = locations.map(l => `<option value="${l}">`).join('');
    }

    if (preset) {
        type.value = preset;
    }

    function render() {

        const d = distances[dist.value];
        const r = rideTypes[type.value];

        const fare = Math.round(r.base + r.perKm * d.km);

        options.innerHTML = Object.entries(rideTypes).map(([k, v]) => {

            const f = Math.round(v.base + v.perKm * d.km);

            const t = Math.round(
                d.min * (k === 'bike' ? .7 : k === 'cab' ? 1.2 : 1)
            );

            return `
                <div class="ride-option ${k === type.value ? 'selected' : ''}" data-type="${k}">

                    <img
                        src="https://images.unsplash.com/${v.img}?auto=format&fit=crop&w=600&q=80"
                        alt="${v.name}"
                    >

                    <h4>${v.name}</h4>

                    <div class="eta">
                        ≈ ${t} min · ${d.km} km
                    </div>

                    <div class="fare">
                        ₹${f}
                        <small>estimated fare</small>
                    </div>

                    <button class="btn btn-yellow" data-book="${k}">
                        Book Now
                    </button>

                </div>
            `;

        }).join('');

        options.querySelectorAll('[data-book]').forEach(b => {

            b.onclick = e => {
                e.preventDefault();
                openModal(b.dataset.book, d);
            };

        });
    }

    form.addEventListener('submit', e => {

        e.preventDefault();

        render();

        options.scrollIntoView({
            behavior: 'smooth',
            block: 'center'
        });

    });

    type.addEventListener('change', render);
    dist.addEventListener('change', render);

    render();
}

function openModal(k, d) {

    const r = rideTypes[k];

    const fare = Math.round(r.base + r.perKm * d.km);

    const m = document.getElementById('bookingModal');

    if (!m) return;

    m.querySelector('.modal-details').innerHTML = `

        <div>
            <span>Ride type</span>
            <b>${r.name}</b>
        </div>

        <div>
            <span>Pickup</span>
            <b>${document.getElementById('bookingForm').pickup.value || 'Demo pickup'}</b>
        </div>

        <div>
            <span>Drop</span>
            <b>${document.getElementById('bookingForm').drop.value || 'Demo drop'}</b>
        </div>

        <div>
            <span>Distance</span>
            <b>${d.km} km</b>
        </div>

        <div>
            <span>Estimated time</span>
            <b>${d.min} min</b>
        </div>

        <div>
            <span>Estimated fare</span>
            <b>₹${fare}</b>
        </div>

    `;

    m.classList.add('open');
}

document.addEventListener('click', e => {

    if (e.target.closest('[data-close-modal]')) {
        document.getElementById('bookingModal')?.classList.remove('open');
    }

    if (e.target.id === 'bookingModal') {
        e.target.classList.remove('open');
    }

    if (e.target.closest('[data-confirm]')) {

        const m = document.getElementById('bookingModal');

        m.querySelector('.modal-box').innerHTML = `
            <div class="icon">✅</div>

            <h3>Booking Confirmed!</h3>

            <p>
                Your demo ride has been booked.
                A captain will be assigned shortly.
            </p>

            <button class="btn btn-yellow" data-close-modal>
                Done
            </button>
        `;

    }

});

document.querySelectorAll('[data-booking]').forEach(el => {
    initBooking(el.dataset.booking);
});
