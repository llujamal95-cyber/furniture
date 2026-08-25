const revealElements = document.querySelectorAll(".reveal");
const quickAddButtons = document.querySelectorAll(".quick-add");
const toast = document.getElementById("toast");
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
const newsletterForm = document.getElementById("newsletterForm");
const emailInput = document.getElementById("email");
const message = document.getElementById("message");
const filterButton = document.getElementById("filterButton");

let toastTimer;

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

revealElements.forEach((element) => observer.observe(element));

function showToast(text) {
  toast.textContent = text;
  toast.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}

quickAddButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const productName = button.dataset.name;
    showToast(`${productName} added to your cart.`);
  });
});

menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("active");
});

document.querySelectorAll("#navMenu a").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active");
  });
});

newsletterForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const email = emailInput.value.trim();

  if (email) {
    message.textContent = `Thank you. ${email} is now part of the NORD community.`;
    emailInput.value = "";
  }
});

filterButton.addEventListener("click", () => {
  showToast("Showing all furniture pieces.");
});