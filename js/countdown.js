const countdownElement = document.getElementById('countdown');
let timeInSeconds = (4 * 3600) + (20 * 60) + 46;
function updateCountdown() {
    if (timeInSeconds <= 0) {
        countdownElement.textContent = '00:00:00';
        clearInterval(timer);
        return;
    }
    const hours = Math.floor(timeInSeconds / 3600);
    const minutes = Math.floor((timeInSeconds % 3600) / 60);
    const seconds = timeInSeconds % 60;
    countdownElement.textContent =
        `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    timeInSeconds--;
}
const timer = setInterval(updateCountdown, 1000);
updateCountdown();