const contactForm = document.querySelector(".contact-form");
const formFields = contactForm.querySelectorAll("input, textarea");
const formConfirmation = document.querySelector(".form-confirmation");
const contactEmailLink = document.querySelector(".contact-email");

function validateField(field) {
    // Reset first, otherwise the field stays invalid even after it is fixed
    field.setCustomValidity("");

    if (field.validity.valueMissing) {
        field.setCustomValidity("Bitte fülle dieses Feld aus.");
    } else if (field.validity.typeMismatch) {
        field.setCustomValidity("Bitte gib eine gültige E-Mail-Adresse ein.");
    } else if (field.validity.tooShort) {
        field.setCustomValidity("Bitte schreib mindestens " + field.minLength + " Zeichen (aktuell " + field.value.length + ").");
    }
}

function handleFieldInput(event) {
    validateField(event.target);
}

function handleFormSubmit(event) {
    event.preventDefault();

    const name = contactForm.elements.name.value;
    const email = contactForm.elements.email.value;
    const message = contactForm.elements.message.value;

    const subject = "Kontaktanfrage von " + name;
    const body = message + "\n\n" + name + "\n" + email;

    // Reuses the mailto link from the HTML so the address only lives there
    window.location.href = contactEmailLink.href
        + "?subject=" + encodeURIComponent(subject)
        + "&body=" + encodeURIComponent(body);

    formConfirmation.textContent = "Danke! Dein E-Mail-Programm wurde geöffnet. Schick die Nachricht dort ab.";
}

export function initContactForm() {
    for (const field of formFields) {
        validateField(field);
        field.addEventListener("input", handleFieldInput);
    }

    contactForm.addEventListener("submit", handleFormSubmit);
}
