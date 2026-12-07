import { initCommonUI } from "./main.js";

let allCrops = [];
let savedIds = JSON.parse(localStorage.getItem("lcwc_saved_crops") || "[]");

function updateSavedCounter() {
    const countEl = document.getElementById("savedCount");
    if (countEl) countEl.textContent = savedIds.length;
}

function toggleSaveCrop(cropId, activeCategory) {
    if (savedIds.includes(cropId)) {
        savedIds = savedIds.filter(id => id !== cropId);
    } else {
        savedIds.push(cropId);
    }
    localStorage.setItem("lcwc_saved_crops", JSON.stringify(savedIds));
    updateSavedCounter();
    renderCrops(activeCategory);
}

function openCropModal(crop) {
    const modal = document.getElementById("cropModal");
    const titleEl = document.getElementById("modalTitle");
    const bodyEl = document.getElementById("modalBody");
    if (!modal || !titleEl || !bodyEl) return;

    titleEl.textContent = `${crop.name} (${crop.localName})`;
    bodyEl.innerHTML = `
        <p><strong>Category:</strong> ${crop.category} | <strong>Season:</strong> ${crop.season}</p>
        <p><strong>Benchmark Farm-Gate Price:</strong> UGX ${crop.priceUgx.toLocaleString()} / kg</p>
        <p><strong>Days to Maturity:</strong> ~${crop.daysToMaturity} days | <strong>Safe Storage Moisture:</strong> ${crop.moistureMax}</p>
        <h3>Agronomy &amp; Planting Guide</h3>
        <p>${crop.plantingGuide}</p>
        <h3>Post-Harvest Handling &amp; Storage</h3>
        <p>${crop.storageTip}</p>
    `;
    modal.showModal();
}

function renderCrops(category = "All") {
    const container = document.getElementById("cropContainer");
    if (!container) return;

    let filtered = allCrops;
    if (category === "Saved") {
        filtered = allCrops.filter(crop => savedIds.includes(crop.id));
    } else if (category !== "All") {
        filtered = allCrops.filter(crop => crop.category === category);
    }

    if (filtered.length === 0) {
        container.innerHTML = `<p>No crops found in this filter. Click "☆ Watch" on any crop card to save it to your Watchlist.</p>`;
        return;
    }

    container.innerHTML = "";
    filtered.forEach(crop => {
        const isSaved = savedIds.includes(crop.id);
        const card = document.createElement("article");
        card.className = "card";
        card.innerHTML = `
            <div class="crop-card-header">
                <h3>${crop.name}</h3>
                <button class="save-btn ${isSaved ? "saved" : ""}" type="button">
                    ${isSaved ? "★ Saved" : "☆ Watch"}
                </button>
            </div>
            <p><em>Lango Name: ${crop.localName}</em></p>
            <p class="price-tag">UGX ${crop.priceUgx.toLocaleString()} / kg</p>
            <p><strong>Category:</strong> ${crop.category}</p>
            <p><strong>Planting Window:</strong> ${crop.season}</p>
            <p><strong>Maturity:</strong> ${crop.daysToMaturity} days</p>
            <div class="crop-actions">
                <button class="cta-btn cta-primary details-btn" type="button">Planting &amp; Storage Guide</button>
            </div>
        `;

        card.querySelector(".save-btn").addEventListener("click", () => toggleSaveCrop(crop.id, category));
        card.querySelector(".details-btn").addEventListener("click", () => openCropModal(crop));
        container.appendChild(card);
    });
}

async function initDirectory() {
    initCommonUI();
    updateSavedCounter();
    const container = document.getElementById("cropContainer");

    try {
        const response = await fetch("data/crops.json");
        if (!response.ok) throw new Error("Failed to load crop JSON dataset");
        allCrops = await response.json();
        renderCrops("All");
    } catch (error) {
        if (container) container.innerHTML = `<p>Unable to load crop directory data. Please refresh the page.</p>`;
    }

    const filterBtns = document.querySelectorAll(".filter-btn");
    filterBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            filterBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            renderCrops(btn.dataset.category);
        });
    });

    const closeBtn = document.getElementById("closeModal");
    const modal = document.getElementById("cropModal");
    closeBtn?.addEventListener("click", () => modal?.close());
    modal?.addEventListener("click", (e) => {
        if (e.target === modal) modal.close();
    });
}

initDirectory();
