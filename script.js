function toggleMenu() {
    const dropdown = document.getElementById("dropdown-menu");
    dropdown.classList.toggle("show");
}

// Expand / Reduce service card
function expandCard(btn) {
    const card = btn.parentElement;
    const extra = card.querySelector(".extra-text");

    card.classList.toggle("expanded");

    if (card.classList.contains("expanded")) {
        extra.style.display = "block";
        btn.textContent = "Reduce";
    } else {
        extra.style.display = "none";
        btn.textContent = "Read more";
    }
}
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}
