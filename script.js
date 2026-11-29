const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuButton.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

// Activate the CV button automatically when the PDF is added to /assets.
fetch("assets/Khushhal-Dass-CV.pdf", { method: "HEAD" })
  .then((response) => {
    if (response.ok) {
      const cvLink = document.getElementById("cv-link");
      cvLink.href = "assets/Khushhal-Dass-CV.pdf";
      cvLink.download = "Khushhal-Dass-CV.pdf";
      cvLink.textContent = "Download my CV ↗";
      cvLink.setAttribute("aria-label", "Download Khushhal Dass CV");
    }
  })
  .catch(() => {});
