//shared website interactions

//run code after the page loads
document.addEventListener("DOMContentLoaded", function () {

	//theme selector
	const themeSelect = document.getElementById("themeSelect");
	const savedTheme = localStorage.getItem("bookCatalogueTheme");

	document.body.dataset.theme = savedTheme || "yellow";

	if (themeSelect) {
		themeSelect.value = document.body.dataset.theme;

		themeSelect.addEventListener("change", function () {
			document.body.dataset.theme = themeSelect.value;
			localStorage.setItem("bookCatalogueTheme", themeSelect.value);
		});
	}

});


//create a book card
function createBookCard(book) {

	const bookCard = document.createElement("article");
	bookCard.classList.add("book-card");

	const bookLink = document.createElement("a");
	bookLink.href = "book.html?id=" + book.id;
	bookLink.classList.add("book-link");

	const bookCover = document.createElement("img");
	bookCover.src = "images/covers/" + book.cover;
	bookCover.alt = "Cover of " + book.title;
	bookCover.classList.add("book-cover");

	bookCover.addEventListener("error", function () {
		bookCover.alt = "Cover image unavailable for " + book.title;
	});

	const bookInfo = document.createElement("div");
	bookInfo.classList.add("book-info");

	const bookTitle = document.createElement("h3");
	bookTitle.textContent = book.title;

	const bookAuthor = document.createElement("p");
	bookAuthor.textContent = "by " + book.author;
	bookAuthor.classList.add("book-author");

	const bookGenre = document.createElement("p");
	bookGenre.textContent = book.genre;
	bookGenre.classList.add("book-genre");

	const bookRating = document.createElement("p");
	bookRating.textContent = "★ " + book.storyGraphRating + "/5";
	bookRating.classList.add("book-rating");

	bookInfo.append(bookTitle, bookAuthor, bookGenre, bookRating);
	bookLink.append(bookCover, bookInfo);
	bookCard.appendChild(bookLink);

	return bookCard;
}