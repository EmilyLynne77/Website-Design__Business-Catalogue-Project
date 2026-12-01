//recommendation list pages

document.addEventListener("DOMContentLoaded", function () {

	//get book elements
	const bookGrid = document.getElementById("bookGrid");
	const bookCount = document.getElementById("bookCount");
	const noBooksMessage = document.getElementById("noBooksMessage");

	//get the current page from the url
	const currentPage = window.location.pathname.split("/").pop();


	//load books from json file
	fetch("data/books.json")
		.then(function (response) {

			//check if file loaded successfully
			if (!response.ok) {
				throw new Error("Could not load books.json.");
			}

			return response.json();
		})
		.then(function (books) {

			let filteredBooks = [];

			//select books based on the current page
			if (currentPage === "highestRated.html") {

				//find books with a rating between 4.25 and 5
				filteredBooks = books.filter(function (book) {
					return book.storyGraphRating >= 4.25 && book.storyGraphRating <= 5;
				});

			} else if (currentPage === "recentlyPublished.html") {

				//sort books from newest to oldest
				filteredBooks = [...books].sort(function (a, b) {
					return b.publicationYear - a.publicationYear;
				});

			} else if (currentPage === "hiddenGems.html") {

				//find books marked as hidden gems
				filteredBooks = books.filter(function (book) {
					return book.hiddenGem === true;
				});

			}

			//display matching books
			displayBooks(filteredBooks);

		})
		.catch(function (error) {

			//show an error message
			console.error("Error loading books:", error);

			bookCount.textContent = "Books couldn't be loaded.";
			noBooksMessage.textContent = "Error loading books.";
			noBooksMessage.hidden = false;
		});


	//display book cards with function from main
	function displayBooks(bookList) {

		//clear previous book cards
		bookGrid.replaceChildren();

		//display number of books
		bookCount.textContent = bookList.length + (bookList.length === 1 ? " book found" : " books found");

		//show message if no books match
		noBooksMessage.hidden = bookList.length !== 0;

		//create a card for each book
		bookList.forEach(function (book) {
			bookGrid.appendChild(createBookCard(book));
		});
	}
	
});