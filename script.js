// ===============================
// Mobile Menu
// ===============================

const menuButton = document.querySelector("#menuButton");
const mobileMenu = document.querySelector("#mobileMenu");

menuButton.addEventListener("click", function () {

    mobileMenu.classList.toggle("show");

});


// ===============================
// Admission Form
// ===============================

const form = document.querySelector("#admissionForm");

form.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.querySelector("#name");
    const email = document.querySelector("#email");
    const phone = document.querySelector("#phone");
    const dob = document.querySelector("#dob");
    const gender = document.querySelector(
        'input[name="gender"]:checked'
    );
    const program = document.querySelector("#program");
    const address = document.querySelector("#address");
    const agree = document.querySelector("#agree");


    // Name

    if (name.value.trim() === "") {

        name.classList.add("input-error");

        alert("Please enter your name.");

        name.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

        name.focus();

        return;
    }


    // Email

    if (email.value.trim() === "") {

        email.classList.add("input-error");

        alert("Please enter your email.");

        email.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

        email.focus();

        return;
    }


    // Phone

    if (phone.value.trim() === "") {

        phone.classList.add("input-error");

        alert("Please enter your phone number.");

        phone.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

        phone.focus();

        return;
    }


    // Date of Birth

    if (dob.value === "") {

        dob.classList.add("input-error");

        alert("Please select your date of birth.");

        dob.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

        dob.focus();

        return;
    }


    // Gender

    if (!gender) {

        alert("Please select your gender.");

        document.querySelector("#genderGroup")
            .scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

        return;
    }


    // Program

    if (program.value === "") {

        program.classList.add("input-error");

        alert("Please select your program.");

        program.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

        program.focus();

        return;
    }


    // Address

    if (address.value.trim() === "") {

        address.classList.add("input-error");

        alert("Please enter your address.");

        address.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

        address.focus();

        return;
    }


    // Terms & Conditions

    if (!agree.checked) {

        alert("Please agree to the terms and conditions.");

        agree.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

        agree.focus();

        return;
    }


    // Everything is filled

    alert("Application Submitted Successfully!");

    form.reset();

});


// ===============================
// Remove Red Color
// When user starts filling
// ===============================

const inputs = document.querySelectorAll(
    "#name, #email, #phone, #dob, #program, #address"
);

inputs.forEach(function (input) {

    input.addEventListener("input", function () {

        input.classList.remove("input-error");

    });

});