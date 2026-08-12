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


const contactForm = document.querySelector('form');

if (contactForm) {

    contactForm.addEventListener('submit', function (event) {

        event.preventDefault();

        const name = document.querySelector(
            'input[type="text"]'
        ).value;

        const email = document.querySelector(
            'input[type="email"]'
        ).value;

        const message = document.querySelector(
            'textarea'
        ).value;


        if (
            name.trim() === '' ||
            email.trim() === '' ||
            message.trim() === ''
        ) {

            alert('Please fill in all fields.');

            return;

        }


        alert(
            'Thank you, ' +
            name +
            '! Your message has been sent.'
        );


        contactForm.reset();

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