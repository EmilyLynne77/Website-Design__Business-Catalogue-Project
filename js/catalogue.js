//catalogue functionality

let books = [];

document.addEventListener("DOMContentLoaded", function () {

	const bookGrid = document.getElementById("bookGrid");
	const bookSearch = document.getElementById("bookSearch");
	const genreFilter = document.getElementById("genreFilter");
	const sortBooks = document.getElementById("sortBooks");
	const clearFilters = document.getElementById("clearFilters");
	const bookCount = document.getElementById("bookCount");
	const noBooksMessage = document.getElementById("noBooksMessage");
	const bookRecommendationForm = document.getElementById("bookRecommendationForm");
	const recommendationMessage = document.getElementById("recommendationMessage");


	//load books from json file
	fetch("data/books.json")
		.then(function (response) {
			if (!response.ok) {
				throw new Error("Couldn't load book catalogue.");
			}

			return response.json();
		})
		.then(function (data) {
			books = data;
			displayBooks(books);
		})
		.catch(function (error) {
			console.error(error);
			bookGrid.textContent = "Can't load book catalogue.";
			bookCount.textContent = "Books could not be loaded.";
		});


	//display book cards
	function displayBooks(bookList) {

		bookGrid.replaceChildren();

		bookCount.textContent = bookList.length + (bookList.length === 1 ? " book found" : " books found");

		noBooksMessage.hidden = bookList.length !== 0;

		bookList.forEach(function (book) {
			bookGrid.appendChild(createBookCard(book));
		});
	}


	//search, filter, and sort books
	function filterBooks() {

		const searchText = bookSearch.value.toLowerCase();
		const selectedGenre = genreFilter.value;

		let filteredBooks = books.filter(function (book) {
			const matchesSearch = book.title.toLowerCase().includes(searchText) || book.author.toLowerCase().includes(searchText);

			const matchesGenre = selectedGenre === "all" || book.genre === selectedGenre;

			return matchesSearch && matchesGenre;
		});

		if (sortBooks.value === "title") {
			filteredBooks.sort(function (a, b) {
				return a.title.localeCompare(b.title);
			});

		} else if (sortBooks.value === "rating") {
			filteredBooks.sort(function (a, b) {
				return b.storyGraphRating - a.storyGraphRating;
			});

		} else if (sortBooks.value === "year") {
			filteredBooks.sort(function (a, b) {
				return b.publicationYear - a.publicationYear;
			});
		}

		displayBooks(filteredBooks);
	}


	//update books when controls change
	bookSearch.addEventListener("input", filterBooks);
	genreFilter.addEventListener("change", filterBooks);
	sortBooks.addEventListener("change", filterBooks);


	//reset catalogue controls
	clearFilters.addEventListener("click", function () {
		bookSearch.value = "";
		genreFilter.value = "all";
		sortBooks.value = "title";

		filterBooks();
	});


	//handle book recommendations
	bookRecommendationForm.addEventListener("submit", function (event) {

		//prevent the page from reloading
		event.preventDefault();

		//show confirmation message
		recommendationMessage.textContent = "Thanks for the recommendation! Your suggestion has been received.";

		recommendationMessage.hidden = false;

		//clear form
		bookRecommendationForm.reset();
	});

});