const navLinks = document.querySelectorAll('nav a');
navLinks.forEach(link => {
    link.addEventListener('click', function (e) {
        e.preventDefault();

        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);

        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});


// ===============================
// Admission Form Validation
// ===============================

const form = document.querySelector('form');

form.addEventListener('submit', function (e) {
    e.preventDefault();

    // Remove previous errors
    document.querySelectorAll('.error-message').forEach(error => {
        error.remove();
    });

    const name = document.querySelector('#name');
    const email = document.querySelector('#email');
    const phone = document.querySelector('#phone');
    const dob = document.querySelector('#dob');
    const gender = document.querySelector('input[name="gender"]:checked');
    const address = document.querySelector('#address');
    const agree = document.querySelector('#agree');

    // Name
    if (name.value.trim() === '') {
        showError(name, 'Please enter your full name.');
        name.focus();
        return;
    }

    // Email
    if (email.value.trim() === '') {
        showError(email, 'Please enter your email.');
        email.focus();
        return;
    }

    // Phone
    if (phone.value.trim() === '') {
        showError(phone, 'Please enter your phone number.');
        phone.focus();
        return;
    }

    // Date of Birth
    if (dob.value === '') {
        showError(dob, 'Please select your date of birth.');
        dob.focus();
        return;
    }

    // Gender
    if (!gender) {
        showError(
            document.querySelector('input[name="gender"]'),
            'Please select your gender.'
        );
        document.querySelector('input[name="gender"]').focus();
        return;
    }

    // Address
    if (address.value.trim() === '') {
        showError(address, 'Please enter your address.');
        address.focus();
        return;
    }

    // Terms
    if (!agree.checked) {
        showError(agree, 'Please agree to the terms and conditions.');
        agree.focus();
        return;
    }

    // Success
    const successMessage = document.createElement('p');

    successMessage.textContent = 'Application Submitted Successfully!';
    successMessage.style.color = 'green';
    successMessage.style.fontWeight = 'bold';
    successMessage.style.marginTop = '15px';

    form.appendChild(successMessage);

    form.reset();
});


// ===============================
// Show Error Message
// ===============================

function showError(input, message) {

    const error = document.createElement('p');

    error.className = 'error-message';
    error.textContent = message;

    error.style.color = 'red';
    error.style.fontSize = '14px';
    error.style.marginTop = '-15px';
    error.style.marginBottom = '15px';

    input.parentNode.insertBefore(error, input.nextSibling);
}


// ===============================
// 3. Gallery Image Preview
// ===============================

const galleryImages = document.querySelectorAll('#gallery img');

galleryImages.forEach(image => {
    image.addEventListener('click', function () {
        const overlay = document.createElement('div');

        overlay.style.position = 'fixed';
        overlay.style.top = '0';
        overlay.style.left = '0';
        overlay.style.width = '100%';
        overlay.style.height = '100%';
        overlay.style.background = 'rgba(0, 0, 0, 0.85)';
        overlay.style.display = 'flex';
        overlay.style.justifyContent = 'center';
        overlay.style.alignItems = 'center';
        overlay.style.zIndex = '9999';
        overlay.style.cursor = 'pointer';

        const largeImage = document.createElement('img');

        largeImage.src = this.src;
        largeImage.alt = this.alt;

        largeImage.style.maxWidth = '80%';
        largeImage.style.maxHeight = '80%';
        largeImage.style.borderRadius = '10px';

        overlay.appendChild(largeImage);
        document.body.appendChild(overlay);

        overlay.addEventListener('click', function () {
            overlay.remove();
        });
    });
});