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
    const submitButton = form.querySelector('button[type="submit"]');

    if (!nameInput || !phoneInput || !emailInput || !messageInput) return;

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

    // Place message error inside .counter-row when available
    const counterRow = document.querySelector(".counter-row");
    if (counterRow) {
        counterRow.insertBefore(messageError, counterRow.firstChild);
    } else {
        messageInput.insertAdjacentElement("afterend", messageError);
    }

    const statusMessage = document.createElement("p");
    statusMessage.className = "form-status";
    form.appendChild(statusMessage);

    function setError(input, errorEl, text) {
        errorEl.textContent = text;
        errorEl.classList.toggle("visible", Boolean(text));
        input.classList.toggle("input-error", Boolean(text));
    }

    form.addEventListener("submit", async function (event) {
        event.preventDefault();

        statusMessage.textContent = "";
        statusMessage.classList.remove("success", "error");

        const nameValue = nameInput.value.trim();
        const phoneValue = phoneInput.value.trim();
        const digitsOnly = phoneValue.replace(/\D/g, "");
        const emailValue = emailInput.value.trim();
        const messageValue = messageInput.value.trim();

        let isValid = true;

        if (nameValue === "") {
            setError(nameInput, nameError, "Please enter your name.");
            isValid = false;
        } else {
            setError(nameInput, nameError, "");
        }

        if (phoneValue === "") {
            setError(phoneInput, phoneError, "Please enter your phone number.");
            isValid = false;
        } else if (digitsOnly.length !== 11) {
            setError(phoneInput, phoneError, "Please enter a valid phone number.");
            isValid = false;
        } else {
            setError(phoneInput, phoneError, "");
        }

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

        if (messageValue === "") {
            setError(messageInput, messageError, "Please enter your message.");
            isValid = false;
        } else if (messageValue.length < 10) {
            setError(messageInput, messageError, "Message must be at least 10 characters long.");
            isValid = false;
        } else {
            setError(messageInput, messageError, "");
        }

        if (!isValid) return;

        if (submitButton) {
            submitButton.disabled = true; // Prevent duplicate submits while in flight
        }

        try {
            const response = await fetch("/api/delivery-inquiries", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    name: nameValue,
                    phone: phoneValue,
                    email: emailValue,
                    message: messageValue,
                }),
            });

            // Avoid JSON parse error on non-JSON responses
            let data = null;
            const contentType = response.headers.get("content-type") || "";
            if (contentType.includes("application/json")) {
                data = await response.json();
            }

            if (!response.ok || !data || !data.ok) {
                statusMessage.textContent =
                    (data && data.error) || "Could not send your message.";
                statusMessage.classList.add("error");
                return;
            }

            statusMessage.textContent =
                "Thank you, " + nameValue + "! Your delivery question has been sent.";
            statusMessage.classList.add("success");

            form.reset();
            messageInput.dispatchEvent(new Event("input"));
        } catch (error) {
            console.error("Submit error:", error);
            statusMessage.textContent = "Network error. Please try again later.";
            statusMessage.classList.add("error");
        } finally {
            if (submitButton) {
                submitButton.disabled = false;
            }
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

    const counterRow = document.createElement("div");
    counterRow.className = "counter-row";

    counterRow.appendChild(counter);
    messageInput.insertAdjacentElement("afterend", counterRow);

    function updateCounter() {
        const currentLength = messageInput.value.length;
        counter.textContent = currentLength + "/" + maxChars;
        counter.classList.toggle("near-limit", currentLength >= 250);
    }

    updateCounter();
    messageInput.addEventListener("input", updateCounter);
}

/* FAQ accordion */

function initFaqAccordion() {
    const faqItems = document.querySelectorAll(".faq-content details");
    if (faqItems.length === 0) return;

    for (let i = 0; i < faqItems.length; i++) {
        const item = faqItems[i];
        const summary = item.querySelector("summary");
        if (!summary) continue;

        summary.addEventListener("click", function (event) {
            event.preventDefault();

            const isOpen = item.hasAttribute("open");

            for (let j = 0; j < faqItems.length; j++) {
                faqItems[j].removeAttribute("open");
            }

            if (!isOpen) {
                item.setAttribute("open", "");
            }
        });
    }
}

/* Load payment methods from JSON */

function initPaymentMethods() {
    const container = document.getElementById("payment-methods");
    const items = container ? container.querySelectorAll(".payment-item") : [];
    if (items.length === 0) return;

    fetch("data/payment-methods.json")
        .then(function (response) {
            if (!response.ok) {
                throw new Error("Failed to load payment methods.");
            }
            return response.json();
        })
        .then(function (data) {
            if (!data || !Array.isArray(data.paymentMethods)) {
                throw new Error("Invalid payment methods format.");
            }

            const methods = data.paymentMethods;

            for (let i = 0; i < items.length; i++) {
                if (!methods[i]) break;

                const numberEl = items[i].querySelector(".payment-number");
                const titleEl = items[i].querySelector(".payment-info h3");
                const descEl = items[i].querySelector(".payment-info p");

                if (numberEl) numberEl.textContent = methods[i].number;
                if (titleEl) titleEl.textContent = methods[i].title;
                if (descEl) descEl.textContent = methods[i].description;
            }
        })
        .catch(function (error) {
            console.error("Payment methods error:", error);

            let notice = container.querySelector(".payment-error");
            if (!notice) {
                notice = document.createElement("p");
                notice.className = "payment-error form-status error";
                container.appendChild(notice);
            }
            notice.textContent = "Could not load payment methods. Please refresh the page.";
        });
}