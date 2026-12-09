/* Initialize all page features */

document.addEventListener("DOMContentLoaded", function () {
    initCharCounter();
    initContactForm();
    initFaqAccordion();
    initPaymentMethods();
});

/* Contact form validation */

function initContactForm() {
    const form = document.querySelector(".contact-form form");
    if (!form) return;

    const nameInput = document.getElementById("name");
    const phoneInput = document.getElementById("phone");
    const emailInput = document.getElementById("email");
    const messageInput = document.getElementById("message");

    if (!nameInput || !phoneInput || !emailInput || !messageInput) return;

    // Create an error message element for each input
    function createErrorEl(input) {
        const errorEl = document.createElement("div");
        errorEl.className = "field-error";
        input.insertAdjacentElement("afterend", errorEl);
        return errorEl;
    }

    const nameError = createErrorEl(nameInput);
    const phoneError = createErrorEl(phoneInput);
    const emailError = createErrorEl(emailInput);
    const messageError = createErrorEl(messageInput);

    // Place the message error inside the counter row
    const counterRow = document.querySelector(".counter-row");

    if (counterRow) {
        counterRow.insertBefore(messageError, counterRow.firstChild);
    }

    // Create a message for successful submission
    const statusMessage = document.createElement("p");
    statusMessage.className = "form-status";
    form.appendChild(statusMessage);

    function setError(input, errorEl, text) {
        errorEl.textContent = text;
        errorEl.classList.toggle("visible", Boolean(text));
        input.classList.toggle("input-error", Boolean(text));
    }

    // Check the form when the user submits it
    form.addEventListener("submit", function (event) {
        event.preventDefault();

        statusMessage.textContent = "";
        statusMessage.classList.remove("success");

        const nameValue = nameInput.value.trim();
        const phoneValue = phoneInput.value.trim();
        const digitsOnly = phoneValue.replace(/\D/g, "");
        const emailValue = emailInput.value.trim();
        const messageValue = messageInput.value.trim();

        let isValid = true;

        // Validate name
        if (nameValue === "") {
            setError(nameInput, nameError, "Please enter your name.");
            isValid = false;
        } else {
            setError(nameInput, nameError, "");
        }

        // Validate phone
        if (phoneValue === "") {
            setError(phoneInput, phoneError, "Please enter your phone number.");
            isValid = false;
        } else if (digitsOnly.length !== 11) {
            setError(phoneInput, phoneError, "Please enter a valid phone number.");
            isValid = false;
        } else {
            setError(phoneInput, phoneError, "");
        }

        // Validate email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

        if (emailValue === "") {
            setError(emailInput, emailError, "Please enter your email.");
            isValid = false;
        } else if (!emailRegex.test(emailValue) || emailValue.includes("..")) {
            setError(emailInput, emailError, "Please enter a valid email address.");
            isValid = false;
        } else {
            setError(emailInput, emailError, "");
        }

        // Validate message
        if (messageValue === "") {
            setError(messageInput, messageError, "Please enter your message.");
            isValid = false;
        } else if (messageValue.length < 10) {
            setError(messageInput, messageError, "Message must be at least 10 characters long.");
            isValid = false;
        } else {
            setError(messageInput, messageError, "");
        }

        // Show success message
        if (isValid) {
            statusMessage.textContent =
                "Thank you, " + nameValue + "! Your delivery question has been sent.";

            statusMessage.classList.add("success");

            form.reset();

            messageInput.dispatchEvent(new Event("input"));
        }
    });
}



/* Message character counter */

function initCharCounter() {
    const messageInput = document.getElementById("message");

    if (!messageInput) return;

    const maxChars = 300;
    messageInput.maxLength = maxChars;

    const counter = document.createElement("div");
    counter.className = "char-counter";

    // Create a row below the message field
    const counterRow = document.createElement("div");
    counterRow.className = "counter-row";

    counterRow.appendChild(counter);
    messageInput.insertAdjacentElement("afterend", counterRow);

    // Update the counter when the user types
    function updateCounter() {
        const currentLength = messageInput.value.length;

        counter.textContent = currentLength + "/" + maxChars;

        // Highlight the counter when 250 characters are reached
        counter.classList.toggle("near-limit", currentLength >= 250);
    }

    updateCounter();

    messageInput.addEventListener("input", updateCounter);
}

/* FAQ accordion */

function initFaqAccordion() {
    const faqItems = document.querySelectorAll(".faq-content details");

    if (faqItems.length === 0) return;

    // Add a click event to each FAQ question
    for (let i = 0; i < faqItems.length; i++) {
        const item = faqItems[i];
        const summary = item.querySelector("summary");

        if (!summary) continue;

        summary.addEventListener("click", function (event) {
            event.preventDefault();

            const isOpen = item.hasAttribute("open");

            // Close all FAQ items
            for (let j = 0; j < faqItems.length; j++) {
                faqItems[j].removeAttribute("open");
            }

            // Open the clicked item if it was previously closed
            if (!isOpen) {
                item.setAttribute("open", "");
            }
        });
    }
}

/* Load payment methods from JSON */

function initPaymentMethods() {
    const items = document.querySelectorAll("#payment-methods .payment-item");

    if (items.length === 0) return;

    fetch("data/payment-methods.json")
        .then(function (response) {
            if (!response.ok) {
                throw new Error("Failed to load payment methods.");
            }

            return response.json();
        })

        // Display the payment method information
        .then(function (data) {
            if (!data || !Array.isArray(data.paymentMethods)) return;

            const methods = data.paymentMethods;

            for (let i = 0; i < items.length; i++) {
                if (!methods[i]) break;

                items[i].querySelector(".payment-number").textContent = methods[i].number;
                items[i].querySelector(".payment-info h3").textContent = methods[i].title;
                items[i].querySelector(".payment-info p").textContent = methods[i].description;
            }
        })

        // Handle loading errors
        .catch(function (error) {
            console.log(error);
        });
}
