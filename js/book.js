//individual book page

document.addEventListener("DOMContentLoaded", function () {

	//get book elements
	const bookDetails = document.getElementById("bookDetails");
	const bookError = document.getElementById("bookError");

	//get the book id from the url
	const urlParameters = new URLSearchParams(window.location.search);
	const bookId = urlParameters.get("id");

	//load book data from json file
	fetch("data/books.json")
		.then(function (response) {
			if (!response.ok) {
				throw new Error("Couldn't load book data.");
			}

			return response.json();
		})
		.then(function (books) {

			//find the book with the matching id
			const book = books.find(function (item) {
				return item.id === Number(bookId);
			});

			//show an error if the book does not exist
			if (!book) {
				bookDetails.hidden = true;
				bookError.hidden = false;
				return;
			}

			//update the page title
			document.title = "Between the Lines | " + book.title;

			//display the book page
			displayBook(book);

		})
		.catch(function (error) {
			console.error("Error loading book:", error);
			bookDetails.hidden = true;
			bookError.hidden = false;
		});

	//display the selected book
	function displayBook(book) {

		//show series information if applicable
		let seriesInformation = "";

		if (book.series) {
			seriesInformation = `
				<p><strong>Series:</strong> ${book.series} ${book.bookNumber ? "(Book " + book.bookNumber + ")" : ""}</p>
			`;
		}

		//check if the book is a favourite
		const favouriteStatus = book.favourite ? "★ One of Our Favourites" : "Not currently a favourite";

		//show the hidden gem label if needed
		const hiddenGemStatus = book.hiddenGem ? `<p class="book-label">Hidden Gem</p>` : "";

		//create a list of book tags
		const tagList = book.tags.map(function (tag) {
			return `<span class="book-tag">${tag}</span>`;
		}).join("");

		//create a list of formats and prices
		const formatList = book.formats.map(function (format) {

			//get the price for each format
			const priceKey = format.toLowerCase();
			const price = book.prices[priceKey];

			return `
				<li>
					<strong>${format}:</strong>
					${price !== undefined ? "$" + price.toFixed(2) : "Price unavailable"}
				</li>
			`;
		}).join("");

		//add book information to the page
		bookDetails.innerHTML = `
			<div class="book-detail-layout">

				<div class="book-detail-cover">
					<img src="images/covers/${book.cover}" alt="Cover of ${book.title}"> 
					${hiddenGemStatus}
				</div>

				<div class="book-detail-info">

					<span class="tiny-note">${book.genre}</span>

					<h1>${book.title}</h1>

					<p class="book-author">by ${book.author}</p>

					<p class="book-favourite-status">${favouriteStatus}</p>

					<div class="book-details">
						<p><strong>Our Rating:</strong> ${book.myRating} / 5</p>
						<p><strong>StoryGraph Rating:</strong> ${book.storyGraphRating} / 5</p>
					</div>

					<div class="book-synopsis">
						<h2>About This Book</h2>
						<p>${book.synopsis}</p>
					</div>

					<div class="book-details">
						<p><strong>Publication Year:</strong> ${book.publicationYear}</p>
						<p><strong>Pages:</strong> ${book.pages}</p>
						${seriesInformation}
					</div>

					<div class="book-tags-section">
						<h2>Tags</h2>
						<div class="book-tags">
							${tagList}
						</div>
					</div>

					<div class="book-formats-section">
						<h2>Available Formats</h2>
						<ul>
							${formatList}
						</ul>
					</div>

				</div>
			</div>
		`;
	}

});