const seatPrice = 45;

const seats =
    document.querySelectorAll('.seat:not(.reserved)');
const totalPrice =
    document.getElementById('totalPrice');
const selectedSeatsBox =
    document.getElementById('selectedSeats');
const continueBtn =
    document.getElementById('continueBtn');
const seatCounter =
    document.getElementById('seatCounter');
const seatCountText =
    document.getElementById('seatCountText');
seats.forEach(seat => {

    seat.addEventListener('click', () => {
        seat.classList.toggle('selected');
        updateBooking();
    });
});

function updateBooking() {
    const selected =
        document.querySelectorAll('.seat.selected');
    let selectedNumbers = [];
    selected.forEach(seat => {
        selectedNumbers.push(
            seat.dataset.seat
        );
    });
    const total =
        selected.length * seatPrice;
    totalPrice.textContent =
        `$${total}`;
    seatCountText.textContent =
        `${selected.length} Seats × $45`;
    seatCounter.textContent =
        `${selected.length} selected`;
    if (selected.length) {
        selectedSeatsBox.innerHTML =
            selectedNumbers
                .map(
                    seat =>
                        `<span class="seat-tag">${seat}</span>`
                )
                .join('');
        continueBtn.classList.add('active');
        continueBtn.textContent =
            'Book Now';
    } else {
        selectedSeatsBox.innerHTML =
            'No seats selected yet';
        continueBtn.classList.remove('active');
        continueBtn.textContent =
            'Select Seats To Continue';
    }
}

const seats = document.querySelectorAll(".seat:not(.reserved)");
const selectedBox = document.querySelector(".selected-seat-box");
const totalPrice = document.getElementById("totalPrice");
const seatPrice = 45;
seats.forEach(seat => {

    seat.addEventListener("click", function () {
        this.classList.toggle("active");
        const selectedSeats = document.querySelectorAll(".seat.active");
        let seatNumbers = [];
        selectedSeats.forEach(item => {
            seatNumbers.push(item.textContent);
        });
        if (seatNumbers.length > 0) {
            selectedBox.innerHTML = seatNumbers.join(" , ");
        } else {
            selectedBox.innerHTML = "No seats selected yet";
        }
        let total = seatNumbers.length * seatPrice;
        totalPrice.innerHTML = "$" + total;
    });

});


<button class="book-btn" onclick="window.location.href='booking.html'">
    <i class="fa-solid fa-bus" style="color: rgb(248, 248, 248);"></i>
    Book Now
</button>