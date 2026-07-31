document.addEventListener("DOMContentLoaded", function() {
    const contactForm = document.getElementById("contactForm");

    if (contactForm) {
        contactForm.addEventListener("submit", function(e) {
            e.preventDefault();
            alert("¡Solicitud enviada con éxito! El equipo de AsistCore se pondrá en contacto con su institución pronto.");
            contactForm.reset();
        });
    }
});