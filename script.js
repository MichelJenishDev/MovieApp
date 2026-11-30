const movieTrack = document.querySelector(".movielist-wrapper");
const previousArrow = document.querySelector(".slider-arrow-left");
const nextArrow = document.querySelector(".slider-arrow-right");

if (movieTrack && previousArrow && nextArrow) {
    const updateArrowState = () => {
        const maxScrollLeft = movieTrack.scrollWidth - movieTrack.clientWidth;
        previousArrow.disabled = movieTrack.scrollLeft <= 1;
        nextArrow.disabled = movieTrack.scrollLeft >= maxScrollLeft - 1;
    };

    previousArrow.addEventListener("click", () => {
        movieTrack.scrollBy({ left: -movieTrack.clientWidth, behavior: "smooth" });
    });

    nextArrow.addEventListener("click", () => {
        movieTrack.scrollBy({ left: movieTrack.clientWidth, behavior: "smooth" });
    });

    movieTrack.addEventListener("scroll", updateArrowState, { passive: true });
    window.addEventListener("resize", updateArrowState);
    updateArrowState();
}