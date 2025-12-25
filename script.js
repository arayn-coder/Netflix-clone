document.addEventListener("DOMContentLoaded", function () {
    const scrollWrapper = document.querySelector(".scroll-wrapper");

    function scrollLeft() {
        console.log("Scrolling left"); // Debugging log
        scrollWrapper.scrollBy({ left: -500, behavior: "smooth" });
    }

    function scrollRight() {
        console.log("Scrolling right"); // Debugging log
        scrollWrapper.scrollBy({ left: 500, behavior: "smooth" });
    }

    document.querySelector(".prev").addEventListener("click", scrollLeft);
    document.querySelector(".next").addEventListener("click", scrollRight);
});
