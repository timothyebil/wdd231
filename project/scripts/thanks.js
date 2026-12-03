document.addEventListener("DOMContentLoaded", () => {
    const summaryEl = document.getElementById("confirmationSummary");
    if (!summaryEl) return;

    const params = new URLSearchParams(window.location.search);
    const fullName = params.get("fullName") || "Valued Member";
    const phone = params.get("phone") || "Not provided";
    const subcounty = params.get("subcounty") || "Oyam District";
    const memberRole = params.get("memberRole") || "Smallholder Farmer";
    const primaryCrop = params.get("primaryCrop") || "Regional Crops";
    const notes = params.get("notes") || "None specified";

    summaryEl.innerHTML = `
        <p><strong>Applicant Name:</strong> ${fullName}</p>
        <p><strong>Contact Phone:</strong> ${phone}</p>
        <p><strong>Location:</strong> ${subcounty}</p>
        <p><strong>Membership Type:</strong> ${memberRole}</p>
        <p><strong>Primary Cash Crop:</strong> ${primaryCrop}</p>
        <p><strong>Extension Notes:</strong> ${notes}</p>
    `;
});
