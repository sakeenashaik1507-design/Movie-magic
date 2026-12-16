// Login Function
function loginUser(event) {
    event.preventDefault();
    alert("Welcome to Movie Magic!");
}

// Register Function
function registerUser(event) {
    event.preventDefault();
    alert("Registration Successful!");
}

// Show Register Section
function showRegister() {
    document.getElementById("login").style.display = "none";
    document.getElementById("register").style.display = "block";
}

// Book Movie Function
function book(movie) {
    document.getElementById("movieDetails").style.display = "block";

    document.getElementById("detailTitle").innerText = movie;

    document.getElementById("detailGenre").innerText =
        "Genre: Entertainment";

    document.getElementById("detailDuration").innerText =
        "Duration: 2 hours";

    document.getElementById("detailDescription").innerText =
        "Enjoy watching " + movie + " at Movie Magic!";

    document.getElementById("movieDetails").scrollIntoView({
        behavior: "smooth"
    });
}

// Book Tickets Function
function bookTickets() {
    document.getElementById("theatreSection").style.display = "block";

    document.getElementById("theatreSection").scrollIntoView({
        behavior: "smooth"
    });
}

// Search Movies Function
function searchMovies() {
    let searchValue = document.getElementById("search").value.toLowerCase();
    let movies = document.querySelectorAll(".card");

    movies.forEach(function(movie) {
        let movieName = movie.querySelector("h3").innerText.toLowerCase();

        if (movieName.includes(searchValue)) {
            movie.style.display = "block";
        } else {
            movie.style.display = "none";
        }
    });
}

// Seat Selection
let selectedSeats = [];
let ticketPrice = 150;

// Continue to Seat Selection
function continueToSeats() {
    let city = document.getElementById("city").value;
    let theatre = document.getElementById("theatre").value;
    let date = document.getElementById("showDate").value;
    let time = document.getElementById("showTime").value;

    if (!city || !theatre || !date || !time) {
        alert("Please select all details!");
        return;
    }

    document.getElementById("seatSection").style.display = "block";

    document.getElementById("seatSection").scrollIntoView({
        behavior: "smooth"
    });
}

// Toggle Seat Selection
function toggleSeat(seat) {
    let name = seat.innerText;

    if (selectedSeats.includes(name)) {
        selectedSeats = selectedSeats.filter(s => s !== name);
        seat.classList.remove("selected");
    } else {
        selectedSeats.push(name);
        seat.classList.add("selected");
    }

    document.getElementById("selectedSeats").innerText =
        selectedSeats.join(", ") || "None";

    document.getElementById("totalPrice").innerText =
        selectedSeats.length * ticketPrice;
}

// Confirm Booking
function confirmBooking() {
    if (selectedSeats.length === 0) {
        alert("Please select at least one seat!");
        return;
    }

    let city = document.getElementById("city").value;
    let theatre = document.getElementById("theatre").value;
    let date = document.getElementById("showDate").value;
    let time = document.getElementById("showTime").value;

    let movie = document.getElementById("detailTitle").innerText;
    let total = selectedSeats.length * ticketPrice;

    let bookingID = "MM" + Date.now().toString().slice(-6);

    document.getElementById("bookingId").innerText = bookingID;
    document.getElementById("ticketMovie").innerText = movie;
    document.getElementById("ticketCity").innerText = city;
    document.getElementById("ticketTheatre").innerText = theatre;
    document.getElementById("ticketDate").innerText = date;
    document.getElementById("ticketTime").innerText = time;
    document.getElementById("ticketSeats").innerText =
        selectedSeats.join(", ");

    document.getElementById("ticketPrice").innerText = total;

    document.getElementById("confirmationSection").style.display = "block";

    document.getElementById("confirmationSection").scrollIntoView({
        behavior: "smooth"
    });

    alert("Your Movie Magic booking is successful!");
}

// Admin Dashboard
let adminMovies = [];

// Add Movie
function addMovie() {
    let name = document.getElementById("movieName").value;
    let genre = document.getElementById("movieGenre").value;
    let duration = document.getElementById("movieDuration").value;

    if (!name || !genre || !duration) {
        alert("Please enter all movie details!");
        return;
    }

    adminMovies.push({
        name: name,
        genre: genre,
        duration: duration
    });

    document.getElementById("movieName").value = "";
    document.getElementById("movieGenre").value = "";
    document.getElementById("movieDuration").value = "";

    displayAdminMovies();

    alert("Movie added successfully!");
}

// Display Admin Movies
function displayAdminMovies() {
    let list = document.getElementById("adminMovieList");

    list.innerHTML = "";

    adminMovies.forEach(function(movie, index) {
        list.innerHTML += `
            <div class="admin-movie">
                <h3>${movie.name}</h3>
                <p>Genre: ${movie.genre}</p>
                <p>Duration: ${movie.duration}</p>
                <button onclick="deleteMovie(${index})">
                    Delete Movie
                </button>
            </div>
        `;
    });
}

// Delete Movie
function deleteMovie(index) {
    adminMovies.splice(index, 1);
    displayAdminMovies();

    alert("Movie deleted successfully!");
}

// Show Admin Dashboard
function showAdmin() {
    document.getElementById("adminSection").style.display = "block";

    document.getElementById("adminSection").scrollIntoView({
        behavior: "smooth"
    });
}