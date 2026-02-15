let heroSec = document.querySelector(".hero-image");
let h1El = document.querySelector(".h1");
let pEl = document.querySelector(".p");
let previous = document.querySelector(".previous");
let next = document.querySelector(".next");
let bars = document.querySelector(".fa-bars");
let mobileEl = document.querySelector(".mobile");
let closeEl = document.querySelector(".fa-x");
let overlay = document.querySelector(".overlay");
let slideNumber = 0;
let slides = [
  {
    image: "images/desktop-image-hero-1.jpg",
    h1: "Discover innovative ways to decorate",
    p: " We provide unmatched quality, comfort, and style for property owners across the country. Our experts combine form and function in bringing your vision to life. Create a room in your own style with our collection and make your property a reflection of you and what you love.",
  },
  {
    image: "images/desktop-image-hero-2.jpg",
    h1: "We are available all across the globe ",
    p: `With stores all over the world, it's easy for you to
    find furniture for your home or place of business. Locally, we’re in most
    major cities throughout the country. Find the branch nearest you using our
    store locator. Any questions? Don't hesitate to contact us today.`,
  },
  {
    image: "images/desktop-image-hero-3.jpg",
    h1: "Manufactured with the best materials",
    p: `Our modern furniture store provide a
    high level of quality. Our company has invested in advanced technology to
    ensure that every product is made as perfect and as consistent as possible.
    With three decades of experience in this industry, we understand what
    customers want for their home and office. Shop now About our furniture`,
  },
];
const showSlide = (slide) => {
  if (window.innerWidth < 768) {
    const mob = slide.image.replace("desktop", "mobile");
    heroSec.style.background = `url(${mob}) center/cover no-repeat`;
  } else {
    heroSec.style.background = `url(${slide.image}) center/cover no-repeat`;
  }
  h1El.textContent = slide.h1;
  pEl.textContent = slide.p;
};
showSlide(slides[0]);

next.addEventListener("click", () => {
  slideNumber++;
  if (slideNumber > slides.length - 1) {
    slideNumber = 0;
  }

  showSlide(slides[slideNumber]);
});
previous.addEventListener("click", () => {
  slideNumber--;
  if (slideNumber < 0) {
    slideNumber = slides.length - 1;
  }

  showSlide(slides[slideNumber]);
});

document.addEventListener("keyup", (e) => {
  if (e.key == "ArrowRight") {
    slideNumber++;
    if (slideNumber > slides.length - 1) {
      slideNumber = 0;
    }
  }
  if (e.key == "ArrowLeft") {
    slideNumber--;
    if (slideNumber < 0) {
      slideNumber = slides.length - 1;
    }
  }
  showSlide(slides[slideNumber]);
});
bars.addEventListener("click", () => {
  mobileEl.style.display = "flex";
  overlay.classList.add("active");
});

closeEl.addEventListener("click", () => {
  mobileEl.style.display = "none";
  overlay.classList.remove("active");
});
window.addEventListener("resize", () => {
  if (window.innerWidth >= 864) {
    mobileEl.style.display = "none";
    overlay.classList.remove("active");
  }
});
overlay.addEventListener("click", () => {
  mobileEl.style.display = "none";
  overlay.classList.remove("active");
});
