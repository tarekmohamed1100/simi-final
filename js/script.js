
window.addEventListener("load", () => {
    document.querySelector(".hero-content").style.opacity = "1";
    document.querySelector(".hero-content").style.transform = "translateY(0)";
});


const durationBtns = document.querySelectorAll(".duration-btn");

durationBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        durationBtns.forEach(item => {
            item.classList.remove("active-btn");
        });
        btn.classList.add("active-btn");
        console.log("Duration:", btn.innerText);
    });
});



const typeBtns = document.querySelectorAll(".type-btn");
typeBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        typeBtns.forEach(item => {
            item.classList.remove("active-type");
        });
        btn.classList.add("active-type");
        console.log("Trip Type:", btn.innerText);
    });
});



const sortBtns = document.querySelectorAll(".sort-btn");
sortBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        sortBtns.forEach(item => {
            item.classList.remove("active-sort");
        });
        btn.classList.add("active-sort");
        console.log("Sort By:", btn.innerText);
    });
});




const detailsBtns = document.querySelectorAll(".details-btn");
detailsBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        const card = btn.closest(".trip-card");
        const title = card.querySelector("h3").innerText;
        alert(`Trip Details:\n${title}`);
    });

});




const bookBtns = document.querySelectorAll(".book-btn");
bookBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        const card = btn.closest(".trip-card");
        const tripName = card.querySelector("h3").innerText;
        alert(`Booking ${tripName}`);
    });
});




const clearBtn = document.querySelector(".clear");
if (clearBtn) {
    clearBtn.addEventListener("click", () => {
        durationBtns.forEach(btn => {
            btn.classList.remove("active-btn");
        });
        typeBtns.forEach(btn => {
            btn.classList.remove("active-type");
        });
        sortBtns.forEach(btn => {
            btn.classList.remove("active-sort");
        });
        document.querySelector(".active-sort")?.classList.add("active-sort");
        alert("Filters Cleared");
    });
}

// ======================
// Price Range
// ======================

const range = document.querySelector(".form-range");
if (range) {
    range.addEventListener("input", () => {
        console.log("Price:", range.value);
    });
}



const destination = document.querySelector(".custom-select");
if (destination) {
    destination.addEventListener("change", () => {
        console.log("Destination:", destination.value);
    });
}
