// =====================================
// WANDERLY - TRAVEL BOOKING WEBSITE
// =====================================

// Destination Data

const destinations = [
    {
        name: "Bali",
        country: "Indonesia",
        image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800"
    },
    {
        name: "Paris",
        country: "France",
        image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800"
    },
    {
        name: "Switzerland",
        country: "Europe",
        image: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=800"
    },
    {
        name: "Maldives",
        country: "Indian Ocean",
        image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800"
    }
];


// Travel Package Data

const packages = [
    {
        id: 1,
        name: "Bali Tropical Escape",
        location: "Bali, Indonesia",
        duration: "5 Days / 4 Nights",
        price: 24999,
        description: "Explore beautiful beaches, tropical landscapes and unforgettable sunsets.",
        image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800"
    },
    {
        id: 2,
        name: "Paris City Experience",
        location: "Paris, France",
        duration: "4 Days / 3 Nights",
        price: 45999,
        description: "Discover romantic streets, iconic landmarks and French culture.",
        image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800"
    },
    {
        id: 3,
        name: "Swiss Mountain Retreat",
        location: "Switzerland",
        duration: "6 Days / 5 Nights",
        price: 55999,
        description: "Experience breathtaking mountains, peaceful lakes and scenic villages.",
        image: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=800"
    },
    {
        id: 4,
        name: "Maldives Beach Holiday",
        location: "Maldives",
        duration: "4 Days / 3 Nights",
        price: 32999,
        description: "Relax in crystal-clear waters and enjoy beautiful island views.",
        image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800"
    },
    {
        id: 5,
        name: "Dubai Luxury Getaway",
        location: "Dubai, UAE",
        duration: "5 Days / 4 Nights",
        price: 38999,
        description: "Explore modern architecture, desert adventures and exciting attractions.",
        image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800"
    },
    {
        id: 6,
        name: "Goa Beach Adventure",
        location: "Goa, India",
        duration: "3 Days / 2 Nights",
        price: 12999,
        description: "Enjoy sunny beaches, coastal beauty and a relaxing holiday.",
        image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800"
    }
];


// DOM Elements

const destinationGrid = document.getElementById("destinationGrid");
const packageGrid = document.getElementById("packageGrid");
const bookingList = document.getElementById("bookingList");

const bookingModal = document.getElementById("bookingModal");
const detailsModal = document.getElementById("detailsModal");

const bookingForm = document.getElementById("bookingForm");


// Local Storage

let bookings = JSON.parse(localStorage.getItem("wanderlyBookings")) || [];

function saveBookings() {
    localStorage.setItem("wanderlyBookings", JSON.stringify(bookings));
}


// Display Destinations

function displayDestinations() {

    destinationGrid.innerHTML = destinations.map((destination, index) => {

        return `
            <div class="destination-card"
                 onclick="filterDestination('${destination.name}')">

                <img src="${destination.image}"
                     alt="${destination.name}"
                     loading="lazy">

                <div class="destination-overlay">
                    <h3>${destination.name}</h3>
                    <p>${destination.country}</p>
                </div>

            </div>
        `;

    }).join("");
}


// Display Travel Packages

function displayPackages(packageData = packages) {

    if (packageData.length === 0) {

        packageGrid.innerHTML = `
            <div class="empty-state" style="grid-column: 1/-1;">
                <h3>No trips found!</h3>
                <p>Try searching for another destination.</p>
            </div>
        `;

        return;
    }

    packageGrid.innerHTML = packageData.map(pkg => {

        return `
            <div class="package-card">

                <img src="${pkg.image}"
                     alt="${pkg.name}"
                     loading="lazy">

                <div class="package-info">

                    <h3>${pkg.name}</h3>

                    <p>${pkg.description}</p>

                    <div class="package-meta">
                        <span>📍 ${pkg.location}</span>
                        <span>🕒 ${pkg.duration}</span>
                    </div>

                    <div class="package-bottom">

                        <div class="package-price">
                            ₹${pkg.price.toLocaleString("en-IN")}
                            <small>/ person</small>
                        </div>

                        <button class="book-btn"
                                onclick="openBooking(${pkg.id})">
                            Book Now
                        </button>

                    </div>

                </div>

            </div>
        `;

    }).join("");
}


