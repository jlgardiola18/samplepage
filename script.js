// FADE IN
window.addEventListener("load", () => {
  document.body.classList.add("loaded");
});

// FADE OUT
document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", function(e) {
    e.preventDefault();
    const href = this.getAttribute("href");
    document.body.classList.remove("loaded");
    setTimeout(() => {
      window.location.href = href;
    }, 400);
  });
});

// DARK MODE
const toggle = document.getElementById("themeToggle");

if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
  toggle.textContent = "☀️";
}

toggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    toggle.textContent = "☀️";
    localStorage.setItem("theme", "dark");
  } else {
    toggle.textContent = "🌙";
    localStorage.setItem("theme", "light");
  }
});