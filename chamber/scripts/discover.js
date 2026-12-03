import { places } from "../data/discover.mjs";

const navToggle = document.querySelector("#navToggle");
const primaryNav = document.querySelector("#primaryNav");

if (navToggle && primaryNav) {
    navToggle.addEventListener("click", () => {
        const isOpen = primaryNav.classList.toggle("open");
        navToggle.setAttribute("aria-expanded", isOpen);
    });
}

document.querySelector("#yearNode").textContent = new Date().getFullYear();
document.querySelector("#modNode").textContent = `Last Modified: ${document.lastModified}`;

const visitMessage = document.querySelector("#visitMessage");
const visitorBanner = document.querySelector("#visitorBanner");
const closeBanner = document.querySelector("#closeBanner");

const lastVisit = Number(localStorage.getItem("liraDiscoverLastVisit"));
const now = Date.now();
const dayInMs = 86400000;

if (!lastVisit) {
    visitMessage.textContent = "Welcome! Let us know if you have any questions.";
} else if (now - lastVisit < dayInMs) {
    visitMessage.textContent = "Back so soon! Awesome!";
} else {
    const days = Math.floor((now - lastVisit) / dayInMs);
    visitMessage.textContent = `You last visited ${days} ${days === 1 ? "day" : "days"} ago.`;
}

localStorage.setItem("liraDiscoverLastVisit", now);

closeBanner.addEventListener("click", () => {
    visitorBanner.style.display = "none";
});

const placeModal = document.querySelector("#placeModal");
const modalTitle = document.querySelector("#modalTitle");
const modalAddress = document.querySelector("#modalAddress");
const modalDesc = document.querySelector("#modalDesc");
const closeModal = document.querySelector("#closeModal");

closeModal.addEventListener("click", () => placeModal.close());
placeModal.addEventListener("click", (e) => {
    if (e.target === placeModal) placeModal.close();
});

const discoverGrid = document.querySelector("#discoverGrid");

places.forEach((place, index) => {
    const card = document.createElement("section");
    card.className = `chamber-card place-card area-${index + 1}`;

    const title = document.createElement("h2");
    title.textContent = place.name;

    const figure = document.createElement("figure");
    const img = document.createElement("img");
    img.src = place.image;
    img.alt = place.name;
    img.width = 300;
    img.height = 200;
    if (index >= 2) {
        img.loading = "lazy";
    }
    figure.appendChild(img);

    const address = document.createElement("address");
    address.textContent = place.address;

    const desc = document.createElement("p");
    desc.textContent = place.description;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = "Learn More";
    btn.addEventListener("click", () => {
        modalTitle.textContent = place.name;
        modalAddress.textContent = place.address;
        modalDesc.textContent = place.description;
        placeModal.showModal();
    });

    card.append(title, figure, address, desc, btn);
    discoverGrid.appendChild(card);
});
