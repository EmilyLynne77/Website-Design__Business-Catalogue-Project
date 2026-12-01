//word of the day API for index home page

document.addEventListener("DOMContentLoaded", function () {

	//get word container
	const wordContainer = document.getElementById("wordOfTheDay");

	//get the word from the api
	fetch("https://wordoftheday.freeapi.me/")
		.then(function (response) {

			//check if request was successful
			if (!response.ok) {
				throw new Error("Couldn't load word of the day.");
			}

			//convert the response to json
			return response.json();
		})
		.then(function (data) {

			//display the word and its details
			wordContainer.innerHTML = `
				<div class="word-card">
					<h3>${data.word}</h3>
					<p class="word-part">${data.partOfSpeech || ""}</p>

					<p class="word-description">${data.definition}</p>

					${data.example ? `<p class="word-example"><strong>Example:</strong> ${data.example}</p>` : ""}

					<p class="word-date">${data.date}</p>
				</div>
			`;
		})
		.catch(function (error) {

			//show an error message
			console.error("Word of the Day API error:", error);

			wordContainer.textContent =
				"The word is not available. Try again later.";
		});
});