//genre pages

document.addEventListener("DOMContentLoaded", function () {

	//get book elements
	const bookGrid = document.getElementById("bookGrid");
	const bookCount = document.getElementById("bookCount");
	const noBooksMessage = document.getElementById("noBooksMessage");

	//get current genre from the url
	const currentGenre = window.location.pathname
		.split("/")
		.pop()
		.replace(".html", "");


	//load books from selected genre
	fetch("data/books.json")
		.then(function (response) {
			if (!response.ok) {
				throw new Error("Could not load books.json.");
			}

			return response.json();
		})
		.then(function (books) {

			const genreBooks = books.filter(function (book) {
				return book.genre.toLowerCase() === currentGenre.toLowerCase();
			});

			bookCount.textContent = genreBooks.length + " books";
			noBooksMessage.hidden = genreBooks.length !== 0;

			genreBooks.forEach(function (book) {
				bookGrid.appendChild(createBookCard(book));
			});

		})
		.catch(function (error) {
			console.error("Error loading books:", error);

			bookCount.textContent = "Error loading books.";

			noBooksMessage.textContent = "Error while loading books.";

			noBooksMessage.hidden = false;
		});

});