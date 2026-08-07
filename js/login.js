
const passwordInput = document.querySelector(".password-box input");
const eyeIcon = document.querySelector(".password-box i");

eyeIcon.addEventListener("click", () => {

    if (passwordInput.type === "password") {

        passwordInput.type = "text";
        eyeIcon.classList.remove("fa-eye");
        eyeIcon.classList.add("fa-eye-slash");

    } else {

        passwordInput.type = "password";
        eyeIcon.classList.remove("fa-eye-slash");
        eyeIcon.classList.add("fa-eye");

    }

});


const form = document.querySelector("form");

form.addEventListener("submit", function (e) {

    e.preventDefault();

    const email = document.querySelector('input[type="email"]').value.trim();
    const password = passwordInput.value.trim();

    const emailRegex =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === "") {

        alert("Please enter your email.");
        return;

    }

    if (!emailRegex.test(email)) {

        alert("Please enter a valid email.");
        return;

    }

    if (password === "") {

        alert("Please enter your password.");
        return;

    }

    if (password.length < 6) {

        alert("Password must be at least 6 characters.");
        return;

    }

    alert("Login Successful ✅");


});