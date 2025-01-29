document.addEventListener("DOMContentLoaded", function () {
    showLogin(); // Asegura que el formulario de login se muestre primero
});

function showLogin() {
    document.getElementById("login-container").style.display = "block";
    document.getElementById("register-container").style.display = "none";

    document.getElementById("btn-login").classList.add("active-tab");
    document.getElementById("btn-register").classList.remove("active-tab");
}

function showRegister() {
    document.getElementById("login-container").style.display = "none";
    document.getElementById("register-container").style.display = "block";

    document.getElementById("btn-login").classList.remove("active-tab");
    document.getElementById("btn-register").classList.add("active-tab");
}

