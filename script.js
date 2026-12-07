// Filter project cards by category
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedCategory = button.dataset.filter;

    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    projectCards.forEach((card) => {
      const cardCategory = card.dataset.category;
      const shouldShow = selectedCategory === "all" || cardCategory === selectedCategory;
      card.hidden = !shouldShow;
    });
  });
});

// Handle contact form submission and feedback
const contactForm = document.getElementById("contact-form");
const statusText = document.getElementById("status");

if (contactForm && statusText) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");

    const name = nameInput ? nameInput.value.trim() : "";
    const email = emailInput ? emailInput.value.trim() : "";

    if (!name || !email) {
      statusText.style.color = "#b91c1c";
      statusText.textContent = "Please fill in both your name and email.";
      return;
    }

    statusText.style.color = "#15803d";
    statusText.textContent = `Thanks, ${name}! Your message has been noted.`;
    contactForm.reset();
  });
}

// Update current year in footer
const yearElement = document.getElementById("year");
if (yearElement) {
  yearElement.textContent = String(new Date().getFullYear());
}
