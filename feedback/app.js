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
