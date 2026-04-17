const themeBtn = document.querySelector('.theme-btn');

// Apply saved theme + icon
function applyTheme() {
    const isDark = localStorage.getItem('theme') === 'dark';

    document.body.classList.toggle('dark-mode', isDark);

    if (themeBtn) {
        themeBtn.textContent = isDark ? '☀️' : '🌙';
    }
}

// Run on load
applyTheme();

// Only add click if button exists
if (themeBtn) {
    themeBtn.addEventListener('click', () => {
        const isDark = document.body.classList.toggle('dark-mode');

        localStorage.setItem('theme', isDark ? 'dark' : 'light');

        themeBtn.textContent = isDark ? '☀️' : '🌙';
    });
}

// FLIP ANIMATION ENGINE (FORWARD SUPPORT)
function animateValue(element, start, end, duration, direction = "up") {
    let current = start;
    const range = Math.abs(start - end);
    if (range === 0) return;

    // Dynamically adjust stepTime based on the current value (faster for larger numbers)
    const stepTime = Math.max(Math.floor(duration / range), 5); // Faster step time for large counts (lower value = faster)

    const step = () => {
        current += (direction === "up" ? 1 : -1);  // Always count upwards

        element.textContent = current;

        element.classList.add("animate");
        setTimeout(() => element.classList.remove("animate"), 1);  // Shorter animation duration (faster)

        // Make stepTime faster for larger counts
        if (current < end) {
            // Decrease stepTime as current gets larger (higher day counts will flip faster)
            const dynamicStepTime = Math.max(Math.floor(stepTime * (1 - (current / end))), 1);
            setTimeout(step, dynamicStepTime);  // Make increments faster for higher values
        }
    };

    step();
}

// DATE HELPERS
function getDaysInMonth(year, month) {
    return new Date(year, month, 0).getDate();
}

function calculateFuture() {
    const d = parseInt(document.getElementById('day').value);
    const m = parseInt(document.getElementById('month').value);
    const y = parseInt(document.getElementById('year').value);

    const resultDiv = document.getElementById('result');

    // VALIDATION
    if (isNaN(d) || isNaN(m) || isNaN(y)) {
        resultDiv.innerHTML = "<span class='error-text'>Please fill all boxes!</span>";
        return;
    }
    // YEAR RANGE VALIDATION
    if (y < 2026 || y > 2052) {
    resultDiv.innerHTML = "<span class='error-text'>Year should be between 2026 and 2052!</span>";
    return;
}
    if (m < 1 || m > 12) {
        resultDiv.innerHTML = "<span class='error-text'>Invalid Month!</span>";
        return;
    }

    const maxDays = getDaysInMonth(y, m);
    if (d > maxDays) {
        resultDiv.innerHTML = `<span class='error-text'>Invalid Date!</span>`;
        return;
    }
    

    const inputDate = new Date(y, m - 1, d);
    const now = new Date();
    now.setHours(0, 0, 0, 0);

    if (inputDate < now) {
        resultDiv.innerHTML = "<span class='error-text'>This date is in the Past! Use Go Back or use a future date!</span>";
        return;
    }

    // CALCULATIONS
    const diffTime = inputDate - now;
    const years = Math.floor(diffTime / (1000 * 60 * 60 * 24 * 365.25));
    const months = Math.floor(diffTime / (1000 * 60 * 60 * 24 * 30.44));
    const weeks = Math.floor(diffTime / (1000 * 60 * 60 * 24 * 7));
    const days = Math.floor(diffTime / (1000 * 60 * 60 * 24));

    // RESET FLIP UI (IMPORTANT)
    resultDiv.innerHTML = `
        <div class="flip" id="years">${years}</div>
        <div class="label">Years</div>
        <div class="flip" id="months">${months}</div>
        <div class="label">Months</div>
        <div class="flip" id="weeks">${weeks}</div>
        <div class="label">Weeks</div>
        <div class="flip" id="days">${days}</div>
        <div class="label">Days</div>
    `;

    // re-select elements AFTER render
    const yEl = document.getElementById("years");
    const mEl = document.getElementById("months");
    const wEl = document.getElementById("weeks");
    const dEl = document.getElementById("days");

    
    // ANIMATION (faster staggered 0.1s delay between each value)
    animateValue(yEl, 0, years, 600, "up");
    setTimeout(() => animateValue(mEl, 0, months, 600, "up"), 100);
    setTimeout(() => animateValue(wEl, 0, weeks, 600, "up"), 200);
    setTimeout(() => animateValue(dEl, 0, days, 600, "up"), 300);
}