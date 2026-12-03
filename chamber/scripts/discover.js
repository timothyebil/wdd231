import { places } from "../data/discover.mjs";

// 1. Mobile Navigation & Footer Metadata
const navToggle = document.querySelector("#navToggle");
const primaryNav = document.querySelector("#primaryNav");

if (navToggle && primaryNav) {
  navToggle.addEventListener("click", () => {
    const isOpen = primaryNav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

const yearNode = document.querySelector("#yearNode");
const modNode = document.querySelector("#modNode");
if (yearNode) yearNode.textContent = new Date().getFullYear();
if (modNode) modNode.textContent = `Last Modified: ${document.lastModified}`;

// 2. Visitor Tracking with localStorage
const visitMessage = document.querySelector("#visitMessage");
const visitorBanner = document.querySelector("#visitorBanner");
const closeBanner = document.querySelector("#closeBanner");

const STORAGE_KEY = "liraChamberLastVisit";
const MS_PER_DAY = 1000 * 60 * 60 * 24;
const now = Date.now();
const lastVisit = Number(localStorage.getItem(STORAGE_KEY));

if (visitMessage) {
  if (!lastVisit) {
    visitMessage.textContent = "Welcome! Let us know if you have any questions.";
  } else {
    const timeDiff = now - lastVisit;
    if (timeDiff < MS_PER_DAY) {
      visitMessage.textContent = "Back so soon! Awesome!";
    } else {
      const daysBetween = Math.floor(timeDiff / MS_PER_DAY);
      const dayLabel = daysBetween === 1 ? "day" : "days";
      visitMessage.textContent = `You last visited ${daysBetween} ${dayLabel} ago.`;
    }
  }
}

localStorage.setItem(STORAGE_KEY, now.toString());

if (closeBanner && visitorBanner) {
  closeBanner.addEventListener("click", () => {
    visitorBanner.style.display = "none";
  });
}

// 3. Accessible Modal Controls
const placeModal = document.querySelector("#placeModal");
const modalTitle = document.querySelector("#modalTitle");
const modalAddress = document.querySelector("#modalAddress");
const modalDesc = document.querySelector("#modalDesc");
const modalHighlights = document.querySelector("#modalHighlights");
const closeModal = document.querySelector("#closeModal");

if (closeModal && placeModal) {
  closeModal.addEventListener("click", () => placeModal.close());
  placeModal.addEventListener("click", (event) => {
    if (event.target === placeModal) {
      placeModal.close();
    }
  });
}

// 4. Build 8 Interest Cards
const discoverGrid = document.querySelector("#discoverGrid");

if (discoverGrid) {
  places.forEach((place, index) => {
    const card = document.createElement("article");
    card.className = `place-card area-${index + 1}`;

    const title = document.createElement("h2");
    title.textContent = place.name;

    const figure = document.createElement("figure");
    const img = document.createElement("img");
    img.src = place.image;
    img.alt = `${place.name} in Lira City, Uganda`;
    img.width = 300;
    img.height = 200;

    // Eager-load first 2 above-the-fold images; lazy-load the rest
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
    btn.setAttribute("aria-label", `Learn more about ${place.name}`);
    btn.addEventListener("click", () => {
      modalTitle.textContent = place.name;
      modalAddress.textContent = place.address;
      modalDesc.textContent = place.description;
      modalHighlights.textContent = place.highlights;
      placeModal.showModal();
    });

    card.append(title, figure, address, desc, btn);
    discoverGrid.appendChild(card);
  });
}
