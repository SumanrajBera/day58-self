const leftBtn = document.querySelector(".leftBtn")
const rightBtn = document.querySelector(".rightBtn")
const displayCards = document.querySelector(".displayCards")
const card = displayCards.querySelector('.card');
const cardStyle = window.getComputedStyle(card);
const cardWidth = card.offsetWidth + 16; // include gap

let isDragging = false

const scrollAmount = 300;

leftBtn.addEventListener("click", function () {
    displayCards.scrollBy({ left: -cardWidth, behavior: "smooth" });
    // displayCards.scrollBy({ left: -scrollAmount, behavior: "smooth" });
});

rightBtn.addEventListener("click", function () {
    displayCards.scrollBy({ left: cardWidth, behavior: "smooth" });
    // displayCards.scrollBy({ left: scrollAmount, behavior: "smooth" });
});

let startX = null
let startScrollLeft = null;

displayCards.addEventListener("mousedown", function (e) {
    e.preventDefault()
    isDragging = true
    startX = e.clientX;
    startScrollLeft = displayCards.scrollLeft;
})

document.addEventListener("mousemove", function (e) {
    if (!isDragging) return;
    let totalX = e.clientX - startX
    displayCards.scrollLeft = startScrollLeft - totalX * 1
})

document.addEventListener("mouseup", function () {
    isDragging = false
})