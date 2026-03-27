// Modal Logic
const modal = document.getElementById("projectModal");
const closeBtn = document.querySelector(".close-btn");
const projectCards = document.querySelectorAll(".project-clickable");

const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const modalLink = document.getElementById("modalLink");

// Add click listener to each project card
projectCards.forEach(card => {
    card.addEventListener("click", () => {
        const title = card.getAttribute("data-title");
        const desc = card.getAttribute("data-desc");
        const link = card.getAttribute("data-link");

        modalTitle.textContent = title;
        modalDesc.textContent = desc;
        modalLink.href = link;

        modal.style.display = "block";
    });
});

// Close modal when X is clicked
closeBtn.onclick = function() {
    modal.style.display = "none";
}

// Close modal when clicking outside of it
window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
}
