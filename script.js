// ===============================
// 1. Smooth Navbar Scrolling
// ===============================

const navLinks = document.querySelectorAll('nav a[href^="#"]');

navLinks.forEach(link => {

    link.addEventListener("click", function (e) {

        e.preventDefault();

        const targetId = this.getAttribute("href");
        const targetSection = document.querySelector(targetId);

        if (targetSection) {

            targetSection.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});


// ===============================
// 2. Active Navbar Link
// ===============================

const sections = document.querySelectorAll("section[id]");

const observer = new IntersectionObserver(
    function (entries) {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                const currentId =
                    entry.target.getAttribute("id");

                navLinks.forEach(link => {

                    link.classList.remove("active");

                    if (
                        link.getAttribute("href") ===
                        `#${currentId}`
                    ) {

                        link.classList.add("active");

                    }

                });

            }

        });

    },
    {
        threshold: 0.3
    }
);


sections.forEach(section => {
    observer.observe(section);
});


// ===============================
// 3. Admission Form Validation
// ===============================

const form = document.querySelector("form");

form.addEventListener("submit", function (e) {

    e.preventDefault();


    // Remove old error messages

    document.querySelectorAll(".error-message").forEach(error => {
        error.remove();
    });


    // Remove old error classes

    document.querySelectorAll(".input-error").forEach(input => {
        input.classList.remove("input-error");
    });

    document.querySelectorAll(".radio-error").forEach(group => {
        group.classList.remove("radio-error");
    });

    document.querySelectorAll(".checkbox-error").forEach(group => {
        group.classList.remove("checkbox-error");
    });


    // Remove old success message

    document.querySelectorAll(".success-message").forEach(message => {
        message.remove();
    });


    // Get form fields

    const name = document.querySelector("#name");
    const email = document.querySelector("#email");
    const phone = document.querySelector("#phone");
    const dob = document.querySelector("#dob");

    const gender = document.querySelector(
        'input[name="gender"]:checked'
    );

    const address = document.querySelector("#address");
    const agree = document.querySelector("#agree");


    // ===============================
    // Full Name
    // ===============================

    if (name.value.trim() === "") {

        showError(
            name,
            "Please enter your full name."
        );

        return;
    }


    // ===============================
    // Email
    // ===============================

    if (email.value.trim() === "") {

        showError(
            email,
            "Please enter your email."
        );

        return;
    }


    // ===============================
    // Phone
    // ===============================

    if (phone.value.trim() === "") {

        showError(
            phone,
            "Please enter your phone number."
        );

        return;
    }


    // ===============================
    // Date of Birth
    // ===============================

    if (dob.value === "") {

        showError(
            dob,
            "Please select your date of birth."
        );

        return;
    }


    // ===============================
    // Gender
    // ===============================

    if (!gender) {

        showRadioError(
            "Please select your gender."
        );

        return;
    }


    // ===============================
    // Program
    // ===============================

    const program = document.querySelector("#program");

    if (program.value === "") {

        showError(
            program,
            "Please select your program."
        );

        return;
    }


    // ===============================
    // Address
    // ===============================

    if (address.value.trim() === "") {

        showError(
            address,
            "Please enter your address."
        );

        return;
    }


    // ===============================
    // Terms & Conditions
    // ===============================

    if (!agree.checked) {

        showCheckboxError(
            "Please agree to the terms and conditions."
        );

        return;
    }


    // ===============================
    // Success Message
    // ===============================

    const successMessage = document.createElement("p");

    successMessage.className = "success-message";

    successMessage.textContent =
        "Application Submitted Successfully!";

    form.appendChild(successMessage);


    // Reset form

    form.reset();

});


// ===============================
// 4. Show Input Error
// ===============================

