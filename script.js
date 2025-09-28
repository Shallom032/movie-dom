
// Wait for the page to load
document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("add-movie-form");
    const input = document.getElementById("movie-name");
    const movieList = document.querySelector(".movie-list ul");

    // Function to create a new movie <li>
    function createMovieItem(name) {
        const li = document.createElement("li");

        const span = document.createElement("span");
        span.className = "name";
        span.textContent = name;

        const editBtn = document.createElement("button");
        editBtn.className = "edit";
        editBtn.textContent = "Edit";

        const deleteBtn = document.createElement("button");
        deleteBtn.className = "delete";
        deleteBtn.textContent = "Delete";

        // Append to li
        li.appendChild(span);s
        li.appendChild(editBtn);
        li.appendChild(deleteBtn);

        return li;
    }

    // Handle form submission
    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const movieName = input.value.trim();
        if (movieName !== "") {
            const newMovie = createMovieItem(movieName);
            movieList.appendChild(newMovie);
            input.value = "";
        }
    });

    // Handle edit and delete clicks using event delegation
    movieList.addEventListener("click", function (e) {
        const target = e.target;
        const li = target.closest("li");

        if (target.classList.contains("delete")) {
            // Delete the movie
            li.remove();
        } else if (target.classList.contains("edit")) {
            // Edit the movie
            const span = li.querySelector(".name");
            const currentName = span.textContent;
            const newName = prompt("Edit movie name:", currentName);
            if (newName && newName.trim() !== "") {
                span.textContent = newName.trim();
            }
        }
    });
});
