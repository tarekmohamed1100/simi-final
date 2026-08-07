

const inputs = document.querySelectorAll(".otp-input");
inputs.forEach((input, index) => {
    input.addEventListener("input", (e) => {
        e.target.value = e.target.value.replace(/[^0-9]/g, "");
        if (e.target.value.length === 1 && index < inputs.length - 1) {
            inputs[index + 1].focus();
        }
    });
    input.addEventListener("keydown", (e) => {
        if (e.key === "Backspace" && input.value === "" && index > 0) {
            inputs[index - 1].focus();
        }
    });
});



let time = 59;
const countdown = document.getElementById("countdown");
const timer = setInterval(() => {
    let minutes = Math.floor(time / 60);
    let seconds = time % 60;
    countdown.innerHTML =
        `${minutes.toString().padStart(2, "0")}:${seconds
            .toString()
            .padStart(2, "0")}`;
    if (time <= 0) {
        clearInterval(timer);
        countdown.innerHTML = "Expired";
    }
    time--;
}, 1000);


const form = document.getElementById("verifyForm");
form.addEventListener("submit", function (e) {
    e.preventDefault();
    let code = "";
    inputs.forEach(input => {
        code += input.value;
    });
    if (code.length !== 4) {
        alert("Please enter the 4-digit verification code.");
        return;
    }
    alert("Verification Successful ✅");
    window.location.href = "reset-password.html";
});



const resend = document.querySelector(".resend a");
resend.addEventListener("click", function (e) {
    e.preventDefault();
    time = 59;
    alert("A new verification code has been sent.");
});