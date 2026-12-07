export function initCommonUI() {
    const menuBtn = document.getElementById("menuBtn");
    const primaryNav = document.getElementById("primaryNav");

    if (menuBtn && primaryNav && !menuBtn.dataset.bound) {
        menuBtn.dataset.bound = "true";
        menuBtn.addEventListener("click", () => {
            const isOpen = primaryNav.classList.toggle("open");
            menuBtn.textContent = isOpen ? "✖" : "☰";
            menuBtn.setAttribute("aria-expanded", String(isOpen));
        });
    }

    const yearEl = document.getElementById("currentYear");
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }

    const modEl = document.getElementById("lastModified");
    if (modEl) {
        modEl.textContent = `Last Modified: ${document.lastModified}`;
    }

    const visitEl = document.getElementById("visitMessage");
    if (visitEl && !visitEl.dataset.counted) {
        visitEl.dataset.counted = "true";
        const visits = Number(localStorage.getItem("lcwc_visits") || 0) + 1;
        localStorage.setItem("lcwc_visits", String(visits));
        visitEl.textContent = visits === 1
            ? "Welcome to Lango Crop & Weather Connect! Bookmark this hub for weekly Oyam market updates."
            : `Welcome back! You have checked Oyam market & climate updates ${visits} times.`;
    }
}

initCommonUI();
