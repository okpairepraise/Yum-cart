gsap.registerPlugin(ScrollTrigger);


const menuBtn = document.getElementById("menuBtn");

const reveals = document.querySelectorAll(".reveal");
reveals.forEach((element, index) => {
  gsap.to(element, {
    scrollTrigger: {
      trigger: element,
      start: "top 85%",
      toggleActions: "play none none reverse",
    },
    opacity: 1,
    y: 0,
    duration: 1,
    delay: index * 0.1,
    ease: "power3.out",
  });
});

const statNumbers = document.querySelectorAll(".stat-number");
statNumbers.forEach((stat) => {
  const target = parseInt(stat.getAttribute("data-target"));

  ScrollTrigger.create({
    trigger: stat,
    start: "top 85%",
    onEnter: () => {
      gsap.to(stat, {
        innerHTML: target,
        duration: 2,
        snap: { innerHTML: 1 },
        ease: "power2.out",
        onUpdate: function () {
          stat.innerHTML = Math.ceil(this.targets()[0].innerHTML);
          if (target === 2) stat.innerHTML += "M+";
          else if (target === 500) stat.innerHTML += "+";
          else if (target === 50) stat.innerHTML += "+";
          else stat.innerHTML += "min";
        },
      });
    },
  });
});

gsap.to(".gradient-orb", {
  scrollTrigger: {
    trigger: "body",
    start: "top top",
    end: "bottom top",
    scrub: 1,
  },
  y: 200,
  ease: "none",
});

const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.classList.add("nav-glass");
  } else {
    navbar.classList.remove("nav-glass");
  }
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
      mobileMenu.classList.add("hidden");
      menuBtn.classList.remove("menu-open");
    }
  });
});

gsap.from(".hero-title", {
  y: 100,
  opacity: 0,
  duration: 1.5,
  ease: "power4.out",
  delay: 0.5,
});

const buttons = document.querySelectorAll(".btn-primary");
buttons.forEach((btn) => {
  btn.addEventListener("mouseenter", () => {
    cursorOutline.classList.add("hover");
  });
  btn.addEventListener("mouseleave", () => {
    cursorOutline.classList.remove("hover");
  });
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
