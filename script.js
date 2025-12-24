function updateClock() {
    const now = new Date();

    // Format Date: YEAR - MONTH - DAY
    const year = now.getFullYear();
    const monthNames = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
    const month = monthNames[now.getMonth()];
    const date = String(now.getDate()).padStart(2, '0');

    // Update Date Display
    const dateString = `${year} · ${month} · ${date}`;
    document.getElementById('date').textContent = dateString;

    // Format Time: HH:MM:SS
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');

    // Format Milliseconds
    const ms = String(now.getMilliseconds()).padStart(3, '0');

    // Update Time Display
    document.getElementById('time').textContent = `${hours}:${minutes}:${seconds}`;
    document.getElementById('milliseconds').textContent = `.${ms}`;

    // Request next frame
    requestAnimationFrame(updateClock);
}

// Initialize on load
document.addEventListener('DOMContentLoaded', updateClock);
