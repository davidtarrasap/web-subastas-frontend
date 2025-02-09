
document.addEventListener('DOMContentLoaded', function () {
    const regionSelect = document.getElementById('region');
    const citySelect = document.getElementById('city');

    const citysPerRegion = {
        "madrid": ['madrid', 'las rozas', 'pozuelo', 'majadahonda'],
        "galicia": ['santiago', 'coruña', 'vigo', 'ourense'],
        "navarra": ['pamplona', 'tudela', 'estella', 'alsasua'],
        "valencia": ['valencia', 'paterna', 'torrent', 'sagunto'],
        "andalucia": ['sevilla', 'malaga', 'granada', 'cordoba'],
        "LaRioja": ['logroño', 'calahorra', 'lardero', 'haro'],
    }


    regionSelect.addEventListener("change", function() {
        const selectedRegion = regionSelect.value;

        citySelect.innerHTML = '<option value="">Selecciona una ciudad</option>';

        if (citysPerRegion[selectedRegion])
        {
            citysPerRegion[selectedRegion].forEach(city => 
            {
                const option = document.createElement("option");
                option.textContent = city;
                citySelect.appendChild(option);
            });
        }
    });
});

function validateEmail(email)
{
    const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return emailRegex.test(email);
}

function validatePassword(password)
{
    // const passwordRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/;
    const passwordRegex = /^.{8,}$/
    return passwordRegex.test(password);
}

function passwordConfirmation(password, passwordConfirmation)
{
    return password === passwordConfirmation;
}

document.addEventListener('DOMContentLoaded', function () {

    const registerForm = document.querySelector("#register-container form");
    
    if (registerForm)
    {
        registerForm.addEventListener("submit", function(event) {
            event.preventDefault();

            const email = document.querySelector("#register_email").value;
            const password = document.querySelector("#register_password").value;
            const confirmPassword = document.querySelector("#register_confirm_password").value;

            if (!validateEmail(email))
            {
                alert("Correo electrónico no valido!");
                return;
            }

            if (!validatePassword(password))
            {
                // alert("La contraseña debe ser de al menos longitud 8 y tener al menos una mayúscula, un número y un carácter especial!");
                alert("La contraseña debe ser de al menos longitud 8.");
                return;
            }

            if (!passwordConfirmation(password, confirmPassword))
            {
                alert("Las contraseñas no coinciden!");
                return;
            }

            alert("Usuario registrado correctamente!");
            registerForm.submit();
            window.location.href = "login-signin.html";
        })
    }
})

document.addEventListener('DOMContentLoaded', function () {

    const loginForm = document.querySelector("#login-container form");

    if (loginForm) {
        loginForm.addEventListener("submit", function(event) {
            event.preventDefault(); // Evita el envío automático

            const email = document.querySelector("#email").value;
            const username = document.querySelector("#username").value;
            const password = document.querySelector("#password").value;

            // Verificar que los campos no estén vacíos
            if (email.trim() === "" || username.trim() === "" || password.trim() === "") {
                alert("Por favor, completa todos los campos antes de iniciar sesión.");
                return;
            }

            // Simulación de login exitoso (aquí se podría conectar con una API)
            alert("Inicio de sesión exitoso. Redirigiendo a la página principal...");
            window.location.href = "../index.html"; // Redirige a index.html
        });
    }
});