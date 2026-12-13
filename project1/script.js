const exploreEventsBtn = document.getElementById("explore-events-btn");
const navRegisterBtn = document.getElementById("nav-register-btn");
const eventRegisterButtons = document.querySelectorAll(".register-event-btn");

const modalOverlay = document.getElementById("registration-modal");
const closeModalBtn = document.getElementById("close-modal-btn");
const cancelRegisterBtn = document.getElementById("cancel-register-btn");
const backHomeBtn = document.getElementById("back-home-btn");
const registerAnotherBtn = document.getElementById("register-another-btn");

const formContainer = document.getElementById("form-container");
const registrationSuccess = document.getElementById("registration-success");
const registrationForm = document.getElementById("registration-form");
const eventSelect = document.getElementById("eventSelect");
const formError = document.getElementById("form-error");
const successMessage = document.getElementById("success-message");

let lastTriggerButton = null;

function openRegistrationModal(selectedEvent, triggerButton) {
    lastTriggerButton = triggerButton || null;

    formContainer.classList.remove("hidden");
    registrationSuccess.classList.add("hidden");
    formError.textContent = "";

    if (selectedEvent) {
        eventSelect.value = selectedEvent;
    } else {
        eventSelect.value = "";
    }

    modalOverlay.classList.add("open");
    modalOverlay.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    document.getElementById("fullName").focus();
}

function closeRegistrationModal() {
    modalOverlay.classList.remove("open");
    modalOverlay.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";

    if (lastTriggerButton) {
        lastTriggerButton.focus();
        lastTriggerButton = null;
    }
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function handleRegistrationSubmit(event) {
    event.preventDefault();

    const fullName = document.getElementById("fullName").value.trim();
    const rollNumber = document.getElementById("rollNumber").value.trim();
    const contactNumber = document.getElementById("contactNumber").value.trim();
    const email = document.getElementById("email").value.trim();
    const department = document.getElementById("department").value.trim();
    const yearOfStudy = document.getElementById("yearOfStudy").value;
    const chosenEvent = eventSelect.value;

    if (!fullName || !rollNumber || !contactNumber || !email || !department || !yearOfStudy || !chosenEvent) {
        formError.textContent = "Please fill in all fields and select an event.";
        return;
    }

    const digitsOnly = contactNumber.replace(/\D/g, "");
    if (digitsOnly.length !== 10) {
        formError.textContent = "Please enter a valid 10-digit phone number.";
        document.getElementById("contactNumber").focus();
        return;
    }

    if (!isValidEmail(email)) {
        formError.textContent = "Please enter a valid email address.";
        document.getElementById("email").focus();
        return;
    }

    formError.textContent = "";
    successMessage.textContent =
        `Thank you, ${fullName} (${rollNumber}, ${department} - ${yearOfStudy}). ` +
        `You are registered for ${chosenEvent}. Updates will be sent to ${email}.`;

    formContainer.classList.add("hidden");
    registrationSuccess.classList.remove("hidden");
}

exploreEventsBtn.addEventListener("click", function () {
    document.getElementById("events").scrollIntoView({ behavior: "smooth" });
});

navRegisterBtn.addEventListener("click", function () {
    openRegistrationModal("", this);
});

eventRegisterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        openRegistrationModal(this.dataset.event, this);
    });
});

registrationForm.addEventListener("submit", handleRegistrationSubmit);

closeModalBtn.addEventListener("click", closeRegistrationModal);
cancelRegisterBtn.addEventListener("click", closeRegistrationModal);

backHomeBtn.addEventListener("click", function () {
    registrationForm.reset();
    closeRegistrationModal();
});

registerAnotherBtn.addEventListener("click", function () {
    openRegistrationModal("", lastTriggerButton);
});

modalOverlay.addEventListener("click", function (event) {
    if (event.target === modalOverlay) {
        closeRegistrationModal();
    }
});

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && modalOverlay.classList.contains("open")) {
        closeRegistrationModal();
    }
});
