
const yesButton = document.getElementById("yesButton");
const noButton = document.getElementById("noButton");

const videoLink = "https://youtu.be/55wioehsxvA?si=DYSg8uaF1AJBhElz";

// SIM
yesButton.addEventListener("click", () => {
    window.location.href = videoLink;
});

// NÃO
noButton.addEventListener("click", (event) => {
    event.preventDefault();

    const largura = noButton.offsetWidth;
    const altura = noButton.offsetHeight;

    const margem = 15;

    const maxX = window.innerWidth - largura - margem;
    const maxY = window.innerHeight - altura - margem;

    const novoX = margem + Math.random() * (maxX - margem);
    const novoY = margem + Math.random() * (maxY - margem);

    noButton.style.position = "fixed";
    noButton.style.left = novoX + "px";
    noButton.style.top = novoY + "px";
    noButton.style.zIndex = "10";
});


const notification = document.getElementById("notification");

let notificationTimer;

noButton.addEventListener("click", (event) => {
    event.preventDefault();

    // Faz o botão NÃO fugir
    const largura = noButton.offsetWidth;
    const altura = noButton.offsetHeight;
    const margem = 15;

    const maxX = window.innerWidth - largura - margem;
    const maxY = window.innerHeight - altura - margem;

    const novoX = margem + Math.random() * (maxX - margem);
    const novoY = margem + Math.random() * (maxY - margem);

    noButton.style.position = "fixed";
    noButton.style.left = novoX + "px";
    noButton.style.top = novoY + "px";
    noButton.style.zIndex = "10";

    // Mostra a notificação
    notification.classList.add("show");

    // Reinicia os 2 segundos a cada clique
    clearTimeout(notificationTimer);

    notificationTimer = setTimeout(() => {
        notification.classList.remove("show");
    }, 2000);
});