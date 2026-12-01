//favourites

document.addEventListener("DOMContentLoaded", function () {

	//get book elements
	const bookGrid = document.getElementById("bookGrid");
	const bookCount = document.getElementById("bookCount");
	const noBooksMessage = document.getElementById("noBooksMessage");

	//check if this is the homepage
	const isHomePage = !bookCount;

	//load favourite books (books marked as favourite in json file)
	fetch("data/books.json")
		.then(function (response) {
			if (!response.ok) {
				throw new Error("Could not load books.json.");
			}

			return response.json();
		})
		.then(function (books) {

			const favouriteBooks = books.filter(function (book) {
				return book.favourite === true;
			});

			displayBooks(favouriteBooks);

		})
		.catch(function (error) {
			console.error("Error loading favourites:", error);

			if (bookCount) {
				bookCount.textContent = "Books couldn't be loaded.";
			}

			if (noBooksMessage) {
				noBooksMessage.textContent = "Error loading books.";

				noBooksMessage.hidden = false;
			}
		});


	//display favourite books
	function displayBooks(bookList) {

		if (!bookGrid) {
			return;
		}

		bookGrid.replaceChildren();

		if (bookCount) {
			bookCount.textContent = bookList.length + (bookList.length === 1 ? " book found" : " books found");
		}

		if (noBooksMessage) {
			noBooksMessage.hidden = bookList.length !== 0;
		}

		const booksToDisplay = isHomePage ? bookList.slice(0, 4) : bookList;

		booksToDisplay.forEach(function (book) {
			bookGrid.appendChild(createBookCard(book));
		});
	}

});