function showError(input, message) {

    // Add red border

    input.classList.add("input-error");


    // Create error message

    const error = document.createElement("p");

    error.className = "error-message";

    error.textContent = message;


    // Put error below input

    input.parentNode.insertBefore(
        error,
        input.nextSibling
    );


    // Scroll to input

    input.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });


    // Focus input

    setTimeout(() => {
        input.focus();
    }, 400);


    // Remove error while typing/changing

    const removeInputError = function () {

        if (
            input.value.trim() !== ""
        ) {

            input.classList.remove("input-error");

            if (error) {
                error.remove();
            }

            input.removeEventListener(
                "input",
                removeInputError
            );

            input.removeEventListener(
                "change",
                removeInputError
            );

        }

    };


    input.addEventListener(
        "input",
        removeInputError
    );

    input.addEventListener(
        "change",
        removeInputError
    );

}


// ===============================
// 5. Gender Error
// ===============================

function showRadioError(message) {

    const firstRadio =
        document.querySelector(
            'input[name="gender"]'
        );

    const genderContainer =
        firstRadio.parentNode;


    // Add error class

    genderContainer.classList.add(
        "radio-error"
    );


    // Create error message

    const error =
        document.createElement("p");

    error.className =
        "error-message";

    error.textContent = message;


    genderContainer.appendChild(error);


    // Scroll to gender

    genderContainer.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });


    // Focus first radio

    setTimeout(() => {
        firstRadio.focus();
    }, 400);


    // Remove error when gender selected

    const genderInputs =
        document.querySelectorAll(
            'input[name="gender"]'
        );

    genderInputs.forEach(radio => {

        radio.addEventListener(
            "change",
            function removeGenderError() {

                genderContainer.classList.remove(
                    "radio-error"
                );

                error.remove();

                genderInputs.forEach(input => {
                    input.removeEventListener(
                        "change",
                        removeGenderError
                    );
                });

            }
        );

    });

}


// ===============================
// 6. Checkbox Error
// ===============================

function showCheckboxError(message) {

    const checkbox = document.querySelector(
        "#agree"
    );

    const checkboxContainer =
        checkbox.parentNode;


    // Add error class

    checkboxContainer.classList.add(
        "checkbox-error"
    );


    // Create error message

    const error =
        document.createElement("p");

    error.className =
        "error-message";

    error.textContent = message;


    checkboxContainer.appendChild(error);


    // Scroll to checkbox

    checkboxContainer.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });


    // Focus checkbox

    setTimeout(() => {
        checkbox.focus();
    }, 400);


    // Remove error when checked

    checkbox.addEventListener(
        "change",
        function removeCheckboxError() {

            if (checkbox.checked) {

                checkboxContainer.classList.remove(
                    "checkbox-error"
                );

                error.remove();

                checkbox.removeEventListener(
                    "change",
                    removeCheckboxError
                );

            }

        }
    );

}


// ===============================
// 7. Gallery Image Preview
// ===============================

const galleryImages =
    document.querySelectorAll(
        "#gallery img"
    );

galleryImages.forEach(image => {

    image.addEventListener(
        "click",
        function () {

            // Create overlay

            const overlay =
                document.createElement("div");


            overlay.style.position = "fixed";
            overlay.style.top = "0";
            overlay.style.left = "0";
            overlay.style.width = "100%";
            overlay.style.height = "100%";
            overlay.style.background =
                "rgba(0, 0, 0, 0.85)";
            overlay.style.display = "flex";
            overlay.style.justifyContent =
                "center";
            overlay.style.alignItems =
                "center";
            overlay.style.zIndex = "9999";
            overlay.style.cursor = "pointer";


            // Create large image

            const largeImage =
                document.createElement("img");


            largeImage.src = this.src;
            largeImage.alt = this.alt;


            largeImage.style.maxWidth = "80%";
            largeImage.style.maxHeight = "80%";
            largeImage.style.borderRadius =
                "10px";


            // Add image to overlay

            overlay.appendChild(
                largeImage
            );


            // Add overlay to page

            document.body.appendChild(
                overlay
            );


            // Close preview

            overlay.addEventListener(
                "click",
                function () {

                    overlay.remove();

                }
            );

        }
    );

});