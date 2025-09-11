// Nav links
const navLinks = document.querySelectorAll("header nav a");
const logoLink = document.querySelector(".logo");
const sections = document.querySelectorAll("section");

 

// Mobile menu toggle
const menuIcon = document.querySelector("#menu-icon"); // hamburger icon
const navbar = document.querySelector("nav"); // nav links ka container

menuIcon.addEventListener("click", () => {
  navbar.classList.toggle("active");
  menuIcon.classList.toggle("bx-x"); // icon change hoga (bx-x for close)
});

// Scroll into section on nav click
navLinks.forEach((link, idx) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    sections[idx].scrollIntoView({ behavior: "smooth" });

    navLinks.forEach((lnk) => lnk.classList.remove("active"));
    link.classList.add("active");
  });
});

// Logo click → scroll to first section
logoLink.addEventListener("click", (e) => {
  e.preventDefault();
  sections[0].scrollIntoView({ behavior: "smooth" });

  navLinks.forEach((lnk) => lnk.classList.remove("active"));
  navLinks[0].classList.add("active");
});

// Resume buttons toggle
const resumeBtns = document.querySelectorAll(".resume-btn");
const resumeDetails = document.querySelectorAll(".resume-detail");

resumeBtns.forEach((btn, idx) => {
  btn.addEventListener("click", () => {
    resumeBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    resumeDetails.forEach((detail) => detail.classList.remove("active"));
    resumeDetails[idx].classList.add("active");
  });
});



// Portfolio carousel navigation
const arrowRight = document.querySelector(".portfolio-box .navigation .arrow-right");
const arrowLeft = document.querySelector(".portfolio-box .navigation .arrow-left");

let index = 0;

const activePortfolio = () => {
  const slides = document.querySelectorAll(".portfolio-carousel .img-slide");
  const imgSlide = document.querySelector(".portfolio-carousel");
  const portfolioDetail = document.querySelectorAll(".portfolio-detail");

  imgSlide.style.transform = `translateX(calc(${index * -100}% - ${index * 2}rem))`;

  portfolioDetail.forEach((detail) => detail.classList.remove("active"));
  portfolioDetail[index].classList.add("active");
};

arrowRight.addEventListener("click", () => {
  const slides = document.querySelectorAll(".portfolio-carousel .img-slide");
  if (index < slides.length - 1) {
    index++;
    arrowLeft.classList.remove("disabled");
  }
  if (index === slides.length - 1) {
    arrowRight.classList.add("disabled");
  } else {
    arrowRight.classList.remove("disabled");
  }
  activePortfolio();
});

arrowLeft.addEventListener("click", () => {
  if (index > 0) {
    index--;
    arrowRight.classList.remove("disabled");
  }
  if (index === 0) {
    arrowLeft.classList.add("disabled");
  } else {
    arrowLeft.classList.remove("disabled");
  }
  activePortfolio();
});
