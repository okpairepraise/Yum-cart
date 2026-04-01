const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");

menuBtn.addEventListener("click", () => {
  menuBtn.classList.toggle("active");
  mobileMenu.classList.toggle("active");
});

const revealElements = document.querySelectorAll(".reveal");

const revealOnScroll = () => {
  revealElements.forEach((element) => {
    const elementTop = element.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;

    if (elementTop < windowHeight - 100) {
      element.classList.add("active");
    }
  });
};

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

const categoryButtons = document.querySelectorAll(".category-pills .btn");

categoryButtons.forEach((btn) => {
  btn.addEventListener("click", function () {
    categoryButtons.forEach((b) => {
      b.classList.remove("btn-primary");
      b.classList.add("btn-outline");
    });
    this.classList.remove("btn-outline");
    this.classList.add("btn-primary");
  });
});

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
      mobileMenu.classList.remove("active");
      menuBtn.classList.remove("active");
    }
  });
});

const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.style.background = "rgba(10, 10, 10, 0.95)";
  } else {
    navbar.style.background = "rgba(10, 10, 10, 0.8)";
  }
});

const navLinks = document.querySelector(".nav-menu");
const body = document.querySelector("body");
const navBackground2 = document.querySelector(".nav-background2");

menuBtn.addEventListener("click", () => {
  menuBtn.classList.toggle("active");
  navLinks.classList.toggle("active");
  body.classList.toggle("active");
  navBackground2.classList.toggle("active");

  console.log(true);
});
