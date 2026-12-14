
const albumElement = document.getElementById("album");

const book = new St.PageFlip(albumElement, {
    width: 300,
    height: 400,

    size: "stretch",

    minWidth: 250,
    maxWidth: 600,

    minHeight: 300,
    maxHeight: 800,

    showCover: true,
    usePortrait: false,

    maxShadowOpacity: 0.5,

    flippingTime: 1000,

    mobileScrollSupport: false
});

book.loadFromHTML(
    document.querySelectorAll(".page")
);

const flipSound = document.getElementById("flipSound");

book.on("flip", () => {
    flipSound.currentTime = 0;
    flipSound.play().catch(() => {});
});

// Navigation

document.getElementById("next").addEventListener("click", () => {
    book.flipNext();
});

document.getElementById("prev").addEventListener("click", () => {
    book.flipPrev();
});

// Page counter

function updateCounter() {
    const current = book.getCurrentPageIndex() + 1;
    const total = book.getPageCount();

    document.getElementById("page-number").textContent =
        `${String(current).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
}

book.on("flip", updateCounter);

book.on("init", updateCounter);
