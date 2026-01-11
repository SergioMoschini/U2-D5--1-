const nav = document.querySelector("nav");
const getStarted = document.querySelector(".started");
const height = document.querySelector(".hero");

const scroll = () => {
  let viewPortHeight = height.offsetHeight;

  if (window.scrollY >= viewPortHeight - 50) {
    nav.style.animation = "none";
    nav.style.animation = "fadeIn 1s forwards";
    getStarted.style.animation = "none";
    getStarted.style.animation = "ChangeGreen 1s forwards";
  } else if (window.scrollY < viewPortHeight - 50) {
    nav.style.animation = "none";
    nav.style.animation = "fadeOut 1s forwards";
    getStarted.style.animation = "none";
    getStarted.style.animation = "ChangeBlack 1s forwards";
  }
};

window.onscroll = scroll;

const svg = document.querySelector("MMM")
const disappear = () => {
svg.style.animation

