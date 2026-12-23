// Get the pages
const envelopePage = document.getElementById("envelope-page");
const newsPage = document.getElementById("news-page");
const giftsPage = document.getElementById("gifts-page");
const letterPage = document.getElementById("letter-page");

// Open the envelope
const envelope = document.querySelector(".envelope-container");
const flap = document.querySelector(".envelope-flap");

envelope.addEventListener("click", () => {
    flap.style.transform = "rotateX(180deg)";

    setTimeout(() => {
        envelopePage.classList.add("hidden");
        newsPage.classList.remove("hidden");
    }, 650);
});

// Open the gifts page
const suspiciousButton = document.getElementById("suspicious-button");

suspiciousButton.addEventListener("click", () => {
    newsPage.classList.add("hidden");
    giftsPage.classList.remove("hidden");
});

// Play voice notes
document.querySelectorAll(".gift").forEach((gift) => {
    const giftBox = gift.querySelector(".gift-box");
    const audio = gift.querySelector("audio");
    const audioFile = gift.dataset.audio;

    giftBox.addEventListener("click", () => {
        if (!audio.src || !audio.src.endsWith(audioFile)) {
            audio.src = audioFile;
        }

        audio.classList.remove("hidden");
        audio.play().catch(() => {
            // The visitor can press play using the audio controls.
        });
    });
});

// Reveal the personal letter
const letterButton = document.getElementById("letter-button");

letterButton.addEventListener("click", () => {
    letterPage.classList.remove("hidden");

    letterPage.scrollIntoView({
        behavior: "smooth"
    });
});
