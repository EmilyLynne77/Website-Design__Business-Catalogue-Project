//recommendations page

document.addEventListener("DOMContentLoaded", function () {

	//get book grids
	const fiveStarGrid = document.getElementById("fiveStarGrid");
	const recentBooksGrid = document.getElementById("recentBooksGrid");
	const hiddenGemGrid = document.getElementById("hiddenGemGrid");


	//display books in a section
	function displayBooks(bookList, grid) {

		if (!grid) {
			return;
		}

		grid.replaceChildren();

		bookList.slice(0, 4).forEach(function (book) {
			grid.appendChild(createBookCard(book));
		});
	}


	//load books from json file
	fetch("data/books.json")
		.then(function (response) {
			if (!response.ok) {
				throw new Error("Could not load books.json.");
			}

			return response.json();
		})
		.then(function (books) {

			const fiveStarBooks = books.filter(function (book) {
				return book.storyGraphRating >= 4.25 && book.storyGraphRating <= 5;
			});

			const recentBooks = [...books].sort(function (a, b) {
				return b.publicationYear - a.publicationYear;
			});

			const hiddenGems = books.filter(function (book) {
				return book.hiddenGem === true;
			});

			displayBooks(fiveStarBooks, fiveStarGrid);
			displayBooks(recentBooks, recentBooksGrid);
			displayBooks(hiddenGems, hiddenGemGrid);

		})
		.catch(function (error) {
			console.error("Error loading recommendations:", error);
		});

});