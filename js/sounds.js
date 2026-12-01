//sound effects

//get the audio folder
const audioFolder = new URL("../audio/", document.currentScript.src);

//create audio files
const pageTurnSound = new Audio(new URL("page-turn.mp3", audioFolder));
const typewriterSound = new Audio(new URL("typewriter-key.mp3", audioFolder));
const paperRipSound = new Audio(new URL("paper-rip.mp3", audioFolder));

//sound volumes
pageTurnSound.volume = 0.4;
typewriterSound.volume = 0.3;
paperRipSound.volume = 0.4;


//play a sound
function playSound(sound) {

	//start sound from beginning
	sound.currentTime = 0;

	//play sound
	sound.play().catch(function () {
		//ignore playback errors
	});
}

document.addEventListener("DOMContentLoaded", function () {

	//page navigation sound (page turn sound)
	//get page links
	const pageLinks = document.querySelectorAll("a[href]");

	pageLinks.forEach(function (link) {

		link.addEventListener("click", function (event) {

			const linkAddress = link.getAttribute("href");

			//play page turn sound
			event.preventDefault();

			pageTurnSound.currentTime = 0;

			pageTurnSound.play().then(function () {

				//go to next page after sound plays
				pageTurnSound.onended = function () {
					window.location.href = link.href;
				};

			}).catch(function () {
				//go to next page if sound fails
				window.location.href = link.href;

			});
		});
	});


	//form submission sound (typewriter key sound)
	//get all forms
	const forms = document.querySelectorAll("form");

	forms.forEach(function (form) {

		form.addEventListener("submit", function () {

			//play sound when form is submitted
			playSound(typewriterSound);

		});
	});


	//theme changing sound (paper rip sound)
	//get the theme selector
	const themeSelect = document.getElementById("themeSelect");

	if (themeSelect) {

		themeSelect.addEventListener("change", function () {

			//play paper rip sound when theme changes
			playSound(paperRipSound);
		});
	}
});