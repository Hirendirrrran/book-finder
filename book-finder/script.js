document.getElementById("searchBtn").addEventListener("click", searchBooks);

async function searchBooks() {
  const title = document.getElementById("bookTitle").value.trim();
  const resultsDiv = document.getElementById("results");
  const loading = document.getElementById("loading");
  const error = document.getElementById("error");

  resultsDiv.innerHTML = "";
  error.style.display = "none";

  if (!title) {
    error.textContent = "Please enter a book title!";
    error.style.display = "block";
    return;
  }

  loading.style.display = "block";

  try {
    const response = await fetch(
      `https://openlibrary.org/search.json?title=${encodeURIComponent(title)}`
    );
    const data = await response.json();

    loading.style.display = "none";

    if (data.docs.length === 0) {
      error.textContent = "No books found. Try another title.";
      error.style.display = "block";
      return;
    }

    data.docs.slice(0, 20).forEach((book) => {
      const coverId = book.cover_i;
      const coverUrl = coverId
        ? `https://covers.openlibrary.org/b/id/${coverId}-M.jpg`
        : "https://via.placeholder.com/150x200?text=No+Cover";

      const authors = book.author_name ? book.author_name.join(", ") : "Unknown";
      const publishYear = book.first_publish_year || "N/A";
      const publisher = book.publisher ? book.publisher[0] : "N/A";

      const card = document.createElement("div");
      card.className = "book-card";
      card.innerHTML = `
        <img src="${coverUrl}" alt="Book Cover" />
        <h3>${book.title}</h3>
        <p><strong>Author:</strong> ${authors}</p>
        <p><strong>Year:</strong> ${publishYear}</p>
        <p><strong>Publisher:</strong> ${publisher}</p>
      `;
      resultsDiv.appendChild(card);
    });
  } catch (err) {
    loading.style.display = "none";
    error.textContent = "Error fetching books. Please try again.";
    error.style.display = "block";
  }
}