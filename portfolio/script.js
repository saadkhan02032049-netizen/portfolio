document.querySelectorAll('.nav-link').forEach(function (link) {

    link.addEventListener('click', function (event) {

        const target = document.querySelector(
            this.getAttribute('href')
        );

        if (target) {

            event.preventDefault();

            target.scrollIntoView({
                behavior: 'smooth'
            });

        }

    });

});


// Initialize EmailJS
emailjs.init('YOUR_PUBLIC_KEY_HERE');

const contactForm = document.querySelector('#contactForm');

if (contactForm) {

    contactForm.addEventListener('submit', function (event) {

        event.preventDefault();

        const submitBtn = document.getElementById('submitBtn');
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;

        if (
            name.trim() === '' ||
            email.trim() === '' ||
            message.trim() === ''
        ) {

            alert('Please fill in all fields.');

            return;

        }

        // Show loading state
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';

        // EmailJS parameters
        const templateParams = {
            to_email: 'your-email@gmail.com',
            from_name: name,
            from_email: email,
            message: message
        };

        // Send email using EmailJS
        emailjs.send(
            'YOUR_SERVICE_ID_HERE',
            'YOUR_TEMPLATE_ID_HERE',
            templateParams
        )
        .then(function(response) {
            alert(
                'Thank you, ' +
                name +
                '! Your message has been sent successfully.'
            );
            contactForm.reset();
            submitBtn.disabled = false;
            submitBtn.textContent = 'Send Message';
        }, function(error) {
            alert('Failed to send message. Please try again.');
            console.error('EmailJS error:', error);
            submitBtn.disabled = false;
            submitBtn.textContent = 'Send Message';
        });

    });

}

const cards = document.querySelectorAll('.card');

cards.forEach(function (card) {

    card.addEventListener('mouseenter', function () {

        this.style.transition = '0.3s';

    });

});


const year = new Date().getFullYear();

const footer = document.querySelector('footer');

if (footer) {

    footer.innerHTML =
        '<p class="mb-1">© ' +
        year +
        ' Muhammad Saad Khan</p>';


}