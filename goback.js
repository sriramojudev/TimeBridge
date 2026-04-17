const themeBtn = document.querySelector('.theme-btn');

// Set initial theme + icon
function applyTheme() {
    const isDark = localStorage.getItem('theme') === 'dark';

    if (isDark) {
        document.body.classList.add('dark-mode');
        themeBtn.textContent = '☀️'; // sun icon
    } else {
        document.body.classList.remove('dark-mode');
        themeBtn.textContent = '🌙'; // moon icon
    }
}

// Run on load
if (themeBtn) {
    applyTheme();

    themeBtn.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');

        const isDark = document.body.classList.contains('dark-mode');

        // Save theme
        localStorage.setItem('theme', isDark ? 'dark' : 'light');

        // Update icon
        themeBtn.textContent = isDark ? '☀️' : '🌙';
    });
}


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

function calculatePast() {
    const d = parseInt(document.getElementById('day').value);
    const m = parseInt(document.getElementById('month').value);
    const y = parseInt(document.getElementById('year').value);

    const resultDiv = document.getElementById('result');

    
    // VALIDATION
    if (isNaN(d) || isNaN(m) || isNaN(y)) {
        resultDiv.innerHTML = "<span class='error-text'>Please fill all boxes!</span>";
        return;
    }

    if (m < 1 || m > 12) {
        resultDiv.innerHTML = "<span class='error-text'>Invalid Month!</span>";
        return;
    }


     if (y < 1999 || y > 2026) {
    resultDiv.innerHTML = "<span class='error-text'>Year should be between 1999 and 2026!</span>";
    return;
}

    const maxDays = getDaysInMonth(y, m);
    if (d > maxDays) {
        resultDiv.innerHTML = "<span class='error-text'>Invalid Date!</span>";
        return;
    }

    const inputDate = new Date(y, m - 1, d);
    const now = new Date();
    now.setHours(0, 0, 0, 0);

    if (inputDate > now) {
        resultDiv.innerHTML = "<span class='error-text'>This date is in the Future! Use Go Forward or use a past date!</span>";
        return;
    }

    // CALCULATE
    const diffTime = now - inputDate;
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

    // ANIMATION (for faster days flip, use the updated animateValue)
    animateValue(yEl, 0, years, 400);   // Fast flip for years
    setTimeout(() => animateValue(mEl, 0, months, 400), 100);  // Fast stagger for months
    setTimeout(() => animateValue(wEl, 0, weeks, 400), 200);   // Fast stagger for weeks
    setTimeout(() => animateValue(dEl, 0, days, 100), 300);    // Super fast days flip (100ms duration)
}