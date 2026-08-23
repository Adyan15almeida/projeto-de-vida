const dataObjetivo = new Date("2027-12-31T23:59:59").getTime();

function atualizarContador() {
    const agora = new Date().getTime();
    const diferenca = dataObjetivo - agora;

    if (diferenca < 0) {
        clearInterval(intervalo);
        document.querySelector(".contador").innerHTML = "<h3>Objetivo Alcançado! 🎉</h3>";
        return;
    }

    const dias = Math.floor(diferenca / (1000 * 60 * 60 * 24));
    const horas = Math.floor((diferenca % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutos = Math.floor((diferenca % (1000 * 60 * 60)) / (1000 * 60));
    const segundos = Math.floor((diferenca % (1000 * 60)) / 1000);

    document.getElementById("dias").textContent = String(dias).padStart(2, '0');
    document.getElementById("horas").textContent = String(horas).padStart(2, '0');
    document.getElementById("minutos").textContent = String(minutos).padStart(2, '0');
    document.getElementById("segundos").textContent = String(segundos).padStart(2, '0');
}

const intervalo = setInterval(atualizarContador, 1000);
atualizarContador();