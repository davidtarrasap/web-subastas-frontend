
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

function validateEmail(user)
{
    const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return emailRegex.test(user);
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

            const email = document.querySelector("#usuario").value;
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
        })
    }

})
