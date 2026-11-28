
// =====================================
// 1. SELECT HTML ELEMENTS
// =====================================

const complaintForm = document.getElementById("complaintForm");

const formMessage = document.getElementById("formMessage");

const trackForm = document.getElementById("trackForm");

const trackResult = document.getElementById("trackResult");

const STORAGE_KEY = "jansetuComplaints";


// =====================================
// 2. BROWSER STORAGE FUNCTIONS
// =====================================

function getComplaints() {

    return JSON.parse(
        localStorage.getItem(STORAGE_KEY) || "[]"
    );

}

function saveComplaints(complaints) {

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(complaints)
    );

}


// =====================================
// 3. SAMPLE COMPLAINT FOR DEMO
// =====================================

if (!localStorage.getItem(STORAGE_KEY)) {

    const sampleComplaint = {

        id: "JS-2026-1042",

        name: "Demo Citizen",

        ward: "Ward 04",

        category: "Sanitation",

        location: "Near City Park",

        description: "Garbage collection problem",

        officer: "Sanitation Officer",

        createdAt: Date.now() - (73 * 60 * 60 * 1000),

        escalated: false

    };

    saveComplaints([sampleComplaint]);

}


// =====================================
// 4. ASSIGN WARD OFFICER
// =====================================

function assignOfficer(category) {

    const officers = {

        "Sanitation": "Sanitation Officer",

        "Roads": "Roads Department Officer",

        "Drainage": "Drainage Officer",

        "Encroachment": "Enforcement Officer",

        "Stray Animals": "Animal Welfare Officer",

        "Noise": "Ward Officer"

    };

    return officers[category] || "Ward Officer";

}


// =====================================
// 5. GENERATE UNIQUE TRACKING ID
// =====================================

function generateID() {

    let complaints = getComplaints();

    let id;

    do {

        let number = Math.floor(
            1000 + Math.random() * 9000
        );

        id = "JS-2026-" + number;

    } while (complaints.some(item => item.id === id));

    return id;

}


// =====================================
// 6. SUBMIT COMPLAINT
// =====================================

complaintForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const category = document.getElementById("category").value;

    const complaint = {

        id: generateID(),

        name: document.getElementById("citizenName").value.trim(),

        ward: document.getElementById("ward").value,

        category: category,

        location: document.getElementById("location").value.trim(),

        description: document.getElementById("description").value.trim(),

        officer: assignOfficer(category),

        createdAt: Date.now(),

        escalated: false

    };

    let complaints = getComplaints();

    complaints.push(complaint);

    saveComplaints(complaints);

    formMessage.textContent =
        "Complaint submitted successfully! Your Tracking ID is: " +
        complaint.id;

    document.getElementById("trackingId").value = complaint.id;

    complaintForm.reset();

});


// =====================================
// 7. DISPLAY TRACKING INFORMATION
// =====================================

function showComplaint(id) {

    const complaints = getComplaints();

    const complaint = complaints.find(
        item => item.id.toUpperCase() === id.trim().toUpperCase()
    );

    trackResult.replaceChildren();

    if (!complaint) {

        const error = document.createElement("div");

        error.className = "result-card";

        error.textContent =
            "Tracking ID not found. Please check your ID.";

        trackResult.appendChild(error);

        return;

    }

    const hours = Math.floor(
        (Date.now() - complaint.createdAt) / (1000 * 60 * 60)
    );

    const card = document.createElement("div");

    card.className = "result-card";

    const status = document.createElement("span");

    status.className = "status-label";

    status.textContent = complaint.escalated
        ? "Escalated to Zonal Commissioner"
        : "Assigned to Ward Officer";

    const heading = document.createElement("h3");

    heading.textContent = complaint.id;

    const details = document.createElement("p");

    details.textContent =
        "Category: " + complaint.category +
        " | Ward: " + complaint.ward +
        " | Officer: " + complaint.officer +
        " | Location: " + complaint.location +
        " | Time elapsed: " + hours + " hours" +
        (complaint.id === "JS-2026-1042"
            ? " | Sample classroom record"
            : "");

    card.appendChild(status);

    card.appendChild(heading);

    card.appendChild(details);


    // ESCALATION BUTTON AFTER 72 HOURS

    if (hours >= 72 && !complaint.escalated) {

        const button = document.createElement("button");

        button.className = "escalate-btn";

        button.textContent =
            "Escalate to Zonal Commissioner →";

        button.addEventListener("click", function() {

            let allComplaints = getComplaints();

            let selected = allComplaints.find(
                item => item.id === complaint.id
            );

            selected.escalated = true;

            saveComplaints(allComplaints);

            showComplaint(complaint.id);

        });

        card.appendChild(button);

    }

    if (complaint.escalated) {

        const message = document.createElement("p");

        message.textContent =
            "Your complaint has been escalated in this demo.";

        card.appendChild(message);

    }

    if (hours < 72) {

        const remaining = document.createElement("p");

        remaining.textContent =
            "Escalation available after " +
            (72 - hours) + " more hours.";

        card.appendChild(remaining);

    }

    trackResult.appendChild(card);

}


// =====================================
// 8. TRACK COMPLAINT FORM
// =====================================

trackForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const id = document.getElementById("trackingId").value;

    showComplaint(id);

});


// =====================================
// 9. SAMPLE TRACKING BUTTON
// =====================================

document.getElementById("sampleId").addEventListener(
    "click",
    function() {

        document.getElementById("trackingId").value =
            "JS-2026-1042";

        showComplaint("JS-2026-1042");

    }
);


// =====================================
// 10. SERVICE CARD CATEGORY SELECTION
// =====================================

document.querySelectorAll("[data-category]").forEach(
    function(button) {

        button.addEventListener("click", function() {

            document.getElementById("category").value =
                button.dataset.category;

            document.getElementById("submit").scrollIntoView({
                behavior: "smooth"
            });

        });

    }
);


// =====================================
// 11. MOBILE NAVIGATION
// =====================================

const menuBtn = document.getElementById("menuBtn");

const navbar = document.getElementById("navbar");

menuBtn.addEventListener("click", function() {

    navbar.classList.toggle("show");

});

document.querySelectorAll("#navbar a").forEach(function(link) {

    link.addEventListener("click", function() {

        navbar.classList.remove("show");

    });

});
