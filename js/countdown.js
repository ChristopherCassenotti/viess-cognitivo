const countdownElement = document.getElementById('countdown');
//tempo padrão
let timeInSeconds = (4 * 3600) + (20 * 60) + 46;

function updateCountdown() {
    //não deixa o tempo ficar negativo
    if (timeInSeconds <= 0) {
        countdownElement.textContent = '00:00:00';
        clearInterval(timer);
        return;
    }

    //converte para horas, minutos e segundos
    const hours = Math.floor(timeInSeconds / 3600);
    const minutes = Math.floor((timeInSeconds % 3600) / 60);
    const seconds = timeInSeconds % 60;

    //converte para um String e formata na tela
    countdownElement.textContent =
        `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    timeInSeconds--;
}

const timer = setInterval(updateCountdown, 1000);

updateCountdown();