const searchInput = document.getElementById("skillSearch");
const filterButtons = [...document.querySelectorAll(".filter-chip")];
const skillCards = [...document.querySelectorAll(".skill-card")];
const emptyState = document.getElementById("emptyState");
let activeFilter = "All";

function filterSkills() {
  const query = searchInput.value.trim().toLowerCase();
  let visible = 0;
  skillCards.forEach(card => {
    const categoryMatch = activeFilter === "All" || card.dataset.category === activeFilter;
    const textMatch = (card.dataset.search + " " + card.textContent).toLowerCase().includes(query);
    const show = categoryMatch && textMatch;
    card.hidden = !show;
    if (show) visible++;
  });
  emptyState.hidden = visible !== 0;
}

searchInput.addEventListener("input", filterSkills);
filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    filterButtons.forEach(item => item.classList.toggle("active", item === button));
    filterSkills();
  });
});

const form = document.getElementById("swapForm");
const successMessage = document.getElementById("successMessage");
form.addEventListener("submit", event => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const formData = new FormData(form);
  const submission = {
    name: formData.get("name").trim(),
    teach: formData.get("teach").trim(),
    learn: formData.get("learn").trim(),
    email: formData.get("email").trim(),
    submittedAt: new Date().toISOString()
  };
  const saved = JSON.parse(localStorage.getItem("skillswap-submissions") || "[]");
  saved.push(submission);
  localStorage.setItem("skillswap-submissions", JSON.stringify(saved));
  successMessage.hidden = false;
  form.reset();
});

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));
document.getElementById("year").textContent = new Date().getFullYear();
