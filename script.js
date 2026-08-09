// =====================================================
// PAGE LOAD
// =====================================================

document.addEventListener("DOMContentLoaded", function () {

    // Library initially hidden
    document.getElementById("librarySection").style.display = "none";

    // Search result initially hidden
    document.getElementById("searchResult").style.display = "none";


    // =================================================
    // LOGIN
    // =================================================

    document.getElementById("loginForm").addEventListener("submit", function (e) {

        e.preventDefault();

        let username = document.getElementById("username").value.trim();
        let password = document.getElementById("password").value.trim();

        if (username === "admin" && password === "admin123") {

            // Hide login
            document.getElementById("loginSection").style.display = "none";

            // Show library
            document.getElementById("librarySection").style.display = "block";

            // Clear error
            document.getElementById("error").innerHTML = "";

        } else {

            document.getElementById("error").innerHTML =
                "❌ Invalid Username or Password";

        }

    });

});


// =====================================================
// SEARCH BOOK
// =====================================================

function searchBook() {

    let search = document
        .getElementById("searchBox")
        .value
        .trim()
        .toLowerCase();

    let searchResult = document.getElementById("searchResult");

    let book1 = document.getElementById("book1");
    let book2 = document.getElementById("book2");
    let book3 = document.getElementById("book3");

    let bookDetails = document.getElementById("bookDetails");


    // Hide all books first
    book1.style.display = "none";
    book2.style.display = "none";
    book3.style.display = "none";

    // Clear old details
    bookDetails.innerHTML = "";


    // =================================================
    // EMPTY SEARCH
    // =================================================

    if (search === "") {

        searchResult.style.display = "none";

        alert("Please enter a book name.");

        return;
    }


    // =================================================
    // HARRY POTTER
    // =================================================

    if (search === "harry potter" || search === "harry") {

        searchResult.style.display = "block";

        book1.style.display = "";

        bookDetails.innerHTML = `

            <img
                src="https://m.media-amazon.com/images/M/MV5BMTU0MDk3NzkwNF5BMl5BanBnXkFtZTcwNzUzMTI2OA@@._V1_.jpg"
                width="150"
                alt="Harry Potter"
            >

            <p>
                <b>Title:</b> Harry Potter
            </p>

            <p>
                <b>Author:</b> J.K. Rowling
            </p>

            <p>
                <b>Genre:</b> Fantasy
            </p>

            <p>
                <b>Available Stock:</b> 15 copies
            </p>

        `;

        return;
    }


    // =================================================
    // ATOMIC HABITS
    // =================================================

    if (search === "atomic habits" || search === "atomic") {

        searchResult.style.display = "block";

        book2.style.display = "";

        bookDetails.innerHTML = `

            <img
                src="https://m.media-amazon.com/images/I/81wgcld4wxL.jpg"
                width="150"
                alt="Atomic Habits"
            >

            <p>
                <b>Title:</b> Atomic Habits
            </p>

            <p>
                <b>Author:</b> James Clear
            </p>

            <p>
                <b>Genre:</b> Self Help
            </p>

            <p>
                <b>Available Stock:</b> 3 copies
            </p>

        `;

        return;
    }


    // =================================================
    // THE ALCHEMIST
    // =================================================

    if (search === "the alchemist" || search === "alchemist") {

        searchResult.style.display = "block";

        book3.style.display = "";

        bookDetails.innerHTML = `

            <img
                src="https://m.media-amazon.com/images/I/81ZtAPCqyGL._AC_UF1000,1000_QL80_.jpg"
                width="150"
                alt="The Alchemist"
            >

            <p>
                <b>Title:</b> The Alchemist
            </p>

            <p>
                <b>Author:</b> Paulo Coelho
            </p>

            <p>
                <b>Genre:</b> Novel
            </p>

            <p>
                <b>Available Stock:</b> 12 copies
            </p>

        `;

        return;
    }


    // =================================================
    // BOOK NOT FOUND
    // =================================================

    searchResult.style.display = "none";

    alert("❌ Book not found.");

}