// Filter Destination

function filterDestination(destination) {

    document.getElementById("searchDestination").value = destination;

    const results = packages.filter(pkg =>
        pkg.location.toLowerCase().includes(destination.toLowerCase())
    );

    displayPackages(results);

    document.getElementById("packages").scrollIntoView({
        behavior: "smooth"
    });
}


// Search Trips

document.getElementById("searchForm").addEventListener("submit", function(event) {

    event.preventDefault();

    const destination = document.getElementById("searchDestination")
        .value.trim().toLowerCase();

    const date = document.getElementById("searchDate").value;

    const travellers = document.getElementById("searchTravellers").value;

    if (date && date < getToday()) {
        alert("Please select a valid future travel date.");
        return;
    }

    const results = packages.filter(pkg =>
        pkg.location.toLowerCase().includes(destination) ||
        pkg.name.toLowerCase().includes(destination)
    );

    if (destination === "") {
        displayPackages(packages);
    } else {
        displayPackages(results);
    }

    document.getElementById("packages").scrollIntoView({
        behavior: "smooth"
    });

    if (results.length > 0 && destination !== "") {
        alert(`Found ${results.length} travel package(s)!`);
    }

    if (destination !== "" && results.length === 0) {
        alert("No trips found. Try another destination.");
    }

    // Store search information for the booking form
    window.selectedTravelDate = date;
    window.selectedTravellers = travellers;

});


// Get Today's Date

function getToday() {

    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}


// Open Booking Modal

function openBooking(id) {

    const selectedPackage = packages.find(pkg => pkg.id === id);

    if (!selectedPackage) return;

    document.getElementById("packageId").value = id;

    document.getElementById("bookingDate").value =
        window.selectedTravelDate || "";

    document.getElementById("bookingTravellers").value =
        window.selectedTravellers || "2";

    updateBookingTotal();

    bookingModal.style.display = "flex";

}


// Calculate Booking Total

function updateBookingTotal() {

    const id = Number(document.getElementById("packageId").value);

    const selectedPackage = packages.find(pkg => pkg.id === id);

    if (!selectedPackage) return;

    const travellers = Number(
        document.getElementById("bookingTravellers").value
    );

    const total = selectedPackage.price * travellers;

    document.getElementById("bookingTotal").textContent =
        "₹" + total.toLocaleString("en-IN");

}


// Update Total When Travellers Change

document.getElementById("bookingTravellers").addEventListener("change", updateBookingTotal);


// Close Booking Modal

document.getElementById("closeModal").addEventListener("click", function() {

    bookingModal.style.display = "none";

});


// Close Details Modal

document.getElementById("closeDetails").addEventListener("click", function() {

    detailsModal.style.display = "none";

});


// Close Modal On Outside Click

window.addEventListener("click", function(event) {

    if (event.target === bookingModal) {
        bookingModal.style.display = "none";
    }

    if (event.target === detailsModal) {
        detailsModal.style.display = "none";
    }

});


// Confirm Booking

bookingForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const packageId = Number(document.getElementById("packageId").value);

    const selectedPackage = packages.find(pkg => pkg.id === packageId);

    const name = document.getElementById("customerName").value.trim();

    const email = document.getElementById("customerEmail").value.trim();

    const date = document.getElementById("bookingDate").value;

    const travellers = Number(document.getElementById("bookingTravellers").value);

    if (!selectedPackage) {
        alert("Please select a valid travel package.");
        return;
    }

    if (!name || !email || !date) {
        alert("Please complete all booking details.");
        return;
    }

    if (date < getToday()) {
        alert("Please select a future travel date.");
        return;
    }

    const total = selectedPackage.price * travellers;

    const booking = {

        bookingId: "WD" + Date.now().toString().slice(-8),

        packageId: packageId,

        packageName: selectedPackage.name,

        location: selectedPackage.location,

        customerName: name,

        email: email,

        date: date,

        travellers: travellers,

        total: total,

        status: "Confirmed",

        bookingDate: new Date().toLocaleDateString("en-IN")

    };

    bookings.push(booking);

    saveBookings();

    bookingForm.reset();

    bookingModal.style.display = "none";

    displayBookings();

    alert("Your trip has been booked successfully!");

    document.getElementById("bookings").scrollIntoView({
        behavior: "smooth"
    });

});


// Display My Bookings

function displayBookings() {

    if (bookings.length === 0) {

        bookingList.innerHTML = `
            <div class="empty-state">
                <h3>No bookings yet</h3>
                <p>Your travel reservations will appear here.</p>
            </div>
        `;

        return;
    }

    bookingList.innerHTML = bookings.map(booking => {

        return `
            <div class="booking-card">

                <div>
                    <h3>${booking.packageName}</h3>

                    <p>Booking ID: ${booking.bookingId}</p>

                    <p>Travel Date: ${formatDate(booking.date)}</p>

                    <p>Travellers: ${booking.travellers}</p>

                    <p>Amount: ₹${booking.total.toLocaleString("en-IN")}</p>

                    <p>Status:
                        <span class="status">${booking.status}</span>
                    </p>

                </div>

                <div class="booking-actions">

                    <button class="secondary-btn"
                        onclick="viewBooking('${booking.bookingId}')">
                        View Details
                    </button>

                    ${booking.status === "Confirmed" ? `
                        <button class="cancel-btn"
                            onclick="cancelBooking('${booking.bookingId}')">
                            Cancel
                        </button>
                    ` : ""}

                </div>

            </div>
        `;

    }).join("");

}


// Format Date

function formatDate(date) {

    return new Date(date + "T00:00:00").toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric"
    });

}


// View Booking Details

function viewBooking(id) {

    const booking = bookings.find(item => item.bookingId === id);

    if (!booking) return;

    document.getElementById("bookingDetails").innerHTML = `

        <p class="eyebrow">YOUR RESERVATION</p>

        <h2>Booking Details</h2>

        <div class="detail-row">
            <span>Booking ID</span>
            <strong>${booking.bookingId}</strong>
        </div>

        <div class="detail-row">
            <span>Customer Name</span>
            <strong>${booking.customerName}</strong>
        </div>

        <div class="detail-row">
            <span>Email</span>
            <strong>${booking.email}</strong>
        </div>

        <div class="detail-row">
            <span>Destination</span>
            <strong>${booking.location}</strong>
        </div>

        <div class="detail-row">
            <span>Travel Package</span>
            <strong>${booking.packageName}</strong>
        </div>

        <div class="detail-row">
            <span>Travel Date</span>
            <strong>${formatDate(booking.date)}</strong>
        </div>

        <div class="detail-row">
            <span>Travellers</span>
            <strong>${booking.travellers}</strong>
        </div>

        <div class="detail-row">
            <span>Total Amount</span>
            <strong>₹${booking.total.toLocaleString("en-IN")}</strong>
        </div>

        <div class="detail-row">
            <span>Status</span>
            <strong>${booking.status}</strong>
        </div>

    `;

    detailsModal.style.display = "flex";

}


// Cancel Booking

function cancelBooking(id) {

    const confirmation = confirm(
        "Are you sure you want to cancel this booking?"
    );

    if (!confirmation) return;

    const booking = bookings.find(item => item.bookingId === id);

    if (!booking) return;

    booking.status = "Cancelled";

    saveBookings();

    displayBookings();

    alert("Your booking has been cancelled.");

}


// Initial Website Loading

displayDestinations();

displayPackages();

displayBookings();
