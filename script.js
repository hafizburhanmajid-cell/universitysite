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
// 2. Admission Form Validation
// ===============================

const form = document.querySelector('form');

form.addEventListener('submit', function (e) {
    e.preventDefault();

    const name = document.querySelector('#name').value.trim();
    const email = document.querySelector('#email').value.trim();
    const phone = document.querySelector('#phone').value.trim();
    const dob = document.querySelector('#dob').value;
    const gender = document.querySelector('input[name="gender"]:checked');
    const program = document.querySelector('#program').value;
    const address = document.querySelector('#address').value.trim();
    const agree = document.querySelector('#agree').checked;

    if (name === '') {
        alert('Please enter your full name.');
        return;
    }

    if (email === '') {
        alert('Please enter your email.');
        return;
    }

    if (phone === '') {
        alert('Please enter your phone number.');
        return;
    }

    if (dob === '') {
        alert('Please select your date of birth.');
        return;
    }

    if (!gender) {
        alert('Please select your gender.');
        return;
    }

    if (address === '') {
        alert('Please enter your address.');
        return;
    }

    if (!agree) {
        alert('Please agree to the terms and conditions.');
        return;
    }

    alert(
        `Application Submitted Successfully!\n\n` +
        `Name: ${name}\n` +
        `Program: ${program}`
    );

    form.reset();
});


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