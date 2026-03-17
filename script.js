//Set up the calender for selectinng dates
document.addEventListener("DOMContentLoaded", () => {
    const checkin = document.getElementById("add-check-in-date");
    const checkout = document.getElementById("add-check-out-date");

    const today = new Date().toISOString().split("T")[0];
    checkin.min = today;

    const maxStayDays = 30;

    checkin.addEventListener("change", () => {
        if (checkin.value) {
            const checkinDate = new Date(checkin.value);

            // Minimum checkout = next day
            const nextDay = new Date(checkinDate);
            nextDay.setDate(nextDay.getDate() + 1);
            checkout.min = nextDay.toISOString().split("T")[0];

            // Maximum checkout = checkin + maxStayDays
            const maxDate = new Date(checkinDate);
            maxDate.setDate(maxDate.getDate() + maxStayDays);
            checkout.max = maxDate.toISOString().split("T")[0];

            // Fix invalid checkout if needed
                if (checkout.value) {
                    if (checkout.value < checkout.min) {
                        checkout.value = checkout.min;
                    }
                    if (checkout.value > checkout.max) {
                        checkout.value = checkout.max;
                    }
                }
            } else {
                checkout.min = today;
                checkout.max = "";
            }
        });
    });

//Add guests on the booking page    
const plusAdults = document.getElementById("plus-adults");
const minusAdults = document.getElementById("minus-adults");
const adultsInput = document.getElementById("adults");

plusAdults.addEventListener("click", () => {
    adultsInput.value = parseInt(adultsInput.value) + 1;
});

minusAdults.addEventListener("click", () => {
    if (adultsInput.value > 1) {
        adultsInput.value = parseInt(adultsInput.value) - 1;
    }
});


const plusChildren = document.getElementById("plus-children");
const minusChildren = document.getElementById("minus-children");
const childrenInput = document.getElementById("children");

plusChildren.addEventListener("click", () => {
    childrenInput.value = parseInt(childrenInput.value) + 1;
});

minusChildren.addEventListener("click", () => {
    if (childrenInput.value >= 1) {
        childrenInput.value = parseInt(childrenInput.value) - 1;
    }
});

//Select room type
let selectedRoomType = null; // variable to store selected room type

const selectButtons = document.querySelectorAll(".select-room");
const roomCards = document.querySelectorAll(".room-card");

selectButtons.forEach(button => {
    button.addEventListener("click", () => {
        // Remove 'selected' class from all room cards
        roomCards.forEach(card => card.classList.remove("selected"));

        // Add 'selected' class to the parent room card of the clicked button
        const roomCard = button.closest(".room-card");
        roomCard.classList.add("selected");

        // Store selected room type
        selectedRoomType = roomCard.querySelector("h3").innerText;

        console.log("Selected room type:", selectedRoomType); // for testing
    });
});

//Saving booking details
const bookingBtn = document.querySelector(".booking-btn");
const bookingSection = document.getElementById("booking-section");
const confirmation = document.getElementById("booking-confirmation");
const pageHeading = document.getElementById("booking-page-id");


bookingBtn.addEventListener("click", () => {

    const adults = document.getElementById("adults").value;
    const children = document.getElementById("children").value;
    const checkIn = document.getElementById("add-check-in-date").value;
    const checkOut = document.getElementById("add-check-out-date").value;

    const totalGuests = parseInt(adults) + parseInt(children);

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const tel = document.getElementById("tel").value;

    if (!selectedRoomType) {
        alert("Please select a room.");
        return;
    }

    if (!checkIn || !checkOut) {
        alert("Please select check-in and check-out dates.");
        return;
    }

    //Booking confirmation page
    bookingSection.style.display = "none"; // Hide the booking form
    pageHeading.style.display = "none";

    confirmation.style.display = "block"; // Show confirmation message

    confirmation.innerHTML = `
        <h2>Your booking is confirmed!</h2>
        <p>
            <strong>Name:</strong> ${name}<br>
            <strong>Email:</strong> ${email}<br>
            <strong>Contact No:</strong> ${tel}<br>
            <strong>Room:</strong> ${selectedRoomType}<br>
            <strong>Total Guests:</strong> ${totalGuests}<br>
            <strong>Check-in:</strong> ${checkIn}<br>
            <strong>Check-out:</strong> ${checkOut}
        </p>
        <button id="download-confirmation">Download Confirmation</button>
        `;

});

// Downloading booking confirmation
   downloadBtn.addEventListener("click", () => {
        const downloadBtn = document.getElementById("download-confirmation");
        html2pdf().from(downloadBtn).save("BookingConfirmation.pdf");
    });

// Thank you message after submitting the feedback form
const form = document.getElementById("feedbackForm");
const message = document.getElementById("thankYouMsg");

form.addEventListener("submit", function(e) {
    e.preventDefault(); // stop page reload

    message.textContent = "Thank you for your feedback!";
    form.reset(); // clear form
});   
