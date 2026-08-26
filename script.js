const form = document.querySelector(".contact-form");

form.addEventListener("submit", function (event) {

    event.preventDefault();

    alert("Thank you for contacting me! Your message has been received.");

    form.reset();

});