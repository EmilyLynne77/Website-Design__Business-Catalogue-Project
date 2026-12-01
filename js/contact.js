//contact form

document.addEventListener("DOMContentLoaded", function () {

	//get form elements
	const contactForm = document.getElementById("contactForm");
	const formMessage = document.getElementById("formMessage");

	//handle form submission
	contactForm.addEventListener("submit", function (event) {

		//prevent page from reloading
		event.preventDefault();

		//confirmation message
		formMessage.textContent = "The form has been completed. Thanks you!";

		formMessage.hidden = false;

		//clear form
		contactForm.reset();

	});

});