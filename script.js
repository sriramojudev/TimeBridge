
// 1. SELECT ELEMENTS
const locationSelect = document.getElementById("locationSelect");
const themeToggle = document.querySelector(".theme-btn");
const btnEmoji = document.getElementById("btn-emoji"); 
const mainEmoji = document.getElementById("main-emoji");

// 2. THEME INITIALIZATION
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    if (mainEmoji) mainEmoji.textContent = "🌕";
    if (btnEmoji) btnEmoji.textContent = "☀️";
}

const zones = [
    "UTC",
    "America/New_York",
    "America/Chicago",
    "America/Denver",
    "America/Los_Angeles",
    "America/Toronto",

    "America/Sao_Paulo",
    "America/Argentina/Buenos_Aires",

    "Europe/London",
    "Europe/Paris",
    "Europe/Berlin",
    "Europe/Moscow",

    "Asia/Dubai",
    "Asia/Riyadh",
    "Asia/Kolkata",
    "Asia/Kathmandu",
    "Asia/Tehran",
    "Asia/Kabul",
    "Asia/Dhaka",
    "Asia/Shanghai",
    "Asia/Hong_Kong",
    "Asia/Tokyo",
    "Asia/Seoul",

    "Australia/Perth",
    "Australia/Sydney",
    "Pacific/Auckland",
    "Pacific/Honolulu"
];
// 4. POPULATE DROPDOWN
function getUTCOffset(timeZone) {
    const now = new Date();
    const tzDate = new Date(now.toLocaleString("en-US", { timeZone }));
    const utcDate = new Date(now.toLocaleString("en-US", { timeZone: "UTC" }));

    const diff = (tzDate - utcDate) / 60000; // minutes

    const sign = diff >= 0 ? "+" : "-";
    const abs = Math.abs(diff);

    const hours = String(Math.floor(abs / 60)).padStart(2, "0");
    const mins = String(abs % 60).padStart(2, "0");

    return `UTC${sign}${hours}:${mins}`;
}

zones.forEach(zone => {
    const opt = document.createElement("option");

    const city = zone.split("/").pop().replace("_", " ");

    opt.value = zone;
    opt.textContent = `${city}   ${getUTCOffset(zone)}`;

    locationSelect.appendChild(opt);
});

// 5. CLOCK ELEMENTS
const flips = {
    hour1: document.getElementById("hour1"), hour2: document.getElementById("hour2"),
    min1: document.getElementById("min1"), min2: document.getElementById("min2"),
    sec1: document.getElementById("sec1"), sec2: document.getElementById("sec2"),
    mon1: document.getElementById("mon1"), mon2: document.getElementById("mon2"), mon3: document.getElementById("mon3"),
    day1: document.getElementById("day1"), day2: document.getElementById("day2"),
    y1: document.getElementById("y1"), y2: document.getElementById("y2"), y3: document.getElementById("y3"), y4: document.getElementById("y4")
};

// 6. CLOCK LOGIC (DST SAFE)
function updateClock() {
    if (!locationSelect) return;

    const tz = locationSelect.value;
    const now = new Date();

    const formatter = new Intl.DateTimeFormat("en-US", {
        timeZone: tz,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
        day: "2-digit",
        month: "short",
        year: "numeric"
    });

    const parts = formatter.formatToParts(now);
    const get = type => parts.find(p => p.type === type).value;

    const h = get("hour");
    const m = get("minute");
    const s = get("second");
    const day = get("day");
    const year = get("year");
    const mon = get("month").toUpperCase();

    if (flips.hour1) {
        updateFlip(flips.hour1, h[0]); updateFlip(flips.hour2, h[1]);
        updateFlip(flips.min1, m[0]); updateFlip(flips.min2, m[1]);
        updateFlip(flips.sec1, s[0]); updateFlip(flips.sec2, s[1]);

        updateFlip(flips.mon1, mon[0]); updateFlip(flips.mon2, mon[1]); updateFlip(flips.mon3, mon[2]);

        updateFlip(flips.day1, day[0]); updateFlip(flips.day2, day[1]);

        updateFlip(flips.y1, year[0]); updateFlip(flips.y2, year[1]); updateFlip(flips.y3, year[2]); updateFlip(flips.y4, year[3]);
    }
}

// 7. FLIP ANIMATION
function updateFlip(el, val) {
    if (el && el.textContent !== val) {
        el.classList.add("animate");
        setTimeout(() => { el.textContent = val; }, 150);
        setTimeout(() => { el.classList.remove("animate"); }, 300);
    }
}

// 8. THEME TOGGLE
if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        const isDark = document.body.classList.toggle("dark-mode");
        localStorage.setItem("theme", isDark ? "dark" : "light");
        if (mainEmoji) mainEmoji.textContent = isDark ? "🌕" : "🌍";
        if (btnEmoji) btnEmoji.textContent = isDark ? "☀️" : "🌕";
    });
}

// 9. START CLOCK + AUTO-DETECT USER TIMEZONE
if (locationSelect) {
    const userTZ = Intl.DateTimeFormat().resolvedOptions().timeZone;
    locationSelect.value = userTZ;

    setInterval(updateClock, 1000);
    updateClock();
}
function animateValue(element, start, end, duration, direction = "up") {
    let current = start;
    const range = Math.abs(end - start);
    if (range === 0) return;

    const stepTime = Math.max(Math.floor(duration / range), 20);

    const step = () => {
        if (direction === "up") {
            current++;
        } else {
            current--;
        }

        element.textContent = current;
        element.classList.add("animate");

        setTimeout(() => {
            element.classList.remove("animate");
        }, 150);

        if (
            (direction === "up" && current < end) ||
            (direction === "down" && current > end)
        ) {
            setTimeout(step, stepTime);
        }
    };

    step();
}