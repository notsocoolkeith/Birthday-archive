
const envelopePage = document.getElementById("envelope-page");
const newsPage = document.getElementById("news-page");
const giftsPage = document.getElementById("gifts-page");
const letterPage = document.getElementById("letter-page");

const envelope = document.querySelector(".envelope-container");
const flap = document.querySelector(".envelope-flap");

// Open envelope
envelope.addEventListener("click", () => {
    flap.style.transform = "rotateX(180deg)";

    setTimeout(() => {
        envelopePage.classList.add("hidden");
        newsPage.classList.remove("hidden");
        window.scrollTo(0, 0);
    }, 650);
});

// Open gifts page
document.getElementById("suspicious-button")
    .addEventListener("click", () => {
        newsPage.classList.add("hidden");
        giftsPage.classList.remove("hidden");
        window.scrollTo(0, 0);
    });

// Play voice recordings
document.querySelectorAll(".gift").forEach((gift) => {
    const giftBox = gift.querySelector(".gift-box");
    const audio = gift.querySelector("audio");

    giftBox.addEventListener("click", () => {

        document.querySelectorAll("audio").forEach((other) => {
            if (other !== audio) {
                other.pause();
            }
        });

        if (!audio.getAttribute("src")) {
            audio.src = gift.dataset.audio;
        }

        audio.style.display = "block";

        audio.play().catch(() => {
            // Audio file may not have been uploaded yet.
        });
    });
});

// Reveal letter
document.getElementById("letter-button")
    .addEventListener("click", () => {
        letterPage.classList.remove("hidden");

        letterPage.scrollIntoView({
            behavior: "smooth"
        });
    });
