
const envelope = document.getElementById("envelope");
const openButton = document.getElementById("openButton");

function openLetter() {

    if (envelope.classList.contains("open")) {
        return;
    }

    // Otwieramy kopertę
    envelope.classList.add("open");

    // Zmieniamy tekst przycisku
    openButton.textContent = "Wiadomość otwarta ♡";
    openButton.disabled = true;

    // Uruchamiamy serduszka
    createHearts();
}

openButton.addEventListener("click", openLetter);
envelope.addEventListener("click", openLetter);


function createHearts() {

    const symbols = ["♡", "♥", "✿"];

    for (let i = 0; i < 20; i++) {

        const heart = document.createElement("span");

        heart.classList.add("sparkle");

        heart.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        heart.style.left = Math.random() * 100 + "vw";
        heart.style.top = (55 + Math.random() * 30) + "vh";
        heart.style.fontSize = (14 + Math.random() * 17) + "px";
        heart.style.color = "#b99579";

        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 2400);
    }
}
