document.addEventListener("DOMContentLoaded", function () {
    initContactForm();
    initCharCounter();
    initFaqAccordion();
    initPaymentMethods();
});

function initContactForm() {
    const form = document.querySelector(".contact-form form");
    if (!form) return;

    const nameInput = document.getElementById("name");
    const telInput = document.getElementById("tel");
    const emailInput = document.getElementById("email");
    const messageInput = document.getElementById("message");

    if (!nameInput || !telInput || !emailInput || !messageInput) return;

    function createErrorEl(input, afterEl = input) {
        const errorEl = document.createElement("div");
        errorEl.className = "field-error";
        afterEl.insertAdjacentElement("afterend", errorEl);
        return errorEl;
    }

    const nameError = createErrorEl(nameInput);
    const telError = createErrorEl(telInput);
    const emailError = createErrorEl(emailInput);
    const counterEl = document.querySelector(".char-counter");
    const messageError = createErrorEl(messageInput, counterEl || messageInput);

    const statusMessage = document.createElement("p");
    statusMessage.className = "form-status";
    form.appendChild(statusMessage);

    function setError(input, errorEl, text) {
        errorEl.textContent = text;
        errorEl.classList.toggle("visible", Boolean(text));
        input.classList.toggle("input-error", Boolean(text));
    }

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        statusMessage.textContent = "";
        statusMessage.classList.remove("success");

        const nameValue = nameInput.value.trim();
        const telValue = telInput.value.trim();
        const digitsOnly = telValue.replace(/\D/g, "");
        const emailValue = emailInput.value.trim();
        const messageValue = messageInput.value.trim();

        let isValid = true;

        if (nameValue === "") {
            setError(nameInput, nameError, "Please enter your name.");
            isValid = false;
        } else {
            setError(nameInput, nameError, "");
        }

        if (telValue === "") {
            setError(telInput, telError, "Please enter your phone number.");
            isValid = false;
        } else if (digitsOnly.length < 12) {
            setError(telInput, telError, "Please enter a valid phone number.");
            isValid = false;
        } else {
            setError(telInput, telError, "");
        }

        if (emailValue === "") {
            setError(emailInput, emailError, "Please enter your email.");
            isValid = false;
        } else if (!emailValue.includes("@") || !emailValue.includes(".")) {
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

        if (isValid) {
            statusMessage.textContent = "Thank you, " + nameValue + "! Your delivery question has been sent.";
            statusMessage.classList.add("success");
            form.reset();
            messageInput.dispatchEvent(new Event("input"));
        }
    });
}

function initCharCounter() {
    const messageInput = document.getElementById("message");
    if (!messageInput) return;

    const maxChars = 300;
    messageInput.maxLength = maxChars;

    const counter = document.createElement("div");
    counter.className = "char-counter";

    const nextEl = messageInput.nextElementSibling;
    const anchor = nextEl && nextEl.classList.contains("field-error") ? nextEl : messageInput;
    anchor.insertAdjacentElement("afterend", counter);

    function updateCounter() {
        const currentLength = messageInput.value.length;
        counter.textContent = currentLength + "/" + maxChars;
        counter.classList.toggle("near-limit", currentLength >= 250);
    }

    updateCounter();
    messageInput.addEventListener("input", updateCounter);
}

function initFaqAccordion() {
    const faqItems = document.querySelectorAll(".faq-content details");
    if(faqItems.length === 0) return;

    for(let i = 0; i < faqItems.length; i++){
        const item = faqItems[i];
        const summary = item.querySelector("summary");
        if (!summary) continue;

        summary.addEventListener("click", function(event){
            event.preventDefault();

            const isOpen = item.hasAttribute("open");

            for(let j = 0; j < faqItems.length; j++){
                faqItems[j].removeAttribute("open");
            }

            if(!isOpen) {
                item.setAttribute("open", "");
            }
        });
    }
}

function initPaymentMethods() {
    const items = document.querySelectorAll("#payment-methods .payment-item");
    if (items.length === 0) return;

    fetch("data/payment-methods.json")
        .then(function (response) {
            if (!response.ok) {
                throw new Error("Ошибка загрузки");
            }
            return response.json();
        })
        .then(function (data) {
            const methods = data.paymentMethods;

            for (let i = 0; i < items.length; i++) {
                if (!methods[i]) break;

                items[i].querySelector(".payment-number").textContent = methods[i].number;
                items[i].querySelector(".payment-info h3").textContent = methods[i].title;
                items[i].querySelector(".payment-info p").textContent = methods[i].description;
            }
        })
        .catch(function (error) {
            console.log(error);
        });
}