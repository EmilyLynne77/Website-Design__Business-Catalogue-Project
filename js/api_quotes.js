//random book quotes API for index home page

document.addEventListener("DOMContentLoaded", function () {

	//get quote elements
	const bookQuote = document.getElementById("bookQuote");
	const quoteAttribution = document.getElementById("quoteAttribution");
	const newQuoteButton = document.getElementById("newQuoteButton");

	//load a random quote
	function loadQuote() {

		//show loading message
		bookQuote.textContent = "Finding quote...";
		quoteAttribution.textContent = "";

		//get a random quote from api
		fetch("https://recite-flax.vercel.app/api/v1/random")
			.then(function (response) {

				//check if request was successful
				if (!response.ok) {
					throw new Error("Couldn't load quote.");
				}

				return response.json();
			})
			.then(function (data) {

				//display the quote
				bookQuote.textContent = '"' + data.quote + '"';

				//display the book and author
				quoteAttribution.textContent = "— " + data.book + ", by " + data.author;
			})
			.catch(function (error) {

				//show an error message
				console.error("quote API error:", error);

				bookQuote.textContent = "Can't load a quote right now.";

				quoteAttribution.textContent = "Try again later.";
			});
	}

	//load a quote when page opens
	loadQuote();

	//load another quote when button is clicked
	newQuoteButton.addEventListener("click", loadQuote);

});