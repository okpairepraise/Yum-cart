const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, observerOptions);

document
  .querySelectorAll(".animate-fade-in")
  .forEach((el) => observer.observe(el));

const fileInput = document.getElementById("cvUpload");
const fileNameDisplay = document.getElementById("fileName");

fileInput.addEventListener("change", function (e) {
  const file = e.target.files[0];
  if (file) {
    fileNameDisplay.textContent = `Selected: ${file.name}`;
    fileNameDisplay.classList.add("show");
  }
});

const form = document.getElementById("applicationForm");
const submitBtn = document.getElementById("submitBtn");
const successMessage = document.getElementById("successMessage");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  submitBtn.classList.add("loading");
  submitBtn.textContent = "Submitting";

  setTimeout(() => {
    submitBtn.classList.remove("loading");
    submitBtn.textContent = "Submit";
    successMessage.classList.add("show");
    form.reset();
    fileNameDisplay.classList.remove("show");

    setTimeout(() => {
      successMessage.classList.remove("show");
    }, 5000);
  }, 1500);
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
