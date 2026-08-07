

const toggleIcons = document.querySelectorAll(".toggle-password");
toggleIcons.forEach((icon) => {
    icon.addEventListener("click", () => {
        const input = icon.previousElementSibling;
        if (input.type === "password") {
            input.type = "text";
            icon.classList.remove("fa-eye");
            icon.classList.add("fa-eye-slash");
        } else {
            input.type = "password";
            icon.classList.remove("fa-eye-slash");
            icon.classList.add("fa-eye");
        }
    });
});


const form = document.getElementById("resetForm");
form.addEventListener("submit", function (e) {
    e.preventDefault();
    const password = document.getElementById("password").value.trim();
    const confirmPassword = document.getElementById("confirmPassword").value.trim();

    if (password === "" || confirmPassword === "") {
        alert("Please fill in all fields.");
        return;
    }


    if (password.length < 8) {
        alert("Password must be at least 8 characters.");
        return;
    }

    if (password !== confirmPassword) {
        alert("Passwords do not match.");
        return;
    }

    alert("Password Reset Successfully ✅");

    window.location.href = "login.html";
});